import {deflateSync} from 'node:zlib';

/**
 * A small PNG made by the suite itself (the QA person, 2026-12-01: the photos of a task's checklist are our own generated
 * test picture, never a real photo): `size`×`size` pixels, a diagonal of the suite's colours, „QA“ nowhere but in its name.
 * No file on disk — handed to a file chooser as a buffer.
 */
export function testImage(size = 64): {name: string; mimeType: string; buffer: Buffer} {
    const crcTable = Array.from({length: 256}, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
    const crc = (buf: Buffer) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
    const chunk = (type: string, data: Buffer) => {
        const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
        const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
        const sum = Buffer.alloc(4); sum.writeUInt32BE(crc(td));
        return Buffer.concat([len, td, sum]);
    };
    const header = Buffer.alloc(13);
    header.writeUInt32BE(size, 0); header.writeUInt32BE(size, 4);
    header[8] = 8; header[9] = 2; header[10] = 0; header[11] = 0; header[12] = 0; // 8-bit RGB
    const rows: Buffer[] = [];
    for (let y = 0; y < size; y++) {
        const row = Buffer.alloc(1 + size * 3);
        for (let x = 0; x < size; x++) {
            const on = Math.abs(x - y) < size / 8;
            row[1 + x * 3] = on ? 0x2f : 0xe8; row[2 + x * 3] = on ? 0x80 : 0xf0; row[3 + x * 3] = on ? 0xed : 0xfa;
        }
        rows.push(row);
    }
    const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', header), chunk('IDAT', deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0))]);
    return {name: 'qa-test-image.png', mimeType: 'image/png', buffer: png};
}

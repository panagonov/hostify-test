import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {ReportPage} from '../helpers/page-objects/ReportPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {seedStay, factsOf} from '../helpers/reporting';

/**
 * 237 — Listings › a listing › Performance, READ ONLY: the figures of our stay (the QA person, 2026-12-22: group „Listings and
 * Calendar“, section 4a of the coverage report). Never: Save as new view, Edit, Export, a period button — a period's click saves
 * the person's „My layout“ of the dashboard (`dashboardDecorator`; the look of 2026-12-22 made one and it was removed) — the
 * default dashboard and its default period („This year“) are only read.
 * @qa-description: Обявата — таб Performance (само четене): числата от нашата резервация от 3 нощи по 100 € на НАША активна обява — Gross revenue €300, ADR €100, Owner revenue, Booked 3 и заетостта спрямо всички нощи, Average stay 3.0, Average booking value €300, Guests per booking 2.0, Revenue by type, Direct €300; нищо не се записва (изгледи, таблото по подразбиране)
 * @qa-level: regression
 *
 * Proves, on our ACTIVE listing (reporting facts are made for active listings — the first look of 2026-12-22 on an inactive one
 * showed „No data“) with our reservation of 3 nights at 100 € from Direct (API, its 3 night facts waited for): the tab opens on
 * the default period „This year“ and is presentable; Gross revenue €300; Average daily rate €100; Owner revenue = the
 * reservation's owner revenue (API); Nights: Booked 3 and Occupancy = 3 ÷ „All nights“ (the tab's own count, recorded); Average
 * stay 3.0; Average booking value €300; Guests per booking 2.0 (2 adults); Revenue by type: Gross revenue €300, Accommodation
 * €300, Owner revenue = the API's; Gross revenue by channel: Direct €300. The page writes nothing (no request but reads). In the
 * last days of a year the stay falls in the next one — the figures are then not compared (said).
 * Creates: listing ×1 (API, active; archived — a known leftover), guest ×1 (API), reservation ×1 (API, Direct; cancelled).
 * Needs: 003.
 */
const SPEC = '237';

/** The lines of the first widget whose title is `title` (a KPI card's title is in capitals on the screen — compared without case). */
const widget = (all: string[][], title: RegExp): string[] => all.find(w => title.test(w[0] || '')) || [];
/** The euros of a line like „€300“ / „€1,234.50“. */
const euros = (line: string | undefined): number | null => { const m = String(line ?? '').match(/€\s*([\d,]+(?:\.\d+)?)/); return m ? Number(m[1].replace(/,/g, '')) : null; };
/** The line after `label` in a widget (a figure under its label). */
const after = (w: string[], label: RegExp): string | undefined => { const i = w.findIndex(l => label.test(l)); return i >= 0 ? w[i + 1] : undefined; };

test.describe('237 listings › a listing › performance tab', () => {
    test.setTimeout(400_000);

    test('our stay of 3 nights × 100 €: the tab\'s figures, read only', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const writes: string[] = [];
        // every request that is not a read of the dashboard (its data, the person's state loaded, searches, telemetry)
        page.on('request', r => {
            const path = r.url().replace(/^https?:\/\/[^/]+/, '').split('?')[0];
            if (r.method() !== 'GET' && /^\/api\//.test(path) && !/\/(search|data|load|session|login|count|collect|summary|kpi|grid|inbox|channels|quality|credit|attachments)$|userEvent|telemetry/.test(path)) writes.push(`${r.method()} ${path}`);
        });
        try {
            const stay = await seedStay(seed, 'Perf');
            await factsOf(adminApi, stay.res.id);
            const res: any = await adminApi.read('reservation', stay.res.id);
            const owner = money(res.ownerRevenue);
            testInfo.annotations.push({type: 'резервацията (API)', description: `нощи ${stay.nights.join(', ')} · revenue ${money(res.revenue)} € · owner ${owner} € · management ${money(res.managementCommission)} €`});
            const thisYear = stay.nights.every(n => n.startsWith(String(new Date().getFullYear())));

            await signInAs('admin');
            const rec = new ListingRecord(page);
            const report = new ReportPage(page);
            await rec.open(stay.listing.id, 'performance');
            expectPresentable(await probePage(page, testInfo, 'listing-performance'));
            await report.waitForWidget(/Gross revenue/i);
            if (!thisYear) {
                testInfo.annotations.push({type: 'без сравнение', description: 'последните дни на годината: 3-те нощи са в следващата — цифрите на „This year“ не се сравняват'});
                return;
            }
            const all = await report.widgetLines();
            testInfo.annotations.push({type: 'плочките', description: all.map(w => w.join(' · ')).join(' | ').slice(0, 1500)});
            expect(euros(widget(all, /^Gross revenue$/i)[1]), 'Gross revenue').toBe(300);
            expect(euros(widget(all, /^Average daily rate$/i)[1]), 'Average daily rate').toBe(100);
            expect(euros(widget(all, /^Owner revenue$/i)[1]), 'Owner revenue = the reservation\'s (API)').toBe(owner);
            const nights = widget(all, /^Nights$/i);
            const allNights = Number(after(nights, /^All nights$/));
            testInfo.annotations.push({type: 'All nights', description: String(allNights)});
            expect(Number(after(nights, /^Booked$/)), 'Nights › Booked').toBe(3);
            expect(allNights, 'Nights › All nights (the year\'s nights of the listing from its creation)').toBeGreaterThanOrEqual(3);
            expect(widget(all, /^Occupancy$/i).slice(1, 3).join(''), 'Occupancy = 3 ÷ All nights').toBe(`${(300 / allNights).toFixed(1)}%`);
            expect(widget(all, /^Average stay$/i)[1], 'Average stay').toBe('3.0');
            expect(euros(widget(all, /^Average booking value$/i)[1]), 'Average booking value').toBe(300);
            expect(widget(all, /^Guests per booking$/i)[1], 'Guests per booking (2 adults)').toBe('2.0');
            const byType = widget(all, /^Revenue by type$/i);
            expect(euros(after(byType, /^Gross revenue$/)), 'Revenue by type › Gross revenue').toBe(300);
            expect(euros(after(byType, /^Accommodation$/)), 'Revenue by type › Accommodation').toBe(300);
            expect(euros(after(byType, /^Owner revenue$/)), 'Revenue by type › Owner revenue').toBe(owner);
            expect(euros(after(widget(all, /^Gross revenue by channel$/i), /^Direct$/)), 'Gross revenue by channel › Direct').toBe(300);
            expect(writes, 'the tab writes nothing (no view saved, the default dashboard untouched)').toEqual([]);
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});

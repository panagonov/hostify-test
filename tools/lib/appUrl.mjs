import * as fs from 'node:fs';
import * as path from 'node:path';
import {fileURLToPath} from 'node:url';

/**
 * The application's address for tools/ — the same rule as tests/helpers/env.ts: .env's QA_BASE_URL / QA_API_URL, else the ONE
 * default of qa.config.json (the QA person, 2026-12-16: the address in one place, not scattered).
 */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const DEFAULT_BASE_URL = JSON.parse(fs.readFileSync(path.join(ROOT, 'qa.config.json'), 'utf8')).baseUrl;
export const baseUrlOf = env => (env.QA_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, '');
export const apiUrlOf = env => (env.QA_API_URL || `${baseUrlOf(env)}/api`).replace(/\/+$/, '');

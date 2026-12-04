import type {Reporter, TestCase, TestResult} from '@playwright/test/reporter';
import * as fs from 'node:fs';
import * as path from 'node:path';

/**
 * The real time of each spec file of a TRIAL (`npx playwright test …`), for the night's estimate (the QA person,
 * 2026-12-03): `.qa/spec-times.json`, source `trial` — the same file and shape as `recordTime` of tools/lib/night.mjs
 * (kept here on its own: the runner's module is an ES module). Use it next to the reporter of the trial:
 *   npx playwright test tests/e2e/502-….spec.ts --reporter=line,./reporters/timesReporter.ts
 * Inside an official run (QA_RUN_ID set) it writes nothing — the runner records the spec's whole time itself.
 */
const KEEP = 5;

export default class TimesReporter implements Reporter {
    private readonly ms = new Map<string, number>();

    onTestEnd(test: TestCase, result: TestResult) {
        const file = path.basename(test.location.file);
        this.ms.set(file, (this.ms.get(file) || 0) + result.duration);
    }

    onEnd() {
        if (process.env.QA_RUN_ID || !this.ms.size) return;
        const qaDir = path.join(__dirname, '..', '.qa');
        const target = path.join(qaDir, 'spec-times.json');
        let all: Record<string, {at: string; minutes: number; source: string}[]> = {};
        try { all = JSON.parse(fs.readFileSync(target, 'utf8')); } catch { /* the first one */ }
        const at = new Date().toISOString();
        // + 20 s for the start, as the estimate from a run's summary counts it (tools/lib/night.mjs)
        for (const [file, ms] of this.ms)
            all[file] = [...(all[file] || []), {at, minutes: Math.round((ms + 20_000) / 600) / 100, source: 'trial'}].slice(-KEEP);
        fs.mkdirSync(qaDir, {recursive: true});
        fs.writeFileSync(target, JSON.stringify(all, null, 2) + '\n');
    }

    printsToStdio() {
        return false;
    }
}

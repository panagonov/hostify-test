import type {TestInfo} from '@playwright/test';

/**
 * „The step of a bug's own check was reached“ (the QA person, 2026-12-11 — point A): a waiting bug is judged by ITS check
 * only when the test got there. A spec calls `reached(testInfo, message)` right before the assertion whose `message` names
 * the bug's check (the same text as the assertion's message — the first line of its error, `Error: <message>`). The
 * reporter keeps the note (`notes` of summary.json); the runner (`tools/qa.mjs` → `ownVerdict`) then counts the bug as
 * passed when the note is there and the message is not among the test's errors (the first and the soft ones), and as
 * failing again when it is — even when the test failed for another reason. No note → „не е проверен“, as before.
 */
export const REACHED = 'стигната проверка';

export function reached(testInfo: TestInfo, message: string): void {
    testInfo.annotations.push({type: REACHED, description: message});
}

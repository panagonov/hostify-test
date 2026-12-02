import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';
import {testImage} from '../../fixtures/test-image';

/**
 * The record page of a task (Tasks › a task, `/operations/tasks/<id>/info`, 1.0.47): its head with Start / Complete /
 * Release and its Checklist tab (a step: a checkbox, „Add photo“, an „Answer“ box; „Photo required“ / „Answer required“).
 * None of them has a data-test yet (docs/selectors.md → Gaps, 2026-12-01): by their texts and antd's parts.
 * The photos are the suite's own generated picture (`testImage`) — the QA person, 2026-12-01.
 */
export class TaskPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async open(id: string) {
        await this.goto(`/operations/tasks/${id}/info`);
        await expect(this.startButton.or(this.completeButton).first(), 'the task\'s head with its buttons').toBeVisible({timeout: 30_000});
    }

    private button(text: RegExp): Locator {
        return this.page.locator('button').filter({hasText: text}).first();
    }

    get startButton(): Locator { return this.button(/^\s*Start\s*$/); }
    /** „Complete“ — „Complete (3/8)“ once the task is started */
    get completeButton(): Locator { return this.button(/^\s*Complete\b/); }

    async start() {
        const saved = this.page.waitForResponse(r => r.request().method() === 'PUT' && /\/api\/task(\?|$)/.test(r.url()));
        await this.startButton.click();
        expect((await saved).status(), 'Start is saved').toBe(200);
    }

    async openChecklist() {
        await this.page.locator('.ant-tabs-tab').filter({hasText: /^\s*Checklist/}).first().click();
    }

    /** One step of the checklist by its name („1. Linen and towels“): its card. */
    step(name: string): Locator {
        return this.page.locator('.ant-card-body > .ant-space').filter({hasText: name}).first();
    }

    /** A step done the way a person does it: the photo (our generated picture), the answer, the tick — each saved. */
    async doStep(name: string, o: {photo?: boolean; answer?: string} = {}) {
        const step = this.step(name);
        await expect(step, `the step „${name}“`).toBeVisible({timeout: 15_000});
        if (o.photo) {
            const upload = this.page.waitForResponse(r => r.request().method() === 'POST' && r.url().includes('/api/upload/image'));
            const chooser = this.page.waitForEvent('filechooser');
            await step.locator('button').filter({hasText: /Add photo/}).click();
            await (await chooser).setFiles(testImage());
            expect((await upload).status(), `„${name}“: the photo is uploaded`).toBe(200);
        }
        if (o.answer) await step.getByPlaceholder('Answer').fill(o.answer);
        const saved = this.page.waitForResponse(r => r.request().method() === 'PUT' && r.url().includes('/api/taskChecklistItem'));
        await step.locator('input[type=checkbox]').click();
        expect((await saved).status(), `„${name}“: the step is saved`).toBe(200);
        await expect(step.locator('input[type=checkbox]'), `„${name}“ is ticked`).toBeChecked();
    }
}

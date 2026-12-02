import {type Locator, type Page} from '@playwright/test';
import {TelemetryTab} from './TelemetryTab';

/**
 * Telemetry of a person, seen by ANOTHER person (scenario 17): the rows of Actions and Changes, whoever's they are.
 * Extends the tab of 111 with the action rows (`data-test="user-actions"`, as 111 reads them).
 */
export class TelemetryAccess extends TelemetryTab {
    constructor(page: Page) {
        super(page);
    }

    actionRows(): Locator {
        return this.page.locator('[data-test="user-actions"] tbody tr.ant-table-row');
    }
}

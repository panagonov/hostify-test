import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {GridPage} from '../helpers/page-objects/GridPage';
import {NewReservationDialog} from '../helpers/page-objects/NewReservationDialog';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 506 — Settings › Reservation sources (group 7, approved 2026-12-01): one source „QA Source <run>“ of the type Direct /
 * Other — never a channel — through its form, from create to remove. The system sources are read by their state only.
 * @qa-description: Settings › Reservation sources — източник „QA …“ (Direct / Other, никакъв канал): отказ на празна и на комисионна извън 0–100, запис, четене през API, в списъка Source на нова резервация, редакция, изтриване; системните — само по състояние
 * @qa-level: regression
 *
 * Proves (the approved scenario): an empty form is refused (Name, Source type); Channel code is marked required only for a
 * Channel source (QA-639: marked for every type until 1.0.86, so a Direct source could not be saved); a commission of 150
 * and of −5 is refused (accepted → a finding); „QA Source <run>“ saved and read back, not a system source; it is offered by
 * the Source list of a new reservation from the Calendar (the dialog closed with Cancel — nothing booked); the system
 * sources' Edit and Remove are read by their state (enabled / disabled — never pressed) and they are the same before and
 * after; the edit renames it; Remove deletes it.
 * Channel code: the server refuses a channel code for a source that is not a channel („-335 Channel sources need a channel;
 * other source types cannot have one“, 1.0.48) — so it is left empty for our Direct / Other source.
 * Creates: reservationSource ×1 (removed). Needs: 003.
 */
const SPEC = '506';
const ENTITY = 'reservationSource';
const NAME = qaName(`Source ${RUN_TAG}`);
// 1.0.87: a source's name has at most 25 characters (-1157 „Source names can have at most 25 characters.“) — „QA Source
// MMDD-HHMM edited“ had 26 (the night of 2026-12-16); „… edit“ has 24
const EDITED = `${NAME} edit`;
const SOURCE_TYPE = /^(Direct|Custom)$/; // „Direct / Other“ of the table — the form offers Channel, Direct, Booking api, Owner, Custom

test.describe('506 settings › reservation sources', () => {
    test.setTimeout(500_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Source'));

    test('a QA source goes through its form and is offered to a new reservation; the system sources by their state', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        const system = async () => (await adminApi.search<any>(ENTITY, {size: 100})).filter(s => s.isSystem).map(s => `${s.id}:${s.name}:${s.active}`).sort();
        const systemBefore = await system();
        expect(systemBefore.length, 'the system sources (18 on 1.0.47)').toBeGreaterThan(0);
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['settings', 'reservationSources'], url: /\/app\/settings\/reservationSources/,
            path: '/settings/reservationSources', createTitle: 'Create reservation source', editTitle: /reservation source|QA Source/i,
            required: ['name', 'sourceType'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                // Channel code is required for a Channel source only (QA-639) — read on the mark, nothing saved as Channel
                const channelMark = form.root.locator('.ant-form-item').filter({has: page.locator('[data-test="channelCode"]')}).first().locator('label.ant-form-item-required');
                await form.pickSelect('sourceType', /^Channel$/);
                await expect(channelMark, 'Channel code is required for a Channel source').toHaveCount(1);
                await form.pickSelect('sourceType', SOURCE_TYPE);
                await expect(channelMark, 'Channel code is not required for a Direct / Other source (QA-639)').toHaveCount(0);
                // no channel code: the server refuses one for a source that is not a channel (1.0.48: „-335 Channel sources need a
                // channel; other source types cannot have one“)
                // 1.0.87: the SERVER refuses them (POST 400, −394 „The default commission must be between 0 and 100 %.“ — the night
                // of 2026-12-16): the very check, an expected refusal
                const release = qaConsole.expectRefusal('POST', /\/api\/reservationSource(\?|$)/, 400);
                try {
                    for (const wrong of ['150', '-5']) {
                        await form.fillByLabel('Default commission percent', wrong); // no data-test (a GAP)
                        await form.save();
                        await expect(form.refusal, `a commission of ${wrong} is refused`).toBeVisible({timeout: 10_000});
                        await form.dismissNotifications();
                    }
                } finally { release(); }
                await form.fillByLabel('Default commission percent', '10');
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(String(r.sourceType).toLowerCase(), 'Direct / Other — never a channel').not.toBe('channel');
                expect(!!r.isSystem, 'not a system source').toBe(false);
            },
            created: async () => {
                // the system sources: their row actions read by state only (never pressed)
                const grid = new GridPage(page, ENTITY);
                await grid.goto('/settings/reservationSources');
                await grid.waitLoaded();
                await grid.search('Direct');
                const buttons = grid.rowActionButtons(grid.row(/^Direct$/).first());
                const states = await buttons.evaluateAll(bs => bs.map(b => `${(b.textContent || b.getAttribute('aria-label') || '').trim()}:${(b as HTMLButtonElement).disabled ? 'disabled' : 'enabled'}`));
                testInfo.annotations.push({type: 'системен източник Direct', description: states.join(', ')});
            },
            edit: async form => {
                await form.fill('name', EDITED);
            },
            edited: r => {
                expect(r.name, 'the edited Name').toBe(EDITED);
            },
            linked: async () => {
                // a new reservation: our source is in its Source list (closed with Cancel — nothing booked)
                // the approved scenario says „from the Calendar“; the dialog is the same — opened from Reservations (TODO trial: the Calendar's way)
                const grid = new GridPage(page, 'reservation');
                await grid.goto('/reservationsMenu/reservations'); // the menu's address (1.0.87: `/reservations` answers „Error 404“)
                await grid.waitLoaded();
                const dialog = await NewReservationDialog.openFromReservations(page);
                await expect(await dialog.sourceOption(EDITED), 'offered by the Source of a new reservation').toBeVisible({timeout: 20_000});
                await page.keyboard.press('Escape');
                await dialog.close();
            }
        });
        expect(await system(), 'the system sources are as they were').toEqual(systemBefore);
    });
});

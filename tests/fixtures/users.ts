/**
 * The people of the QA account, one per role — the suite signs in as each of them (`signInAs(role)`), so every page is
 * tested from the role that works on it. Spec 100 creates them through Settings › Users (create when missing); they
 * share ONE known password (`QA_USERS_PASSWORD` of .env, the administrator's when unset). The administrator itself is
 * made by 002 (`QA_ADMIN_EMAIL`). E-mails end in `.test`: nothing is ever delivered.
 */
export type QaRole = 'admin' | 'manager' | 'propertyManager' | 'revenueManager' | 'bookingAgent' | 'accountant' | 'teamSupervisor' | 'housekeeper' | 'maintenanceTechnician';

export interface QaUser {
    role: QaRole
    /** The role's name as the Users form offers it (the securityGroup name). */
    roleLabel: string
    name: string
    email: string
}

/** The people spec 100 creates. The property manager is NOT among them: the Users form locks a Property Manager to
 *  "Selected listings" and requires at least one listing — the account has none before the listings specs (2xx), so
 *  that person is created by the spec that follows the first listings (see docs/conventions.md → Data). */
export const QA_USERS: Record<Exclude<QaRole, 'admin'>, QaUser> = {
    manager: {role: 'manager', roleLabel: 'Manager', name: 'QA Manager', email: 'qa.manager@hostify-qa.test'},
    propertyManager: {role: 'propertyManager', roleLabel: 'Property Manager', name: 'QA Property Manager', email: 'qa.property.manager@hostify-qa.test'},
    revenueManager: {role: 'revenueManager', roleLabel: 'Revenue Manager', name: 'QA Revenue Manager', email: 'qa.revenue.manager@hostify-qa.test'},
    bookingAgent: {role: 'bookingAgent', roleLabel: 'Booking Agent', name: 'QA Booking Agent', email: 'qa.booking.agent@hostify-qa.test'},
    accountant: {role: 'accountant', roleLabel: 'Accountant', name: 'QA Accountant', email: 'qa.accountant@hostify-qa.test'},
    teamSupervisor: {role: 'teamSupervisor', roleLabel: 'Team Supervisor', name: 'QA Team Supervisor', email: 'qa.team.supervisor@hostify-qa.test'},
    housekeeper: {role: 'housekeeper', roleLabel: 'Housekeeper', name: 'QA Housekeeper', email: 'qa.housekeeper@hostify-qa.test'},
    // 1.0.69: „the housekeeper's experience with the task app, its own and its team's tasks, their issues and expenses, no money
    // and no guest contacts; it reads the units' cleaning state but does not change it“ (the QA person, 2026-12-11: in 100 and 102)
    maintenanceTechnician: {role: 'maintenanceTechnician', roleLabel: 'Maintenance technician', name: 'QA Maintenance Technician', email: 'qa.maintenance.technician@hostify-qa.test'}
};

/**
 * A person of the platform's support who entered the account through a staff session (Platform Admin, 1.0.29): the
 * platform adds them to the account's people as "admin (staff)" with the address `staff.<token>.<account id>@staff.invalid`.
 * They belong to THIS account (its id is in the address) — neither a person of another account nor one of the suite's
 * people; a test counts them apart and never names them (the QA person, 2026-11-26: the staff session of 10:25).
 */
export const isSupportStaff = (email: unknown, accountId: string | null): boolean =>
    !!accountId && new RegExp(`^staff\\.[^@]*\\.${accountId.replace(/[^0-9a-f-]/gi, '')}@staff\\.invalid$`, 'i').test(String(email || ''));

/** The roles spec 100 creates (no listings yet): everyone but the property manager. */
export const USERS_WITHOUT_LISTINGS: QaUser[] = Object.values(QA_USERS).filter(u => u.role !== 'propertyManager');

/** A person who is INVITED and never signs in (spec 100): created through the form with the status "Invited" and no
 *  password, so the Users grid shows the "Resend invitation" button on the row (1.0.10). The button is never pressed;
 *  the invitation the platform sends on creation goes to a `.test` address — nothing is delivered. Not a role of
 *  `signInAs`: this person has no password. */
export const QA_INVITED_USER = {roleLabel: 'Housekeeper', name: 'QA Invited', email: 'qa.invited@hostify-qa.test'} as const;

/**
 * One of the suite's own test people (the QA person, 2026-12-18): the exact address of a role of `QA_USERS` or of the invited
 * person, in the active account's numbering (`toAccount` = `activeTenant().userEmail`). These people are KEPT between runs:
 * the cleanup of 002 neither deletes them nor counts them as leftovers, and 100 reuses them (finds → checks the role →
 * creates only the missing). Nothing else is matched — not a near address, not another `QA …` person.
 */
export const isQaPersona = (email: unknown, toAccount: (baseEmail: string) => string = base => base): boolean => {
    const address = String(email || '').trim().toLowerCase();
    return !!address && [...Object.values(QA_USERS).map(u => u.email), QA_INVITED_USER.email].some(base => toAccount(base).toLowerCase() === address);
};

/**
 * The account a person belongs to, read from the record itself (the QA person, 2026-12-21): „a person of another account“ is
 * told by the ACCOUNT, never by the e-mail's domain — the demo people the QA person generated by hand (13 on the account of
 * 2026-12-21, `@qa-automation-….test`) are the account's own. The user record names its account as `tenant` (`{id, name}` or
 * the id) and / or `tid` (the account's id, or a list of ids). `null` when the record names none.
 */
export const accountIdsOf = (record: any): string[] | null => {
    const ids = [record?.tenant?.id ?? record?.tenant, ...(Array.isArray(record?.tid) ? record.tid : [record?.tid])]
        .filter(v => typeof v === 'string' && v.length > 0) as string[];
    return ids.length ? [...new Set(ids)] : null;
};
/** true / false: the record is / is not of the account; null: it names no account (said apart, never guessed). */
export const isOfAccount = (record: any, accountId: string | null): boolean | null => {
    const ids = accountIdsOf(record);
    return ids === null || !accountId ? null : ids.includes(accountId);
};

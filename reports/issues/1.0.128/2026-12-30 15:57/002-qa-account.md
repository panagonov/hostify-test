# 002-qa-account — почистване на предишния пуск; акаунт „QA Automation“ и неговият администратор през формите

- Пуск: 2026-12-30_15-57-30 · Приложение: https://next.hostify.com · Версия: 1.0.128
- Спек: `tests/e2e/002-qa-account.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: the QA account exists — created through the Accounts form when missing

_Нов в този пуск._

**Какво се обърка**

```
Error: STOP — DELETE /inboxThread?id=it-_CvVxqIBwwV1_ahLiNOZ is a message to a record not of the suite (names 1 record(s) not of the suite) — only our conversations, reservations and guests; the suite never sends it (2026-12-30T14:00:36.999Z).
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `002_the_QA_account_exists_created_through_the_Accounts_form_when_missing__trace.zip` · 155 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:59:10.513 | DELETE | `/api/reservation?id=8lnMnaIBdjuH7G_tAZ4M` | 200 | 221 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:11.228 | DELETE | `/api/reservation?id=U1nKnaIBdjuH7G_tZ56B` | 200 | 124 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:11.612 | DELETE | `/api/reservation?id=CFnJnaIBdjuH7G_tCZ6N` | 200 | 238 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:12.100 | DELETE | `/api/reservation?id=QVnGnaIBdjuH7G_te507` | 200 | 108 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:12.459 | DELETE | `/api/reservation?id=h1m6naIBdjuH7G_teJpy` | 200 | 115 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:12.781 | DELETE | `/api/reservation?id=HFm4naIBdjuH7G_t6Zqs` | 200 | 107 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:13.120 | DELETE | `/api/reservation?id=oVmanaIBdjuH7G_twZLb` | 200 | 137 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:13.483 | DELETE | `/api/reservation?id=mVmanaIBdjuH7G_ttpJ7` | 200 | 122 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:13.914 | DELETE | `/api/reservation?id=flmanaIBdjuH7G_tJpIc` | 200 | 201 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:14.343 | DELETE | `/api/reservation?id=BlmYnaIBdjuH7G_toJKw` | 200 | 166 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:14.752 | DELETE | `/api/reservation?id=_FmYnaIBdjuH7G_tl5FD` | 200 | 166 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:15.376 | DELETE | `/api/reservation?id=11mYnaIBdjuH7G_tAJHS` | 200 | 201 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:15.795 | DELETE | `/api/reservation?id=OVmWnaIBdjuH7G_tUJF4` | 200 | 263 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:16.291 | DELETE | `/api/reservation?id=HVkanaIBdjuH7G_tS2mv` | 200 | 177 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:16.700 | DELETE | `/api/reservation?id=S1ntnKIBdjuH7G_tbl0f` | 200 | 186 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:17.099 | DELETE | `/api/reservation?id=o1nrnKIBdjuH7G_telzS` | 200 | 230 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:17.659 | DELETE | `/api/reservation?id=8lnonKIBdjuH7G_t91tj` | 200 | 147 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:18.125 | DELETE | `/api/reservation?id=W1nmnKIBdjuH7G_tZFvk` | 200 | 126 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:18.498 | DELETE | `/api/reservation?id=bFmsnKIBdjuH7G_t90y5` | 200 | 171 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:18.951 | DELETE | `/api/reservation?id=ClmrnKIBdjuH7G_t2kwp` | 200 | 141 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:19.336 | DELETE | `/api/reservation?id=BVmonKIBdjuH7G_tC0sc` | 200 | 146 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:19.731 | DELETE | `/api/reservation?id=r1mnnKIBdjuH7G_tEErr` | 200 | 148 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:20.200 | DELETE | `/api/reservation?id=rBNQmqIBUPaxmUxWJUox` | 200 | 149 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:20.626 | DELETE | `/api/reservation?id=pBNPmqIBUPaxmUxW30rV` | 200 | 174 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":2}]"}` |
| 15:59:21.041 | DELETE | `/api/reservation?id=WBNMmqIBUPaxmUxWJ0qM` | 200 | 260 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:21.629 | DELETE | `/api/reservation?id=GBOnmaIBUPaxmUxWrEQ2` | 200 | 142 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:22.033 | DELETE | `/api/reservation?id=-BOmmaIBUPaxmUxWqEOU` | 200 | 212 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-automation_run\",\"doc_count\":1}]"}` |
| 15:59:22.507 | DELETE | `/api/guest?id=8FnLnaIBdjuH7G_t_Z4X` | 200 | 164 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:22.774 | DELETE | `/api/guest?id=UVnKnaIBdjuH7G_tY54O` | 200 | 355 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:23.240 | DELETE | `/api/guest?id=BFnJnaIBdjuH7G_tBp43` | 200 | 192 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:23.517 | DELETE | `/api/guest?id=P1nGnaIBdjuH7G_teJ0h` | 200 | 202 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:23.827 | DELETE | `/api/guest?id=hVm6naIBdjuH7G_tdJr0` | 200 | 117 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:24.067 | DELETE | `/api/guest?id=Glm4naIBdjuH7G_t5pqz` | 200 | 112 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:24.301 | DELETE | `/api/guest?id=fFmanaIBdjuH7G_tIpLu` | 200 | 151 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":3}]"}` |
| 15:59:24.579 | DELETE | `/api/guest?id=01mXnaIBdjuH7G_t_ZGF` | 200 | 243 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":3}]"}` |
| 15:59:24.960 | DELETE | `/api/guest?id=N1mWnaIBdjuH7G_tTJFe` | 200 | 148 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:25.233 | DELETE | `/api/guest?id=G1kanaIBdjuH7G_tSGk-` | 200 | 247 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:25.591 | DELETE | `/api/guest?id=AVnwnKIBdjuH7G_tl14t` | 200 | 180 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:25.901 | DELETE | `/api/guest?id=SVntnKIBdjuH7G_tal3p` | 200 | 193 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |
| 15:59:26.213 | DELETE | `/api/guest?id=oVnrnKIBdjuH7G_td1xL` | 200 | 151 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |

… и още 115 заявки (показани са първите 40).

**Как да се възпроизведе**

1. Спек `tests/e2e/002-qa-account.spec.ts`, проверка „the QA account exists — created through the Accounts form when missing“.

---

Какво проверява спекът: 002 — the QA account and its administrator exist, and the account holds no record of the previous run (the demo data

---
id: flex-money
name: Flex Money — delivery map
kind: delivery
status: living
released: unreleased
owner: Delivery lead
classification: Internal
review_ids: [FS-1200, FS-1201, FS-1210, FS-1221, FS-1222, FS-1225, FS-1231]
last_reviewed: 2026-11-28
---

# Flex Money · delivery map

Customer CU-08 in docs/customers.md. A money remittance operator and
forex bureau in Kenya, with an office in Uganda, licensed by the Central
Bank of Kenya. The sources are discovery in August, the prototype run on
its files, and the meeting with its senior management of 18 November
2026; the papers are in clients/flex-money/ outside git. Its figures stay
there: its NDA forbids disclosure, and nothing of its data is written
here (LQ-47, LQ-48). Statuses are not repeated here: each capability's
status is in its module.

**At a glance** (FS-1053)

| | |
|---|---|
| Customer | CU-08, a money remittance operator and forex bureau; in discussion |
| What we deliver | Reconciliation & Observability, from the prototype; treasury later (§1) |
| Its products | None (§5) |
| Where it runs | The prototype on a cloud server outside Kenya, to move (LQ-52); production not decided |
| Now | A scope document, drafted by us and added to by Flex Money, then its directors decide |
| Waiting on it | 5 open answers (§4) |
| Waiting on us | 3 (§4) |
| Its last release | 2026.11.19, to stamp (§8) |
| Document code | To agree (FS-1091) |

## 1 · The engagement

Reconciliation for a remittance hub: what its sending partners say they
funded, what its payout partners paid, and what its banks and mobile
money hold, agreed each day. A prototype built by our team matches its
own statement files; it is to be absorbed into the platform (FS-1201).
After the meeting of 18 November there is no pilot: a scope document,
then the commercials apart, then its directors' decision (FS-1225). The
road we presented: partner reconciliation now, automated data loading
next, then the branches, then treasury. We work beside its remittance
and teller systems, and replace neither unless it plans to (FS-1222).

## 2 · Requirements against capabilities

From discovery in August, the working session of 16 October and its own
review of 18 November. Each is what Flex Money is working towards.

| Id | Requirement | Capabilities | Fit | Notes |
|---|---|---|---|---|
| FM-01 | Partner, bank and mobile-money statements loaded as they are and matched in one place | RO-01, RO-02 | Partial | The prototype matches its files (FS-1221) |
| FM-02 | Each remittance reconciled three ways, sending partner, payout partner and bank, with items in transit held and dated | RO-03, RO-04 | Gap | Asked in its review of 18 November |
| FM-03 | One shared list of exceptions, each with its evidence, its owner and its age | RO-05, RO-06 | Partial | The prototype lists and traces; owners and ageing to come |
| FM-04 | Files that load themselves: M-Pesa, Airtel Money, the banks, the remittance system by API | RO-01, RO-21 | Gap | Step 2 of the road |
| FM-05 | FX and fees on every item, and the margin by corridor | RO-26 | Gap | |
| FM-06 | Each partner's balance proven daily, and prefunding warned before it runs low | TR-10 | Gap | Treasury, step 4 (FS-1210) |
| FM-07 | Closing positions tied to its ledger, no summary re-keyed | RO-08 | Gap | |

## 3 · Out of scope

- **Its remittance system and its teller system:** we read from them and
  replace neither, unless it plans to change one (FS-1222, LQ-53).
- **The branches and treasury** come after the first two steps, each
  agreed before it starts.

## 4 · Open answers

### Open

By who answers (FS-1053); the numbers never change.

**For Flex Money:**

| # | Question | Raised | Status |
|---|---|---|---|
| 1 | Do we hold the NDA signed by both sides? Our copy is signed by Dibon only (DR-084) | 2026-11-14 | Open |
| 2 | Its written word on where its data is processed, and by whom (LQ-52) | 2026-11-18 | Open |
| 3 | The statement files still to come | 2026-11-18 | Open |
| 4 | One owner on its side; is the Uganda office in scope? | 2026-11-18 | Open |
| 5 | Its additions to the scope document | 2026-11-18 | Open |

**For us:**

| # | Question | Raised | Status |
|---|---|---|---|
| 6 | The provenance marked "to confirm" on its documents (DR-082, DR-085 to DR-088) | 2026-11-19 | Open |
| 7 | The scope document, the one-page tie of the figures, and the commercials | 2026-11-18 | Open |
| 8 | Is the deck emailed on 20 November the file we keep as DR-083? If not, it is kept as an Original of its own | 2026-11-23 | Open |

### Answered

| # | Question | Raised | Status |
|---|---|---|---|

## 5 · Its products

None: it has no product versions with us.

## 6 · Documents

Where its documents are held, then the table: every document registered
for it in the document register, generated (FS-857); those in force
first, and those replaced or withdrawn after, under "Earlier versions"
(FS-1053). Register a
document there, or with dibon received or dibon meeting, never here.

*Generated from the [document register](../governance/document-register.md) by tools/docregister.js: edit the register, never this table.*

| Id | Title | Type | Summary | Kind | Status | Date | From |
|---|---|---|---|---|---|---|---|
| DR-036 | Reconciliation dashboard demonstration and its script | deck | A demonstration of the reconciliation dashboard, with the script it follows | Working | draft | 2026-08-04 | Dibon |
| DR-078 | Reconciliation today, and the road from here: the deck as presented (DC-FS-DK-MTG-002) | deck | The deck shown to Flex Money's senior management on 18 November, five figures changed by our team before the meeting; the copy of record, to be sent as a PDF of the slides shown | Record | to keep | 2026-11-18 | Dibon |
| DR-080 | July 2026 statements, as shared (an archive) | statement | Its agency, partner and payout statements for July 2026, as it shared them in its Drive folder; real transactions, held on the NDA alone (LQ-48) | Original | kept | 2026-11-14 | Flex Money's finance team |
| DR-081 | June 2026 statements, as shared (an archive) | statement | Its statements for June 2026, from the same Drive folder; without its largest partner's files | Original | kept | 2026-11-14 | Flex Money's finance team |
| DR-082 | A third archive from its Drive folder | statement | To confirm: what it holds beside the June and July archives; downloaded the same day | Original | kept | 2026-11-14 | Flex Money's finance team |
| DR-083 | Flex Reconciliation: Dibon demo review and next stage, its review of our demonstration | review | Flex Money's review of our demo (DC-FS-DK-MTG-002): what to watch, what to ask of us, four gated steps to production; sent to Jimmy, commercial lead, on 20 November. [Detail](../customers/flex-money.md#dr-083). | Original | kept | 2026-11-18 | Flex Money |
| DR-084 | Mutual NDA of 12 August, as signed by Dibon | agreement | Signed and stamped for Dibon; Flex Money's name and signature blank in our copy. To confirm: its countersigned copy | Record | to keep | 2026-08-12 | Dibon |
| DR-085 | Operational briefing | note | Our account of discovery with its operations and finance teams. To confirm: whether it went to Flex Money | Working | draft | file dated 2026-11-14 | Dibon |
| DR-086 | Discovery meeting agenda | meeting | Our agenda for discovery in August, promising a process map, a gap analysis, a recommended solution and a roadmap; shared with Flex Money (to confirm) | Working | shared | file dated 2026-11-14 | Dibon |
| DR-087 | Discovery questionnaire | questionnaire | Our questions for its teams at discovery; shared with Flex Money (to confirm) | Working | shared | file dated 2026-11-14 | Dibon |
| DR-088 | Roles and permissions for the reconciliation tool, a draft | specification | Roles drafted for the prototype; it names Dibon wrongly. To confirm: whose it is; if Flex Money's, it is kept as an original | Working | draft | file dated 2026-11-14 | To confirm |

### Notes on its documents

The longer story of some documents, kept here so the register's summaries stay one sentence (FS-1231). Each is linked from its row.

#### DR-083

**Flex Reconciliation: Dibon demo review and next stage.** Flex Money's own deck after the meeting of 18 November, prepared for one of its directors: what to watch, what to ask of us, and four gated steps to production. We first held it from the meeting's folder. Flex Money sent it officially by email on Friday 20 November 2026 at 14:09, under the subject "Automation of Reconciliations", from a member of its team (role to confirm) to Jimmy, commercial lead, copied to two others. Whether the attachment is this very file, fingerprint 009ee6e6a8ac, is to confirm (§4, 8).

## 7 · People and roles

**Dibon:** Jimmy, commercial lead, leads the engagement; Lillian and Max
built the prototype and run it with its finance team. **Flex Money,** by
role: its directors, who decide; its finance manager; its finance team,
who reconcile today; its treasury; its operations, at the branches.

## 8 · Changelog

### 2026.11.23 · minor

**Decided:** no pilot; a scope document, then the commercials, then its
directors' decision (FS-1225).

**Changed:** this map opened, with its requirements from its own review
(FS-1231).

**Exchanged:** its documents filed (DR-080 to DR-088); the deck shown on
18 November (DR-078); its review of our demonstration, received
officially by email on 20 November (DR-083).

**Status:** to stamp

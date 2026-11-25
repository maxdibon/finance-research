---
id: nbk
name: NBK — delivery map
kind: delivery
status: living
released: unreleased
owner: Delivery lead
classification: Internal
review_ids: [FS-417, FS-419, FS-420, FS-443, FS-1235, FS-1244]
last_reviewed: 2026-11-25
---

# NBK · delivery map

Customer CU-04 in docs/customers.md: National Bank of Kenya, a bank, with
Dibon since 2021. Owned by Access Bank since 30 May 2025, bought from KCB
Group, with a merger with Access Bank Kenya planned; its own site now
names it National Bank Limited (FS-1244). The source is the project list read on 5 October 2026
(FS-443) and the documents we hold (§6). Whether its contract lets us name
it outside Dibon is to confirm (FS-420). Statuses are not repeated here:
each capability's status is in its module.

**At a glance** (FS-1053)

| | |
|---|---|
| Customer | CU-04, a bank; live |
| What we deliver | Its SMS gateway, supplied, installed, upgraded and maintained; a USSD code in 2026 (§1) |
| Its products | None on Kapu (§5) |
| Where it runs | Its own environment (to confirm) |
| Now | Six engagements since 2021, five of them active or ongoing; its SME banking met on 25 November, the deck and the full portfolio sent (§1) |
| Waiting on it | None recorded (§4) |
| Waiting on us | Whether its contract lets us name it (FS-420) |
| Its last release | 2026.11.25, to stamp (§8) |
| Document code | To agree (FS-1091) |

## 1 · The engagement

Since 2021: an SMS gateway, supplied, installed and upgraded, with
international SMS termination, and its support and maintenance;
transactional and promotional SMS; SMS and email templates; shortcodes,
and a USSD code in 2026. We have also described for it a system that
reconciles its automated channels and handles their exceptions (DR-033):
what reconciliation and observability could do for it is a conversation
to have.

**SME banking (FS-1244).** A first conversation with someone in NBK's SME
banking may come, its format not yet known. What we would bring: SME
Recon, offered through NBK to its business customers, and its deck
DC-FS-DK-MTG-003 (v0.1, a draft, kept with the client's papers, outside
git), drawn from NBK's own pages read on 25 November 2026: its SME and
micro accounts, its unsecured SME loans, ElimuKonnect for schools and
MajiKonnect for the water sector. The bank channel proposal
(DC-FS-PR-BCH-001) goes with it once reviewed for NBK. With the merger
planned, who decides at NBK, and on whose systems, is a question to ask.

The owner met someone in its SME banking on 25 November, whose role is
to do with user experience (to confirm), and showed the deck and the full
portfolio; he sent both that evening, the deck issued at 1.0 on his
review alone (DR-094, DR-095). The next step proposed: a working session
with SME banking and digital.

## 2 · Requirements against capabilities

What NBK uses of ours, as the customers register records it. Each is
what NBK is working towards.

| Id | Requirement | Capabilities | Fit | Notes |
|---|---|---|---|---|
| NB-01 | A USSD code with menus of its own | OC-03 | Covered | 2026 |

## 3 · Out of scope

- **Its SMS gateway:** a system we supplied and maintain, not part of the
  portfolio.

## 4 · Open answers

### Open

By who answers (FS-1053); the numbers never change.

None recorded.

### Answered

| # | Question | Raised | Status |
|---|---|---|---|

## 5 · Its products

None on Kapu.

## 6 · Documents

Where its documents are held, then the table: every document registered
for it in the document register, generated (FS-857); those in force
first, and those replaced or withdrawn after, under "Earlier versions"
(FS-1053). Register a
document there, or with dibon received or dibon meeting, never here.

*Generated from the [document register](../governance/document-register.md) by tools/docregister.js: edit the register, never this table.*

| Id | Title | Type | Summary | Kind | Status | Date | From |
|---|---|---|---|---|---|---|---|
| DR-033 | Automated channels reconciliation and exception handling system | proposal | A system for reconciling automated channels and handling their exceptions, described for NBK | Record | to keep | 2026-10-01 | Dibon (to confirm) |
| DR-094 | Dibon for NBK SME banking v1.0, the named copy sent (DC-FS-DK-MTG-003) | deck | SME Recon offered through NBK to its business customers, schools and water providers first; shown to its SME banking on 25 November and emailed the same day. | Record | to keep | 2026-11-25 | Dibon |
| DR-095 | Dibon Financial Services Portfolio v1.3, the named copy sent (DC-FS-PF-FUL-001) | portfolio | The full portfolio, named for National Bank of Kenya, shown to its SME banking on 25 November and emailed with the deck the same day. | Record | to keep | 2026-11-18 | Dibon |

## 7 · People and roles

**Dibon:** Jimmy, commercial lead. **NBK,** by role: its digital channels
team, its IT; someone in its SME banking, a role to do with user
experience (to confirm); its people's names are in Dibon's Odoo.

## 8 · Changelog

### 2026.11.25 · minor

**Changed:** this map opened, from the customers register and the
documents we hold (FS-1235); NBK's owner, Access Bank since May 2025;
a first conversation with its SME banking, its deck issued and sent with
the full portfolio (FS-1244).

**Status:** to stamp

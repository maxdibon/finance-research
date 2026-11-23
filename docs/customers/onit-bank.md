---
id: onit-bank
name: Onit Bank — delivery map
kind: delivery
status: living
released: unreleased
owner: Delivery lead
classification: Internal
review_ids: [FS-384, FS-390, FS-391, FS-612, FS-991, FS-1235]
last_reviewed: 2026-11-23
---

# Onit Bank · delivery map

Customer CU-02 in docs/customers.md. A microfinance bank (formerly Maisha
Microfinance), whose core is Craft Silicon's Bankers' Realm (FS-612). Its
production record with us is named with the owner's permission (FS-391).
Statuses are not repeated here: each capability's status is in its module.

**At a glance** (FS-1053)

| | |
|---|---|
| Customer | CU-02, a microfinance bank; past |
| What we delivered | Kapu Collect and Kapu Pay Gateway, with W-Harambee as the partner (§1) |
| Its products | None on Kapu now (§5) |
| Where it ran | In production from February 2025 to June 2026 |
| Now | Production ended in June 2026; the bank chose more traditional banking services |
| Waiting on it | None recorded (§4) |
| Waiting on us | A conversation on where its 2026 choice leads (FS-991) |
| Its last release | 2026.11.23, to stamp (§8) |
| Document code | To agree (FS-1091) |

## 1 · The engagement

Kapu Collect and Kapu Pay Gateway ran in production at Onit Bank from
February 2025 to June 2026, with W-Harambee as the collection partner:
deposits by M-Pesa push prompt posted to the bank's core, withdrawals to
mobile, till or paybill, and phone numbers checked against their
registered names at account opening (FS-384). Production ended when the
bank chose more traditional banking services. What it is working towards
with M-Fanisi, its savings and loans on Airtel Money, is the next
conversation: wallet savings and loans on our lending and deposits
services, its core kept as the record, reconciliation around it (FS-991).

## 2 · Requirements against capabilities

What ran at Onit Bank, as the customers register records it. Each is
what the bank was working towards.

| Id | Requirement | Capabilities | Fit | Notes |
|---|---|---|---|---|
| ON-01 | Partners' systems signed in, each with a token of its own | CO-01 | Covered | Ran in production |
| ON-02 | Accounts opened through partners after an identity check, and sub-accounts under a customer | CO-02, CO-03 | Covered | Ran in production |
| ON-03 | Deposits by M-Pesa push prompt posted to the core on confirmation; withdrawals to mobile, till or paybill | CO-05, CO-06, RL-03, RL-19 | Covered | Ran in production |
| ON-04 | One collections API for M-Pesa | GW-01 | Covered | Ran in production |
| ON-05 | A phone number checked against the name its operator holds, at account opening | ID-05 | Covered | Through the bank's own agreement with Airtel |
| ON-06 | Metrics, logs and dashboards for the bank's operations team | CO-11 | Covered | Ran in production |

## 3 · Out of scope

- **Its core, Bankers' Realm:** worked with, never replaced.

## 4 · Open answers

### Open

By who answers (FS-1053); the numbers never change.

None recorded.

### Answered

| # | Question | Raised | Status |
|---|---|---|---|

## 5 · Its products

None on Kapu now.

## 6 · Documents

Where its documents are held, then the table: every document registered
for it in the document register, generated (FS-857); those in force
first, and those replaced or withdrawn after, under "Earlier versions"
(FS-1053). Register a
document there, or with dibon received or dibon meeting, never here.

*Generated from the [document register](../governance/document-register.md) by tools/docregister.js: edit the register, never this table.*

| Id | Title | Type | Summary | Kind | Status | Date | From |
|---|---|---|---|---|---|---|---|
| DR-031 | API technical documentation (February 2025), what ran at Onit Bank | specification | The API documentation of February 2025, describing what ran at Onit Bank; its author is to confirm | Record | to keep | 2026-10-03 | Dibon (to confirm) |

## 7 · People and roles

**Dibon:** Jimmy, commercial lead. **Onit Bank,** by role: its digital
channels team, its IT; its people's names are in Dibon's Odoo.

## 8 · Changelog

### 2026.11.23 · minor

**Changed:** this map opened, from the customers register and the
documents we hold (FS-1235).

**Status:** to stamp

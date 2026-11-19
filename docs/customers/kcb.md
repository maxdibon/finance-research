---
id: kcb
name: KCB — delivery map
kind: delivery
status: living
released: unreleased
owner: Delivery lead
classification: Internal
review_ids: [FS-443, FS-612, FS-1231]
last_reviewed: 2026-11-19
---

# KCB · delivery map

Customer CU-03 in docs/customers.md. A bank, with Dibon since 2021. The
source is the project list read on 5 October 2026 (FS-443) and the
documents we hold (§6). Statuses are not repeated here: each capability's
status is in its module.

**At a glance** (FS-1053)

| | |
|---|---|
| Customer | CU-03, a bank; live |
| What we deliver | USSD and digital lending menus on our menu platform; work on its SMS gateway and CRM; an account mandate API, tested and not live (§1) |
| Its products | None on Kapu (§5) |
| Where it runs | Its own environment (to confirm) |
| Now | Ongoing in 2026: SMS gateway enhancements, CVM integration, a move to new APIs, CRM projects, e-mobility |
| Waiting on it | None recorded (§4) |
| Waiting on us | None recorded |
| Its last release | 2026.11.19, to stamp (§8) |
| Document code | To agree (FS-1091) |

## 1 · The engagement

Since 2021: its CRM and SMS gateway, both third-party products, worked
on and maintained; USSD and digital lending on Dibon's menu platform
(retailer finance, float, term loans); its loan engine and its cores
worked with (FS-612); an account mandate API, tested and not live. KCB
has since moved USSD to a platform of its own; the lending and SMS work
continued. Twenty engagements since 2021, five of them active (FS-443).

## 2 · Requirements against capabilities

What KCB uses or has tested of ours, as the customers register records
it. Each is what KCB is working towards.

| Id | Requirement | Capabilities | Fit | Notes |
|---|---|---|---|---|
| KB-01 | USSD menus of its own, for retail and digital lending | OC-03 | Covered | Release notes 3.2.3 and 3.2.34 (DR-024, DR-025) |
| KB-02 | Menus in English and Swahili | OC-14 | Covered | |
| KB-03 | Our payment instruction checked against the signing mandate on its account | MD-11 | Partial | The account mandate API, tested and not live (DR-023) |

## 3 · Out of scope

- **Its CRM and SMS gateway:** third-party products we work on, not ours.
- **Its cores and loan engine:** worked with, never replaced.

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
| DR-023 | Account mandate API specification, v1.1 | specification | The account mandate API we specified for KCB | Record | to keep | file dated 2022-11-15 | Dibon, supplied to KCB |
| DR-024 | USSD platform, deployment notes, release 3.2.3 | specification | Deployment notes for the USSD platform we supplied to KCB, release 3.2.3 | Record | to keep | file dated 2023-01-23 | Dibon, supplied to KCB |
| DR-025 | USSD platform, deployment notes, release 3.2.34 | specification | Deployment notes for the USSD platform we supplied to KCB, release 3.2.34 | Record | to keep | file dated 2024-03-14 | Dibon, supplied to KCB |
| DR-026 | M-Pesa B2C, C2B and reversal, technical proposal, v1.0 | proposal | Our technical proposal to KCB for M-Pesa payouts, collections and reversals | Record | to keep | file dated 2022-12-15 | Dibon, a proposal to KCB |
| DR-027 | MMC API specification, v2.7 | specification | The MMC API specification; that we supplied it is to confirm | Record | to keep | file dated 2024-01-29 | Dibon, supplied to KCB (to confirm) |
| DR-028 | MMC operations manual, v1.1 | specification | The MMC operations manual; that we supplied it is to confirm | Record | to keep | file dated 2023-02-14 | Dibon, supplied to KCB (to confirm) |
| DR-029 | Merchant financing menus | specification | The menus for merchant financing; that we supplied them is to confirm | Record | to keep | file dated 2023-01-25 | Dibon, supplied to KCB (to confirm) |

## 7 · People and roles

**Dibon:** Jimmy, commercial lead. **KCB,** by role: its digital
channels and lending teams, its IT; its people's names are in Dibon's
Odoo.

## 8 · Changelog

### 2026.11.19 · minor


**Changed:** this map opened, from the customers register and the
documents we hold (FS-1231).

**Status:** to stamp

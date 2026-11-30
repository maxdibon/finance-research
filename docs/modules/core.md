---
id: core
name: Kapu Core
kind: product
status: living
law: LR-36
released: 2026.10.16
owner: Product lead, Kapu
classification: Internal
audience: [mfi, sacco, bank]
depends_on: [access, identity, mandates, messaging, rails, recon-observability, financial-crime]
consumed_by: [mfi, sacco, collect, omni-channel, insights, financial-crime, decisioning, treasury]
review_ids: [FS-062, FS-066, FS-178, FS-179, FS-180, FS-184, FS-185, FS-303, FS-311, FS-316, FS-319, FS-320, FS-321, FS-354, FS-390, FS-431, FS-450, FS-453, FS-574, FS-578, FS-626, FS-633, FS-985, FS-1053, FS-1161, FS-1162, FS-1171, FS-1243, FS-1253]
last_reviewed: 2026-11-27
---

# Kapu Core

## 1 · In one paragraph

Kapu Core will be a hosted core banking system for institutions ready for
a modern core, or running without one: MFIs moving on from spreadsheets
or an earlier Mifos installation, Saccos moving on from desktop software,
tier-3 banks planning a core upgrade (FS-303, FS-354). It will run on
Apache Fineract, hosted in Kenya on Liquid's OpenStack cloud: clients,
savings, shares, loans, the general ledger, tellers and end-of-day. Kapu
products will run on it where the institution has no core of its own:
MFI, Sacco, Collect, omni-channel, reconciliation. Roan Capital's Kapu MFI
is in delivery on it (customers CU-01). Where the institution has a core,
they run on that core instead, as Collect did at Onit Bank (the
integrated mode, FS-390). Kapu Core is the native mode of the
architecture, packaged as a product (docs/architecture/README.md §4). **The money
stays in the institution's own accounts; Kapu Core will be its ledger.**
Deposit accounts are kept by the deposits service (FS-985;
docs/specs/deposits-service.md), loans by the lending service, both
posting through one core adapter.

## 2 · Who it is for

**Segments:** MFIs and Saccos moving off spreadsheets, paper or an earlier
system. Tier-3 banks and deposit-taking Saccos planning a core upgrade so
they can offer mobile money, open APIs and real-time reporting. Lenders who want
loans on a modern core while deposits stay where they are (the split
mode, FS-066).

**The problem, concretely:** institutions want a mobile-money payment to
reach the ledger without anyone keying it in, interest posted
automatically rather than by hand at month-end, and a general ledger the
board can read directly rather than one rebuilt in a spreadsheet. They
want to add a channel or a product on their own timetable, not as a
project on a core vendor's roadmap.

**People who use it:**

| Role | What they need from it |
|---|---|
| Operations and tellers | Accounts, deposits, withdrawals and transfers; tills that balance |
| Credit staff | Loan products, schedules and repayments that post themselves |
| Finance | A general ledger that is right every day, not rebuilt at month-end |
| Management and the board | Portfolio, liquidity and returns, from one source |
| Regulator and auditor | Returns produced from the ledger; an audit trail that is never edited |

## 3 · What it does

**Status:** Fineract provides the underlying features; Dibon packages,
configures, hosts and integrates them. Loans and migration are specified
in the MFI PRD; the rest is **Planned** until a deployment is live.

| Id | Capability | Status | Evidence | Phase |
|---|---|---|---|---|
| KC-01 | Clients: individuals and businesses; groups later | Planned | FS-316; MFI PRD FR-1.4 (party model ready for groups) | 1 |
| KC-02 | Savings and current accounts, fixed deposits; interest calculated and posted automatically | Planned | FS-316 | 1 |
| KC-03 | Shares, for Saccos | Planned | sacco SC-02 | 1 |
| KC-04 | Loans: products, schedules, charges, repayments split by component | Designed | MFI PRD FR-7 | 1 |
| KC-05 | General ledger: chart of accounts, accrual accounting, journal entries for every transaction | Planned | FS-316 | 1 |
| KC-06 | Tellers and cashiers: tills, cash in and out, till balancing | Planned | treasury TR-11 | 2 |
| KC-07 | End of day on the institution's own cycle: checks first, then accruals, closing and batch jobs at the configured time, watched, each failure told by severity and a severity 1 paged by phone | Planned | FS-316; FS-633: docs/specs/end-of-day-runner.md | 1 |
| KC-08 | Maker-checker on core transactions, through the mandate engine | Planned | mandates MD-12 | 1 |
| KC-09 | Mobile-money deposits and repayments posted in real time (M-Pesa, Airtel Money, T-Kash) | Planned | rails RL-03 to RL-05 | 1 |
| KC-10 | Standard reports, and regulatory returns for SASRA and CBK | Planned | FS-184. Assembled by financial-crime FC-13 (FS-431) | 2 |
| KC-11 | Migration from spreadsheets, Mifos or a previous core, with a signed-off reconciliation | Designed | MFI PRD FR-13 | 1 |
| KC-12 | Hosted per institution, isolated, on Liquid's OpenStack cloud | Planned | FS-032 | 1 |
| KC-13 | Open APIs for the institution's own apps and partners | Planned | FS-316 | 1 |
| KC-14 | Field-officer app with offline capture | Planned | FS-320: moved up to phase 2. Outside launch scope in MFI PRD §6; the benchmark leads with one. Specified as omni-channel OC-17 to OC-19 (FS-450). Owner, 2026-10-05: in v1 (FS-453) | 1 |
| KC-15 | The institution's business calendar: weekdays and weekends, its working hours, and its own closures; Kenya's public holidays (Public Holidays Act, law register LR-36), with a holiday on a Sunday moved to the Monday (s.4), the dates that depend on the moon, and the days the Cabinet Secretary declares by gazette, national or for a sub-county (s.3), entered under maker-checker as each is announced; election and swearing-in days (s.2(4), (5)). Faith-specific days (Part II and III of the Schedule) are recorded, not closures. Peak days and slow days are types of day too (FS-1161, FS-1162): the institution's month-ends, paydays, school-fee openings, December, and for a merchant Black Friday; and its public holidays, Sundays and January's first weeks; each with its expected multiple of the usual from its own history, reviewed after each, so a limit compares a day with its own kind (runbooks, peak and slow days). **Seasons too** (FS-1253): a span of days, November's discounts and December in most of our markets, January's first weeks below, with its own multiple, which every day in it carries beside its type's; velocity limits (FC-16) and float levels (rails rule 14) read both, so a December day is compared with Decembers. One source for every rule that counts days or windows (financial-crime FC-16 first), and Fineract's working days and holidays are set from it, so a loan schedule and a rule never disagree about a day (to confirm against Fineract) | Planned | Owner, 2026-10-06 (FS-574, FS-578) | 1 |

## 4 · Where it sits

**Depends on:** access, identity, mandates, messaging, rails,
recon-observability (it ties to its own rails every day), financial-crime
(regulatory returns, KC-10; FC-13).
**Used by:** mfi, sacco, collect (as the core for an institution without
one), omni-channel, insights, financial-crime (the business calendar,
KC-15, for its transaction rules), decisioning (repayment history for
the behaviour score and risk classes), and treasury (balances,
maturities and the business calendar, for its forecast).

**Who holds which record** (docs/architecture/README.md §2):

| Record | System of record | This module |
|---|---|---|
| The institution's money | **Its own bank accounts and mobile-money shortcodes** | **Never holds** |
| Accounts, balances, loans, the general ledger | **Kapu Core** | Holds, as the institution's ledger |
| Members' and customers' KYC | **Kapu Core** (FS-172) | Holds; national register (NPDM) results from identity |
| The institution as Dibon's customer | Odoo | — |
| Matches between the ledger and the rails | Recon engine | Feeds |

**What this module never stores:** money. A ledger records it; the
institution's accounts hold it.

**Under each ledger mode:** this module *is* the native mode. Where an
institution keeps its core, Kapu Core is not used, unless it moves loans
here and keeps deposits there (the split mode, FS-066), with recon tying
the two together.

## 5 · How it works

```
  members pay            M-Pesa . Airtel . T-Kash . bank
        |                              |
        v                              v
  +--------------------------------------------+
  |  INSTITUTION'S OWN ACCOUNTS AND SHORTCODES |  <-- the money
  +--------------------------------------------+
        | confirmations (rails)
        v
  +--------------------------------------------+
  |  KAPU CORE (Apache Fineract)               |  <-- the ledger
  |  clients . savings . shares . loans . GL   |
  |  tellers . end of day; its maker-checker   |
  |  off: the approval engine decides          |
  +--------------------------------------------+
     ^                             ^             |
     | through the CORE ADAPTER    |             v
  the lending and deposits      omni-channel   recon: ledger against the
  services (Kapu MFI, Kapu      apps, USSD     rails, every day; insights
  Sacco); Collect
```

## 6 · Rails and integrations

| Rail / system | Direction | Feed | Status |
|---|---|---|---|
| Mobile money | in / out | through rails | Planned (KC-09) |
| Banks | in / out | through rails | Planned — banks are next (FS-309) |
| Recon engine | out | postings and statements | Planned |
| Odoo general ledger | out | daily summarised totals | Planned (business-suite BS-08) |
| Regulators | out | returns | Planned (KC-10) |

## 7 · Regulatory position

- **Custody:** none. The institution's money stays in its own accounts.
- **Dibon as core vendor:** for deposit-taking Saccos, SASRA's vendor
  rules (FS-179 to FS-181); for banks, CBK's expectations of a core
  vendor (FS-321). Both include audits, regulator access and incident
  reporting.
- **Fit:** Fineract must be confirmed against each segment's needs before
  it is sold as the deposit core (FS-185).
- **Data:** members' KYC and balances are Confidential; ID numbers are
  Restricted. Hosted in-country.

## 8 · Controls

- **Maker-checker on every transaction that needs it** (KC-08).
- **Nothing is edited after posting.** Corrections are reversing entries.
- **The ledger ties to the rails every day,** through recon. A difference
  is a break, not an adjustment.
- **Attribution at the act** for tellers and approvers (access AC-05).

## 9 · Deployment

Hosted per institution on Liquid's OpenStack cloud (FS-032), or on the
institution's premises where it requires.

## 10 · What it does not do

- Hold money.
- Replace a core an institution wants to keep. Integrated first, always.
- Serve field officers on its own. The field-officer app (KC-14), in v1
  since FS-453, is built in omni-channel (OC-17 to OC-19).

## 11 · Open questions

FS-066, FS-185.

## 12 · Sources

- REVIEW.md FS-303, FS-311, FS-316, FS-319.
- Kapu Pay MFI PRD section, Draft v0.2, Jun 2026 — FR-7, FR-13, §6.
- docs/architecture/README.md §2, §4.
- Musoni System public site, read 2026-10-02, as a benchmark only.

## Regulations cited

*Generated from the instrument cards in docs/law/ by tools/citations.js: edit the cards, never this section.*

**[LR-36](../law/LR-36.md) The Public Holidays Act (Cap. 110).** Regulator: The Cabinet Secretary, who may declare further holidays. Made under: An Act of Parliament. In force: Yes. Version read: as at 2024-04-26, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/1912/21/eng@2024-04-26).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 2 | s. 2(4), s. 2(5) | The public holidays in the Schedule, with Islamic and Hindu holidays for those faiths; and the day of a general election (2(4)) and the day a President-elect is sworn in (2(5)) |
| s. 3 | s. 3 | The Cabinet Secretary may declare a further or substitute public holiday by notice in the Gazette, for all of Kenya or part of it |
| s. 4 | s. 4 | A public holiday in Part I of the Schedule falling on a Sunday moves to the next day that is not a holiday |

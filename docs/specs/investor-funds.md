---
id: investor-funds
name: Investor funds — build specification
kind: spec
type: build
status: draft
released: unreleased
release: phase 2
implements: [treasury]
depends_on: [product-versions, approval-engine, transactions]
used_by: []
owner: Chief Technology and Innovation Officer
classification: Internal
review_ids: [FS-1084, FS-1170, FS-1224, FS-1230, FS-1233]
last_reviewed: 2026-11-23
---

# Investor funds — build specification

Some institutions lend money that investors have placed with them for a
set time at a set yield, and want each investor's money, yield, tax and
statements kept as carefully as a loan. Roan Capital is one, and its
answers to our investor questionnaire (FS-1230) are the source of most of
what follows. This spec designs the service that keeps those
investments: their terms as an approved version, each investor's
contracts, the money in and out, and what each investor is owed. Whether
a non-deposit-taking lender may take such money at all is **LQ-38, still
open**, so the service is **off for every institution until counsel's
answer and the institution's own decision are recorded** (rule 1).
Nothing is built; every behaviour here is **designed**.

## 1 · Purpose and scope

What an institution owes each of its investors, and when, kept as data,
with every movement approved.

| Id | Capability | In R1 |
|---|---|---|
| TR-42 | Investment terms as a version | No |
| TR-43 | Investors and their contracts | No |
| TR-44 | Money in and out of an investment | No |
| TR-45 | Yield, tax and statements | No |
| TR-46 | Switched on per institution, after the law and the notice | No |

**Out of scope:** the investor's own pages (a channel on the customer
pages, FS-1170); the funder view of the portfolio (insights IN-16); the
institution's funding position, which treasury reads from here (TR-04);
pooled schemes run by a fund manager, whose records are the fund
system's (treasury §10).

**Where it sits.**

```
  +----------------------+                 +----------------------+
  | CUSTOMER PAGES       |                 | STAFF WORKSPACE      |
  | shows investments    |                 | records orders       |
  | [kapu_service]       |                 | [odoo]               |
  +----------------------+                 +----------------------+
            |  orders, statements                    |  orders
            v                                        v
  +---------------------------------------------------------------+
  | INVESTOR FUNDS                                                |
  | keeps investments                                             |
  | [kapu_service]                                                |
  +---------------------------------------------------------------+
            |  requests           |  transactions       |  positions
            v                     v                     v
  +-------------------+ +-------------------+ +-------------------+
  | APPROVAL ENGINE   | | RAILS             | | TREASURY          |
  | decides           | | moves money       | | forecasts funding |
  | [kapu_service]    | | [kapu_service]    | | [kapu_service]    |
  +-------------------+ +-------------------+ +-------------------+
```

**Reading it:** orders come from the investor's own pages or from the
institution's staff on the investor's instruction, and statements go back
to the investor's pages; every movement of money
is a transaction the approval engine decides before the rails move it;
treasury reads each contract as a funding source with its maturities.

**Related:** implements [treasury](../modules/treasury.md); depends on
[product-versions](product-versions.md),
[approval-engine](approval-engine.md) and
[transactions](transactions.md); used by none yet; journeys none yet.

## 2 · Concepts

- **Investor:** a person or organisation that places money with the
  institution, vetted as rule 4 says. Not a borrower, and not a depositor
  unless LQ-38's answer makes them one.
- **Investment terms:** an investment product's version (TR-42): the lock,
  the yield bands, the payout choices, the notice, the tax, the currency.
  Written in the form product-versions §3 gives a loan's terms, with a
  vocabulary of its own (§3 below).
- **Contract:** one investment by one investor, under one version of the
  terms, from one date. Its terms never change after signing (rule 2).
- **Lock:** how long the money stays; a minimum, and the investor's
  choice above it (Roan Capital: six months at least, twelve encouraged).
- **Top-up:** more money from the same investor; a contract of its own,
  with its own lock (rule 3).
- **Yield band:** the yield for an amount range, with the period it is for
  (a year, a month). Bands cover the range offered, with no gap (rule 5).
- **Payout or reinvestment:** at each yield date, the yield is paid to the
  investor, or added to the contract's balance, as the investor chose.
- **Notice:** how long before the money is paid back after the lock ends
  (Roan Capital: three months' notice, the money within a month).
- **Early withdrawal:** leaving inside the lock; allowed only where the
  terms say, and then on the terms' own condition.
- **Withholding tax:** tax deducted from the yield before it is paid or
  added; its own line on the transaction (transactions rule 8, W9).
- **Statement:** what a contract holds, has earned, has had withheld and
  has paid, for a period.

## 3 · Rules

1. **Off until the law and the notice are recorded** (TR-46). The service
   takes no order for an institution until three things are recorded:
   counsel's answer to LQ-38 that it may take such money, and on what
   terms; the institution's own approval to offer it; and, where the
   answer says so, the date the Central Bank was told (reg 22(4) asks
   thirty days' notice before a third party invests in or finances a
   lender). Each is a document in the vault, approved by two people.
2. **Terms are a version, approved by two people** (TR-42). Investment
   terms are drafted, approved and activated as product-versions §3 says
   for a loan's; a contract is made under the version active when the
   investor signs, and keeps it to the end. A new version applies to new
   contracts only.
3. **Each top-up is a contract of its own,** with its own lock, its own
   yield band (by its own amount, unless the terms say the investor's
   total decides) and its own dates (TR-43).
4. **An investor is vetted before the first contract** (TR-43): identity
   as identity's rules say, the sanctions lists as financial crime's do,
   and anything more the institution's policy asks. A credit bureau check
   on an investor waits on LQ-61; until it is answered, none is made.
5. **Bands cover the range, and every rate names its period** (TR-42).
   The yield bands of one version cover the amounts it offers from its
   minimum, with no gap and no overlap, and each yield says the period it
   is for; a version that breaks either is refused when it is saved, as
   product-versions §4's rules across terms refuse a loan's.
6. **Every movement is an approved transaction** (TR-44): money in, each
   yield paid, each reinvestment, each withdrawal. Money out is decided
   as approval-engine rules 12 and 15 say, by at least two people, so no
   one person moves an investor's money alone. Money in arrives by bank
   transfer, PesaLink or M-Pesa, never cash (Roan Capital's answer).
7. **Tax is withheld on its own line** (TR-45): the yield earned, the tax
   withheld and the amount paid or added, each recorded; what rate, by
   whom and when is LQ-56's answer, entered as a term.
8. **One currency per contract.** A contract is in shillings; money
   offered in another currency is converted at the day's rate when it
   arrives, and that rate is recorded on the contract (Roan Capital's
   answer). Taking or paying back another currency waits on LQ-56.
9. **The investor's data stays in Kenya,** in the institution's own
   instance, as every customer's does (architecture §9).

## 4 · States

A contract moves through these states; each change is an event.

| State | Entered when | Leaves to |
|---|---|---|
| `offered` | An order is made under an active version | `active`, on the money's arrival, approved; `cancelled` |
| `active` | The money is in and the contract signed | `noticed`, when notice is given after the lock; `matured`, at the lock's end with no rollover |
| `noticed` | The investor gives notice | `paying`, when the notice ends |
| `matured` | The lock ends | `active` again on a rollover the investor chose, as a new contract (rule 3); `paying` |
| `paying` | The withdrawal is approved | `closed`, when the money has left |
| `closed` | Nothing more is owed | — |
| `cancelled` | An offer lapses or is withdrawn before money arrives | — |

On an investor's death the contract is paid to the estate's
administrator, on the proof the institution's policy asks (Roan Capital's
answer).

## 5 · Interfaces

Commands, each answered with the contract's state:
`investment.order` (from the customer pages or the staff workspace),
`investment.notice`, `investment.choose_payout`, `investment.withdraw`.
Events, in the event bus's catalogue (event-bus-kafka §5), domain
`treasury`: `kapu.treasury.investment.offered`,
`kapu.treasury.investment.activated`,
`kapu.treasury.investment.yield_accrued`,
`kapu.treasury.investment.noticed`,
`kapu.treasury.investment.matured`,
`kapu.treasury.investment.closed`. Treasury reads the active contracts and
their dates as funding (TR-04).

## 6 · Security and audit

Staff act on an investor's contract only in a role the institution's
mandate grants; every order, decision and statement is logged with who
and when, through the event bus's signed chain (RO-24). An investor sees
only their own contracts. Investors' identity documents are in the vault,
never in this service's database.

## 7 · Data

| What | Class | Kept | Personal data |
|---|---|---|---|
| Investment terms, each version | Internal | For as long as any contract under it, then as product versions are | None |
| Investors and their contracts | Confidential | As the institution's records policy says, and at least as long as the tax law asks (LQ-56) | The investor's: name, contact, the account money is paid to |
| Movements and statements | Confidential | As the transactions they are | The investor's |
| Vetting results | Restricted | As financial crime's records are | The investor's |

## 8 · Quality and metrics

The yield is computed each day and agrees, to the shilling, with what
the statement shows; every yield date's payouts are approved by the
day before. Metrics: contracts and amounts by state; yields due in the
next week; notices ending in the next month (for treasury's forecast);
movements awaiting approval. An alert when a yield date passes with
any payout not approved.

## 9 · Threats

| Threat | For example | The answer |
|---|---|---|
| Spoofing | Someone instructs a withdrawal as the investor | Orders only from the investor's own signed-in pages, or from staff with the investor's written instruction recorded; money out approved by two people (rule 6) |
| Tampering | A contract's yield is changed after signing | The contract keeps its version (rule 2); a change is a new version, approved by two people |
| Repudiation | An investor disputes a reinvestment they chose | The choice is an event with who and when |
| Information disclosure | One investor sees another's balance | Each investor sees only their own contracts (§6) |
| Denial of service | Payouts miss a yield date | The alert in §8 |
| Elevation of privilege | One person moves an investor's money alone | Rule 6 |
| Linkability, identifiability | Investors' amounts joined with borrowers' records | Investors are a separate record; joined only where the institution's policy and the law allow |
| Non-compliance | Money taken before the law is settled | Rule 1 |

## 10 · Acceptance tests

| # | Given | When | Then | Id, source |
|---|---|---|---|---|
| A1 | An institution with no answer to LQ-38 recorded | An investment is ordered | Refused; the service is off | TR-46, rule 1 |
| A2 | Terms with bands from KES 1,000,000 and from KES 20,000,000, nothing between | The version is saved | Refused: the gap is named | TR-42, rule 5 |
| A3 | A yield of 3 with no period | The version is saved | Refused | TR-42, rule 5 |
| A4 | An active contract | Its version is superseded | The contract keeps its terms; a new order takes the new ones | TR-42, rule 2 |
| A5 | An investor with one contract | They add KES 500,000 | A second contract, with its own lock and dates | TR-43, rule 3 |
| A6 | A yield of KES 30,000 due, withholding tax at the rate the terms give | The yield date comes | The transaction shows the yield, the tax withheld and the net paid, each a line | TR-45, rule 7 |
| A7 | A withdrawal after notice | One person approves | Not paid until a second does, as approval-engine rule 15 asks | TR-44, rule 6 |
| A8 | A contract inside its lock, terms allowing no early withdrawal | The investor asks to leave | Refused, with the lock's end date shown | TR-44 |

## 11 · Open questions

**For the owner:** none yet beyond the legal ones below.

**Legal:** LQ-38, whether such money may be taken at all, and how; LQ-56,
the tax withheld and the currency; LQ-61, a credit bureau check on an
investor.

**For the customer:** Roan Capital's answers to clarify (FS-1230): the
period each yield is for; the amounts between KES 50 million and 100
million, which no band covers; the smallest investment, given both as
none and as KES 500,000; and whether payouts are approved by one person
or two (rule 6).

---
id: collect
name: Kapu Collect
kind: product
status: living
released: 2026.10.15
owner: Product lead, Kapu
classification: Internal
audience: [bank, sacco, psp, fintech]
depends_on: [identity, rails, recon-observability, mandates, messaging, financial-crime, access, core]
consumed_by: [mfi, sacco, escrow, insights, omni-channel]
review_ids: [FS-045, FS-050, FS-051, FS-052, FS-053, FS-054, FS-055, FS-056, FS-057, FS-058, FS-059, FS-060, FS-384, FS-388, FS-390, FS-392, FS-393, FS-407, FS-431, FS-552, FS-553, FS-554, FS-663, FS-793, FS-1243]
last_reviewed: 2026-11-25
---

# Kapu Collect

## 1 · In one paragraph

Kapu Collect lets a licensed institution take deposits from mobile money
into real accounts held at the institution in the end user's name. The
deposits are collected by third parties through Kapu's APIs, or paid by
the institution's own customers straight to its paybill or tills (CO-21,
FS-552); a partner is optional. The third party, where there is one, is a money collector, an SME or an
unlicensed deposit-taking or funds-holding operator (FS-045). It connects
through Kapu's APIs, and Kapu never holds the funds. For the institution,
Collect turns many small, scattered SME cash flows into deposits on its own
balance sheet. For the partner, it is the route into a regulated framework
without each partner holding its own licence first. Collect is designed to
run inside the institution's infrastructure, on-prem or on Liquid's Azure
Stack, and connects directly to the institution's core banking system. It
ran in production at Onit Bank, with W-Harambee as the partner, from
February 2025 to June 2026, on M-Pesa (FS-390); Airtel Money and T-Kash
are part of v1 (FS-407).

## 2 · Who it is for

**Segments:** tier-2 and tier-3 banks first (8 Jun meeting), and
CBK-regulated institutions generally. On the partner side: collection
firms, SMEs with high collection volumes, and unlicensed deposit-taking or
funds-holding operators such as prepaid-card schemes (FS-045). Credit-only
lenders are not the target; they manage their own CBK relationship.

**The problem, concretely:** a large pool of SME collections sits outside
formal banking. The institution cannot reach it one SME at a time, and the
collector cannot be licensed quickly. Collect is how the two meet. The
compliance one-pager describes the pool as "multi-billion shilling". No
source in this folder supports that figure, and it must not be repeated
until one does (FS-051).

**People who use it:**

| Role | What they need from it |
|---|---|
| Institution operations team | Create and manage partners; see every partner's activity; dashboards and logs for the service |
| Institution technical team | A documented API and sandbox; integration with the core banking system; on-call and escalation paths |
| Partner (collector, SME, operator) | APIs to open accounts for its customers, collect, disburse and query; callbacks when async work finishes |
| End user | Funds held in a real account at a licensed institution. Pays in through the partner's app, the institution's paybill or till (CO-21), a payment prompt from a field collector, or USSD; receipts by SMS or WhatsApp (CO-18) |

## 3 · What it does

**Collect ran in production at Onit Bank, with W-Harambee, from February
2025 to June 2026 (FS-390).** Rows that the Onit API technical
documentation (Feb 2025) and that deployment support are **Built**; the rest stay
Designed or Planned, and are not raised without evidence (FS-052). The
technical documentation (v1.0, Apr 2026) and the 8 Jun meeting remain the
sources for the rest.

| Id | Capability | Status | Evidence | Phase |
|---|---|---|---|---|
| CO-01 | Partner authentication (token issued per system identity) | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390). Technical documentation, Authentication API | 1 |
| CO-02 | Individual account opening, gated on an identity check (national ID, passport, alien ID) | Built | Onit API technical documentation (Feb 2025); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-390). The gate was the phone number checked against the name the operator holds, through Onit's own agreements with Safaricom and Airtel, plus document-number validation; no call to the national register, NPDM (formerly IPRS) (FS-392). A new bank needs its own operator agreements | 1 |
| CO-03 | Sub-account opening under an existing customer | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390). Technical documentation, Sub-Account Opening | 1 |
| CO-04 | Balance, account info, account list, statement for a period | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390). Technical documentation, Account Management | 1 |
| CO-05 | Deposit by mobile-money push prompt, posted to the core on confirmation | Built | Onit API technical documentation (Feb 2025, held outside git); M-Pesa push-prompt deposits ran in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390). Technical documentation, Deposits. The 8 Jun note of an outstanding Safaricom go-live is history, unexplained (FS-088) | 1 |
| CO-06 | Withdrawal to mobile, till or paybill | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390): withdrawal to mobile, till and paybill (B2C and B2B). Technical documentation, Withdrawals. Ordering defect — FS-054. Rails RL-03 (B2C) and RL-19 (B2B) | 1 |
| CO-07 | Account-to-account transfer, synchronous | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390). Technical documentation, Funds Transfer | 1 |
| CO-08 | Transaction query by bank reference or by the partner's own request id; duplicate request ids refused | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390). Technical documentation, Query Transaction; response code 5001 | 1 |
| CO-09 | Asynchronous callbacks to the partner | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390). Technical documentation, Components | 1 |
| CO-10 | Management portal (institution) and partner portal | Designed | Technical documentation, Components. No screen specification in this folder | 1 |
| CO-11 | Metrics, logs and dashboards for the institution's operations team | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390). Technical documentation, Operations & Support | 1 |
| CO-12 | End-of-day reconciliation against the core banking system | Planned | Named in MFI PRD §1 ("the EOD reconciliation layer"); no specification. Delivered by recon-observability | 1 |
| CO-13 | Real-time transaction monitoring and automated fraud detection | Planned | **Both sources describe this as operating continuously; neither specifies it.** 8 Jun: fraud detection "must be designed in from the start" — FS-053. Delivered by financial-crime FC-01 and FC-07 (FS-431) | 1 |
| CO-14 | Automated compliance reporting | Planned | Claimed in the one-pager; no specification — FS-053. Prepared by financial-crime FC-09 to FC-13; the institution files (FS-431) | later |
| CO-15 | Maker-checker on partner and institution actions | Planned | MFI PRD FR-6 names Collect as a future consumer of the mandate engine | 2 |
| CO-16 | PesaLink as a deposit and withdrawal channel | Planned | Listed as a channel in the API; trust accounts with the PesaLink sponsor bank not yet in place (8 Jun) | 3 |
| CO-18 | Notifications to the end customer when a deposit lands, through messaging | Planned | Owner, 2026-10-02 (FS-315) | 1 |
| CO-17 | Loans on the bank's core: request, repayment, loan statement, loan balance, credit-limit check | Built | Onit API technical documentation (Feb 2025, held outside git); in production at Onit Bank, Feb 2025 to Jun 2026 (FS-384, FS-390), §2.6 | — |
| CO-19 | The recipient's registered name confirmed with M-Pesa Hakikisha before every withdrawal to mobile | Planned | Owner, 2026-10-03 (FS-388); rails RL-21 | 1 |
| CO-21 | Deposits paid by the customer to the institution's own paybill, with the account number as the reference, or to its own tills (one per partner, agent or branch), matched on the payer's phone number; anything unmatched goes to a holding queue and is never guessed. Where M-Pesa lets us check a payment before accepting it, an unknown or closed account, or a deposit above the customer's tier limit (identity ID-19), is refused before the money leaves the customer's wallet. Never into a partner's own paybill or till, or a Pochi la Biashara: the money would rest outside the institution (FS-056). A payment that cannot be placed opens a ticket, and the payer is asked on the paying number, by reply or link, which account it is for; it is applied automatically only when the account named belongs to the paying phone, otherwise by a person; a reminder at 24 hours, the institution's follow-up team at 48, and at day 7 the money returned to the payer, never kept (rails RL-01). Each account has its own payment reference, issued by the platform with two check digits (ISO 7064 mod 97), used as the paybill account and as the bank transfer's reference alike; one that fails its check digits is refused at M-Pesa's validation where offered, and is an exception otherwise (FS-785, FS-793) | Planned | Owner, 2026-10-06 (FS-552, FS-554); outreach and return: owner, 2026-10-08 (FS-663). C2B validation and confirmation are Built in rails RL-03 (Onit Bank). Validation on tills, and any third-party API for Pochi, to confirm with Safaricom | 1 |
| CO-20 | A deposit whose confirmation never arrives is found with M-Pesa Pull Transactions and posted, not left unmatched | Planned | Owner, 2026-10-03 (FS-388); rails RL-20 | 1 |

## 4 · Where it sits

**Depends on:** identity (NPDM, formerly IPRS; the operators' name check,
ID-05), rails (M-Pesa, Airtel Money, T-Kash; PesaLink later),
recon-observability (CO-12), mandates (CO-15), messaging (CO-18),
financial-crime (fraud and monitoring for CO-13, reports for CO-14). Also access (login, roles and step-up); core (Kapu Core, where the institution has no core of its own).
**Used by:** mfi and sacco, for deposit and repayment flows into a
regulated account; escrow, for sub-accounts and deposits (ES-02, ES-03);
insights, for reporting. Also omni-channel.

**Who holds which record** (docs/architecture/README.md §2):

| Record | System of record | This module |
|---|---|---|
| Funds and balances | The institution's core banking system | **Posts via; never holds.** Balances are read from the core on request |
| Customer KYC | The institution's core banking system | Passes through on account opening; identity result from the operators' number-and-name check (CO-02, FS-392) |
| Partner registry, credentials, callback URLs | Collect | Holds |
| Transaction requests and their states | Collect | Holds, keyed on the partner's request id and the bank's reference |
| Matches and exceptions | Recon engine | Feeds |

**What this module never stores:** a balance of its own, or funds in any
account it controls. CO-04 balances come from the core. The only possible
breach of this line is the shortcode question in FS-056.

**Under each ledger mode:**

| | Integrated — institution has a core | Native — no core; Fineract is the ledger |
|---|---|---|
| Where funds are posted | The institution's core, through its API | Fineract, hosted for the institution |
| What differs in this module | Account opening and posting go through a core adapter written per core system. Balances are read live from the core | The same API to partners, posting to Fineract. The KYC record also lives in Fineract |
| What the customer must provide | Core API access, a sandbox, and its product codes | A licence to take deposits. **The institution is still the licensed party; Fineract is only its ledger** — FS-062 for DT-Saccos |
| Who it suits | Tier-2 and tier-3 banks, larger Saccos | Small DT-Saccos and licensed institutions without a digital core |

The technical documentation describes only the integrated mode.

## 5 · How it works

Partners call a single API service. Internal services communicate over
Kafka: the core-banking service, the mobile-money service and the
notification service. Every partner request is acknowledged at once, and
the outcome is delivered later by callback. If a callback fails, the
partner can recover the outcome by querying with its own request id.

**Deposit**, as the technical documentation's sequence diagram describes it:

```
  Partner      Kapu API       Ledger*      Mobile money    End user
     |            |              |              |              |
     | deposit    |              |              |              |
     |----------->| validate     |              |              |
     |            |------------->|              |              |
     | accepted   |              |              |              |
     |<-----------| push prompt  |              |              |
     |            |---------------------------->| PIN prompt   |
     |            |              |              |------------->|
     |            |              |              |     PIN      |
     |            |              | confirmation |<-------------|
     |            |<----------------------------|              |
     |            | post credit  |              |              |
     |            |------------->|              |              |
     |            |   posted     |              |              |
     | callback   |<-------------|              |              |
     |<-----------|              |              |              |

  * Ledger is the institution's core (integrated) or Fineract (native).
    The flow is the same; only the posting target differs.
```

**Channels** (FS-553): Collect stays an API product; the channels come
from omni-channel and call the same API, so nothing is built twice. The
partner's own app; the paybill or till directly, with no app (CO-21);
a payment prompt sent by a field collector to the customer's own phone
(omni-channel OC-18); a USSD menu for the partner on the institution's
USSD service (OC-03, with the member USSD in R4); SMS and WhatsApp for
receipts and links only, never balances (CO-18, architecture §7);
payment links by SMS later (gateway GW-07, phase 2).

**Withdrawal:** the sequence diagram debits the core first and then
disburses. The data-flow text says the two happen "simultaneously".
These describe different products — FS-054.

## 6 · Rails and integrations

| Rail / system | Direction | Feed | Status |
|---|---|---|---|
| M-Pesa (push prompt, C2B to paybill and till, B2C, B2B) | in / out | real-time callback | Built: ran in production at Onit Bank, Feb 2025 to Jun 2026 (FS-390). The 8 Jun note of an outstanding go-live is unexplained (FS-088) |
| Airtel Money | in / out | real-time callback | Designed; in v1 (FS-407). Probably built for Onit Bank but never launched; to confirm (FS-393, rails RL-04) |
| T-Kash | in / out | real-time callback | Designed (listed in the API; added to the suite 8 Jun); in v1 (FS-407, rails RL-05) |
| PesaLink | in / out | to establish | Planned — CO-16 |
| Institution core banking system | read / post | API | Built: Onit Bank's core, through stored procedures (FS-390) |
| NPDM (formerly IPRS) | read | API | Designed; integration not final (8 Jun). At Onit Bank the gate was the operators' number-and-name check, with no call to the national register, NPDM (formerly IPRS) (FS-392) |
| Rail statements for end-of-day matching | in | statement file / API pull | Planned — CO-12, FS-038 |

## 7 · Regulatory position

- **Custody:** funds rest in accounts at the licensed institution. Kapu
  holds none, **provided the mobile-money shortcodes and any trust account
  belong to the institution and not to Kapu or Dibon** (FS-056). If Kapu's
  own shortcode collects first and settles later, funds rest under our
  control, and that is regulated however briefly.
- **Licence relied on:** the partner institution's. The one-pager says
  Collect lets the institution "extend" its licence to cover collectors,
  and that collectors "operate under the bank's authority". Whether that
  wording is legally accurate, and what approval the institution needs from
  CBK to run it, is open — FS-057. Once Dibon holds a PSP licence (FS-031),
  that is a second route.
- **Regulators:** CBK (the institution; the NPS Act for the rails). SASRA
  where the institution is a DT-Sacco. ODPC for personal data.
- **Data:** customer KYC, phone numbers and statements are Confidential.
  Government ID numbers, partner credentials and tokens are Restricted.
  None of it may appear in samples or logs as real values — FS-058.
- **Open legal checks:** FS-056, FS-057.

## 8 · Controls

- **Attribution:** institution actions that create a partner, change a
  callback URL or move money are attributed at the moment of the act, not
  to the session. Designed as a requirement here; not in the technical
  documentation.
- **Mandates:** maker-checker through the mandate engine is Planned (CO-15).
  Until then, nothing in this module claims it.
- **Idempotency:** a repeated request id is refused (5001). This is the
  guard against a partner retry posting a deposit twice.
- **Exceptions:** a mobile-money confirmation that arrives without a core
  posting, or a posting without a confirmation, goes to the recon
  exception queue. It is never resolved by assumption. This depends on
  CO-12, which is Planned.

## 9 · Deployment

Designed for on-prem inside the institution's infrastructure, or on Liquid's
OpenStack cloud (FS-032). The 8 Jun meeting describes it as deployed in the
bank's own infrastructure under a licence fee. Pricing is excluded here by
design (FS-024).

The technical documentation commits to **99.99% API uptime**, which allows
about 52.6 minutes of downtime a year. That commitment depends on the
mobile-money rails and the institution's core, neither of which we
control — FS-059.

## 10 · What it does not do

**Collect or the Gateway** (FS-554): money that becomes a deposit in a
customer's account at a licensed institution goes through Collect, which
posts it to the core. Money that pays a merchant for goods or services
goes through the Gateway, into the merchant's own shortcode. Both use the
same M-Pesa connection (rails RL-03), so nothing is built twice.

- Hold funds, a wallet or a ledger of its own.
- Lend. Loan management sits in mfi and sacco (CO-17).
- Leave customers uninformed. Deposit notifications go through Dibon's
  messaging (CO-18, FS-315); the technical documentation's note that the
  institution's own notification service sends them is superseded, unless
  an institution prefers its own.
- License the partner. Partners still sit inside the institution's
  framework, under whatever approval FS-057 settles.
- Fraud detection, compliance reporting and maker-checker are not
  available yet: CO-13 to CO-15 are Planned. Fraud and reporting will come
  from financial-crime; maker-checker from the mandate engine.

## 11 · Open questions

FS-051, FS-053, FS-054, FS-056, FS-057, FS-058, FS-059, FS-060.

## 12 · Sources

- Onit API technical documentation, Feb 2025 — the specification of what
  ran at Onit Bank, Feb 2025 to Jun 2026 (FS-390). *Held outside git;
  derived, not reproduced.*
- Kapu Pay Technical Documentation, v1.0, 13 Apr 2026. Prepared for a
  partner bank; Confidential. *Derived, not reproduced.*
- Kapu Pay — Compliance By Design (one-pager, Canva), undated.
- KapuPay Discussion, meeting notes, 8 Jun 2026.
- Kapu Pay MFI PRD section, Draft v0.2, Jun 2026 (§1, §4, FR-6).
- REVIEW.md FS-045.

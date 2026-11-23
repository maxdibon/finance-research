---
id: start-here
name: Start here — a first week in this repository
kind: guide
status: living
released: 2026.10.16
owner: Chief Technology and Innovation Officer
classification: Internal
review_ids: [FS-492, FS-534, FS-537, FS-631, FS-637, FS-660, FS-714, FS-719, FS-744, FS-745, FS-753, FS-781, FS-855, FS-896, FS-973, FS-981, FS-1053, FS-1227, FS-1235]
last_reviewed: 2026-11-23
---

# Start here

This page is for someone joining the team. It gives a reading order by
role and the few rules that keep the documents true. The map of folders is
in [README.md](../README.md); the map of documents is in
[overview.md](overview.md), "How to read the rest". This page restates
neither.

## What we do, in one paragraph

Dibon builds and runs software for financial institutions in Kenya:
lenders, Saccos and banks, and the SMEs they serve. The products (Kapu
MFI, Kapu Sacco, Kapu Core, Collect, the Gateway, Escrow, SME Recon) sit
on shared services (identity, access, mandates, messaging, rails,
reconciliation, financial crime, insights, platform security). Each
institution runs in its own isolated instance (architecture §9). The
institution holds its licence and its records; we hold the platform. That
line is in [architecture.md](architecture/README.md) §2 and §3, and most
decisions follow from it.

## Your first day

1. Read [overview.md](overview.md), then
   [architecture.md](architecture/README.md) §2, §3 and §6.
2. Read [delivery-plan.md](delivery/delivery-plan.md): what we build now (R1,
   Roan Capital's pilot), the v1 rule, and the definition of done.
3. Read [customers.md](customers.md) and the delivery map in
   [customers/roan-capital.md](customers/roan-capital.md).
4. Clone, set the hook and run the checks (README, "Checks"); to read in
   a browser, README "Reading the documents". Ask the
   CTIO for `sources/confidential/protected-names.txt`; without it the
   names check fails, by design.

## Then, by role

| Role | Read next | Why |
|---|---|---|
| Builder (developer, Odoo engineer) | The modules R1 touches: [mfi](modules/mfi.md), [mandates](modules/mandates.md), [identity](modules/identity.md), [core](modules/core.md), [access](modules/access.md), [platform-security](modules/platform-security.md); then the build specs in [specs/](specs/README.md), the [journeys](journeys/README.md) and [testing.md](delivery/testing.md) | Each module's §3 is the list of capabilities, with status and phase; a spec says how one is built; a journey is what a person goes through, and each of its steps and failures is an acceptance item to test |
| DevSecOps | [platform-security](modules/platform-security.md) (recovery tiers, incident commitments), [business-continuity.md](governance/business-continuity.md), [operating-model.md](company/operating-model.md) | The commitments we make to customers are kept by the rota |
| Customer experience and project management | [onboarding.md](delivery/onboarding.md), [customers.md](customers.md), [approval-pack.md](governance/approval-pack.md) | What a customer needs to go live, and what it files with its regulator |
| Odoo implementation | [business-suite](modules/business-suite.md), [sme-recon](modules/sme-recon.md), [bank-channel.md](market/bank-channel.md) | SME Recon and the bank channel are R3 |
| Compliance and risk | [rules.md](governance/rules.md), [legal-questions.md](governance/legal-questions.md), [regulation.md](governance/regulation.md), [compliance.md](governance/compliance.md), [privacy.md](governance/privacy.md), [financial-crime](modules/financial-crime.md), [assurance.md](market/assurance.md) | The law register, our own licences, and what the institution cannot hand to us |
| Sales and partnerships | [marketing/portfolio.md](marketing/portfolio.md), [partners.md](market/partners.md), [competitors.md](market/competitors.md) | What we say outside, and to whom |

## The rules that matter most

- **Every change is a pull request,** approved by the roles that own
  what it touches ([ways of working](service-management/ways-of-working.md)).

- **Record before answering.** Every point raised gets a row in
  [REVIEW.md](../REVIEW.md) with an FS id. Decisions that cost something
  get an entry in [decisions.md](decisions.md).
- **Status is evidence.** A capability is Live, Built, Designed or
  Planned. Say "built" only when it is.
- **Facts live once.** Link to the document that holds a fact; never copy
  it.
- **Roles, not names, for people,** except our own team, named with
  their role for who is doing what (FS-882). Customers are named in
  internal documents only when released (README, rule 5).
- **Client material stays out of git.** It lives in `clients/` and
  `sources/confidential/`; we write about it, never copy it.
- **What leaves takes one path** ([design system §7](company/design-system.md),
  "What leaves Dibon"): words from their source in git, built from main,
  kept, and that kept file sent. A named portfolio or proposal:
  `--for "Organisation" --client <folder>` on its builder; anything
  else: `node tools/issue.js keep <file> --client <folder> …`. Then log
  the sending, with who sent it, in the
  [distribution log](governance/document-register.md) (FS-1235).
- **Counts are computed.** `node tools/check.js --counts`; never type a
  count you have not run.
- **The checks are the guard.** If a check fails, fix the document, not
  the check. A check is changed only with a register row.
- **Language is customer-safe**, inside as well as outside: describe what
  a customer is working towards, never judge its systems.
- **Nothing needs reading.** Anything a person must confirm or be told is
  also available by voice or as numbers (omni-channel, FS-637).
- **Delightful to use.** The right thing is the easy thing; we draw,
  test with real people, and measure (docs/company/experience.md, FS-660).

## Where each kind of fact lives

Each fact has one home; everywhere else links to it (FS-1053). When two
pages seem to say the same thing, the home wins and the other is fixed.

| The fact | Its home |
|---|---|
| What a product does, and what is built | Its module, §3 ([the modules](overview.md#the-modules)) |
| How a component is built or run | Its spec ([specs](specs/README.md)) |
| What a setting should be, everywhere | The component's baseline ([settings](settings/README.md)) |
| What runs where, and its continuity | The deployment ([deployments](deployments/README.md)) |
| What a person goes through | The journey ([journeys](journeys/README.md)) |
| A customer's requirements, answers and documents | Its customer page ([customers](customers.md)) |
| What we sent, to whom, by whom, and the copy that went | The [document register](governance/document-register.md)'s distribution log |
| A product's terms | Its product version ([products](products/README.md)) |
| Why we decided | [decisions.md](decisions.md), under the row's id |
| What is still open | [REVIEW.md](../REVIEW.md) |
| What a law requires | Its card ([law](law/README.md)) |
| What an id means | [ids.md](ids.md) |

## Words you will meet

| Word | Meaning here |
|---|---|
| Phase 1 / v1 | Everything with phase 1 in a module's §3; capped by the v1 rule |
| R1 to R5 | The releases that deliver phase 1, in the order customers need them |
| Kapu Core | The core banking engine, on Apache Fineract and PostgreSQL |
| Mandate | A chain of approvals, or a customer's authority to debit |
| The custody line | Who holds money and records: the institution, not us |

**Ids.** Every row anywhere has an id: a prefix, a hyphen and a number.
Ids are never reused; a retired capability id is listed in its module
(FS-534).

| Prefix | Where | What it numbers |
|---|---|---|
| FS | REVIEW.md | A point raised: a question, a request, a finding ("financial services") |
| AC | modules/access.md | Access: login, roles, step-up, recovery |
| BS | modules/business-suite.md | Business suite on Odoo and Zoho |
| CO | modules/collect.md | Kapu Collect |
| CR | modules/crb.md | Credit bureau connections |
| ES | modules/escrow.md | Kapu Escrow |
| DE | modules/decisioning.md | Decisioning: appraisal, scores, risk classes |
| FC | modules/financial-crime.md | Financial crime and compliance |
| GW | modules/gateway.md | Kapu Pay Gateway |
| ID | modules/identity.md | Identity verification, and the document vault |
| IN | modules/insights.md | Insights: metrics, dashboards, questions |
| KC | modules/core.md | Kapu Core |
| MD | modules/mandates.md | Mandates: approvals and debit mandates |
| MF | modules/mfi.md | Kapu MFI |
| MS | modules/messaging.md | Messaging |
| OC | modules/omni-channel.md | Omni-channel: app, web, USSD, WhatsApp, field app |
| RL | modules/rails.md | Rails: payment and bank integrations |
| RO | modules/recon-observability.md | Reconciliation and observability |
| SC | modules/sacco.md | Kapu Sacco |
| SE | modules/platform-security.md | Platform security |
| SR | modules/sme-recon.md | SME Recon |
| CU | customers.md | A customer |
| RC | customers/roan-capital.md | One of Roan Capital's requirements, mapped to capabilities |
| LR | regulation.md | A law or regulation in the law register |
| PR | privacy.md | A processing of personal data |
| DT | documents.md | A type of document an institution keeps, with its law and retention |
| LC | compliance.md | A licence, registration or certification we hold or need |
| LQ | legal-questions.md | A question for counsel, and what its answer changes |
| PT | partners.md | A partner candidate |
| SD | partners.md | A partner selection decision |
| C1 to C17 | partners.md | The criteria partners are judged against |
| CP | competitors.md | A competitor |
| OB-COM, OB-MF and others | onboarding.md | A go-live item: common to every customer (COM), or per product (its prefix) |
| DC-FS-PF | README.md | A document code: the two portfolio editions |
| R1 to R5 | delivery-plan.md | A release |
| JN | journeys/README.md | A user journey, step by step |
| HB | handbook/ | A procedure in the institution's handbook; its tens digit is its section (HB-10 to HB-12 are section 1, HB-70 to HB-78 section 7) |

## Statuses you will meet

Everything that changes has a status, and each kind of thing has its own
set (FS-855). This is the one place they are explained. The checks
enforce them, and the status check holds this table to what they
enforce: a status they allow that is not here, or one here they do not
allow, fails. A status changes in a pull request, by the role that
approves the document.

| What | Statuses, in order | Kinds, and examples |
|---|---|---|
| Documents kept current | **living** (kept true as things change; never finished) | Kinds: `register`, `index`, `overview`, `plan`, `delivery`, `product`, `shared-service`, `channel`, `checklist`, `guide`, `service`, `law`. E.g. docs/delivery/delivery-plan.md, docs/governance/document-register.md, this page |
| Documents that are agreed | **draft** (read it, but do not rely on it yet) · **agreed** (the approving role's go, its code owner in ways-of-working.md §2) · **superseded** (replaced by a later document it names; kept for the record) | Kinds: `architecture`, `policy`, `handbook`, `manual`, `partner-model`, `marketing`, `review` (a component reviewed at a date, superseded by the next review, FS-973). E.g. docs/governance/rules.md (agreed), docs/architecture/README.md (draft) |
| Outreach letters | **draft** · **shared** (sent to the party for its answer; it keeps its own version, as it travels alone) · **answered** (the answer recorded where it belongs) · **withdrawn** (not sent after all, or taken back) | E.g. docs/outreach/liquid-partner-request.md (draft), docs/outreach/api-requests.md (withdrawn) |
| Product versions | **proposed** (drafted by Dibon, for the institution to adopt or reject; FS-981) · **draft** (the institution's own, written or adopted by it; private) · **awaiting-approval** (the institution's own) · **awaiting-cbk** (the Central Bank of Kenya's, where the law asks; still private) · **active** (loans are written on it, and its terms are public: decisions, FS-803) · **retired** (no new loans; the loans made under it keep its terms) | E.g. docs/products/roan-capital-30-day-loan-v1.md (draft) |
| Specs | **draft** · **agreed** (the owner's go; from then on changed only through change enablement) · **building** (code is being written against it) · **built** (its acceptance tests pass) | E.g. docs/specs/lender-rules.md (draft) |
| Journeys | **draft** · **agreed** (the owner's go) · **validated** (walked through with real users, named in `validated_with`) · **tested** (its acceptance items pass) | E.g. docs/journeys/loan-to-disbursement.md |
| Capabilities | **Planned** (intended) · **Designed** (specified well enough to build) · **Built** (code exists and its tests pass; not yet in use) · **Live** (a customer uses it). Say "built" or "live" only when it is | E.g. MF-01, AC-05 |
| Register rows (REVIEW.md) | **OPEN** (rated Critical, High, Medium or Low) · **DECIDED** (decided, and the change made) · **ANSWERED** (a question answered; nothing to change) · **DECLINED** (not done, with the reason) | E.g. FS-202 (open, Critical), FS-852 (decided) |
| Documents held with a party (the document register) | Originals and records: **to keep** (registered, not yet in the party's folder) · **kept** (as received or sent: read-only, fingerprinted; rules, Dibon 11). Our working documents: **draft** · **shared** (with the party, for comment) · **agreed** (by both sides) · **superseded** (a later version is registered) · **withdrawn** · **internal** (ours alone, never shared) | E.g. DR-007 (kept), DR-018 (draft), DR-016 (internal) |
| Our numbered documents (the document register) | **draft** (being written; not shared outside) · **shared** (sent to a named party for comment, and logged; still changing) · **agreed** (accepted by both parties: a joint document, or an agreement once signed) · **issued** (released on the owner's word as a version; never edited again) · **superseded** (a newer version issued or agreed; kept as it went) · **withdrawn** (taken back, or abandoned before issue) | The design system's words (§7). E.g. DC-FS-PF-FUL-001 (issued), DC-FS-QN-PRD-005 (draft) |
| Partner candidates (partners.md) | **Candidate** (named, not contacted) · **Contacted** · **In discussion** · **Onboarding** (terms agreed; integration or paperwork under way) · **Live** · **Unconfirmed** (sources disagree on the stage) · **Parked** · **Declined** | E.g. PT-01, PT-03 (unconfirmed) |
| Partner decisions (partners.md) | **OPEN** · **DECIDED** (with the criteria it rests on) · **PARKED** | E.g. SD-01 |
| A document's release line | **unreleased** (new since the last release, or a template) · **YYYY.MM.DD** (the release its content last changed in, such as 2026.10.15; a release moves it, never a person: rules, Dibon 12) | Every document's front matter, e.g. `released: 2026.10.15` |

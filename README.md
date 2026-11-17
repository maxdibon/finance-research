# Dibon — financial services portfolio

**Release:** 2026.10.16 · minor · see [CHANGELOG.md](CHANGELOG.md)

The consolidated documents for Dibon's financial-services offerings. There
is one portfolio overview, built from modules, and buyer packs assembled
from the same modules (FS-001).

**Status:** the portfolio is issued in two editions built from the same
Markdown: the full portfolio (DC-FS-PF-FUL-001) and a short overview
(DC-FS-PF-OVR-002), each as a PDF and a web preview (FS-333, FS-352, FS-362). Designs still go to
Markdown or a preview before they reach the PDF (FS-009).

## Reading the documents

The documents are Markdown, readable on GitHub or in any editor. To read
them in a browser, every id a link, with a contents list and related
documents on each page, build the HTML reader (FS-631):

1. Install a current Node.js. The reader needs no packages.
2. Clone this repository.
3. In its folder, run `node tools/site.js --reader`.
4. Open `build/site/index.html`.

Run it again after each pull. `--reader` builds without the
protected-names list, which only the owner's clones hold; it says so on
every page, and refuses to build if any other check fails (FS-617). With
the list, `node tools/site.js` builds the same, and the pre-commit hook
rebuilds it on every commit.

## Where things live

```
README.md            this file
REVIEW.md            the intake register — every point raised, with an id
HANDOFF.md           paste into a new session: orientation, rules, traps
docs/                the work. The only place we edit
  start-here.md      a first week here: reading order by role, the rules
  architecture/      who holds what: the three authorities, the custody
                     line, ledger modes, feeds, hosting; with its views:
                     context, instance, deployment, runtime, interfaces,
                     quality, constraints, risks
  decisions.md       what each decision cost, and what was argued against
  customers.md       customers, their stage and what each depends on
  customers/         a delivery map per customer, requirement by requirement
  partners.md        partner candidates, conversations, selection decisions
  competitors.md     who we meet, and what we learn from each
  operating-model.md the people who keep the commitments; hiring order
  delivery-plan.md   phase 1 in releases, in the order customers need them
  privacy.md         what personal data we process, why, for how long
  documents.md       what an institution keeps, the law, how long, where
  document-register.md  every document we hold with a party, by DR id
  business-continuity.md  people, suppliers and processes when things fail
  overview.md        the portfolio story; links modules, restates nothing
  onboarding.md      what each customer and product needs to go live
  compliance.md      licences, registrations and certifications
  rules.md           what we hold ourselves, customers and partners to
  engineering-standard.md  how code is written, checked and changes the design
  legal-questions.md what we need counsel to answer, and what each changes
  regulation.md      the law register: what applies and what it drives
  approval-pack.md   what customers file with their regulator about us
  assurance.md       testing for institutions we do not supply; conflicts
  bank-channel.md    banks offering SME Recon and Odoo to their SMEs
  specs/             how each component is built or run; README.md is
                     the index, with how the specs connect
  service-management/  the ITIL 4 practices we adopt, and the tools;
                     incident management and ways of working inside it
  journeys/          user journeys, step by step, with the capabilities each
                     step relies on; gaps named; statuses computed
  handbook/          the template for each institution's own procedures,
                     each drawn from a journey (HB ids)
  design-system.md   how our printed documents look
  testing.md         acceptance items, tagged tests, the coverage matrix
  modules/           one file per product, shared service or channel
    _template.md     copy this; keep every heading
  marketing/
    portfolio.md     every word of the portfolio PDF; the build reads it
    bank-channel-proposal.md
                     every word of the two-page bank channel proposal
  business/          market sizing (a workbook)
  outreach/          drafts to banks, operators, partners and regulators
  packs/             one manifest per buyer type (to do)
  commercials/       parked (FS-024); the one home for prices later
design/              layout, diagrams and illustrative screens; no copy
  portfolio-pdf/     build.js, page layout, document.json, claims.json
  portfolio-preview/ the per-product diagrams both editions draw
  bank-channel-proposal/
                     build.js for the two-page proposal
  system/            the design system: dibon.css, template.html,
                     build.js (HTML to PDF) and docx.js (Word)
  brand/             the Dibon logo, the script that extracts it, and the
                     "Dibon Consulting" mark in vector (amber, plum,
                     white): candidates not yet in use
build/               generated: master.md, the portfolio PDF and web
                     previews, the bank channel proposal, the NPS Bill
                     comments — git-ignored
sources/             inputs as received — never edited
  dibon/             recon proposal and the RFP notes behind it (Apr
                     2025), Kapu compliance one-pager
  kapu/              MFI PRD, 8 Jun 2026 meeting notes (anonymised)
  market/            vendors' published papers — git-ignored
  gatekeepr/         snapshots of GateKeepr briefs, its handoff and
                     obligations register — git-ignored
  confidential/      client-specific documents — git-ignored
  regulation/ke/     Kenyan legislation, by "as at" date; reports/ and
                     superseded/ beside it — git-ignored
clients/             customer and prospect material, one folder each, moving
                     to Dibon's Odoo Documents (rules, Dibon 10; FS-805);
                     and the KCB and NBK project list — git-ignored
tools/               check.js, assemble.js, site.js, and their break tests;
                     products/: product questionnaires built and read back;
                     originals.js: third parties' documents kept as received;
                     cut.js: releases (CHANGELOG.md); dibon.js: the team's words
dibon, dibon.cmd     the team's words: dibon help (docs/service-management/ways-of-working.md §7)
code/lender-rules/   the vocabulary's schema and rules across terms: the first
                     files of lender rules' code repository, moving there
.githooks/           pre-commit: runs the checks
```

## The tools

FS-1053. Each tool, and what it is for: `tools/check.js` and its tests; `tools/site.js`, the reader;
  `tools/assemble.js`, the Master; `tools/products/`, product
  questionnaires built and read back (the builder needs the docx package
  via DOCX_MODULE); `tools/originals.js`, originals kept and verified;
  `tools/cut.js`, releases; `tools/release.js`, which release a reader
  is reading; `tools/dibon.js` (with `dibon` and `dibon.cmd` at the
  root), the team's words; `tools/register.js`, the review register across
  REVIEW.md and review/, and `tidy`, which files each row by its status
  (FS-866); `tools/citations.js`, each document's "Regulations cited"
  from the instrument cards in docs/law/, and `--external` for a Word or
  PDF document (FS-868), `--data` for a Word document's text;
  `tools/regulations-page.py`, which gives a Word document its page of
  regulations cited, tracked when the document is (FS-874); `tools/paths.js`, what a path written as plain
  text means, for the reader and the links check (FS-856);
  `tools/docregister.js`, the one reader of the document register, by its
  header, and the maker of each customer's table of documents (FS-857);
  `tools/board.js`, the Board, from the register and the branches, and
  what GitHub last said is in review (FS-891).

## Checks

```bash
git config core.hooksPath .githooks   # once per clone
node tools/check.js --counts          # every check, plus computed counts
node --test tools/check.test.js       # breaks each check on purpose
node tools/assemble.js                # builds build/master.md; refuses if a check fails
node tools/site.js                    # builds build/site/: linked HTML; open index.html
node tools/site.js --reader           # the same, on a clone without the protected-names list
node design/portfolio-pdf/build.js    # both editions: PDFs and web previews
node design/portfolio-pdf/build.js --edition short   # one edition
node design/portfolio-pdf/build.js --html-only   # pages only, no PDF
node design/portfolio-pdf/measure.js    # after a copy change: every page fits
node design/bank-channel-proposal/build.js --for "Bank"   # the two-page proposal
node design/system/build.js page.html   # any document on the design system (docs/company/design-system.md)
```

The names check reads `sources/confidential/protected-names.txt`, which is
not tracked. **Without that file the check fails rather than passing** — a
fresh clone needs the list before it can commit.

## How to work here

1. **Record before answering.** Every point raised gets a REVIEW.md id
   before it is discussed. Nothing is filtered when it is recorded.
2. **Facts live once.** A module links to another module or to
   `docs/architecture/` rather than restating it. Packs list modules; they do
   not copy them.
3. **Tense follows status.** Every capability is Live, Built, Designed or
   Planned, with evidence. Present tense only for Live or Built. The
   portfolio copy is the exception (FS-263); its claims are listed in
   `design/portfolio-pdf/claims.json`.
4. **No figure without a source.** Pricing appears nowhere in the modules.
5. **Roles, never names, for people,** except our own team, named with
   their role for who is doing what (the review register's With, FS-882).
   Customers the owner has released
   are named in internal documents (Onit Bank, Roan Capital, KCB, National
   Bank of Kenya; FS-414, FS-420). Onit Bank is also named in the
   portfolio (FS-391). Roan Capital stays out of the portfolio, its design
   and outreach until it agrees (FS-401), and the names check enforces
   that; KCB and NBK stay out of them until their contracts are confirmed
   to allow it (FS-420). Nothing from `clients/` or
   `sources/confidential/` is reproduced in `docs/`. Material from those
   folders is written about, never copied.
6. **ASCII diagrams**, at most 100 characters wide (FS-064, FS-579). In a
   box: the name in capitals, as docs/specs/README.md names it; what it
   does, in lower case; what it runs on, in `[snake_case]` (FS-632).
   No Mermaid: the owner prefers ASCII (FS-628).
7. **Two ledger models, always:** the customer has a core banking system,
   or it does not (FS-065).
8. **Commit as you go**, with the reasoning in the message. Pushing is the
   owner's call.
9. **Stories come from journeys** (FS-669). In the code repository's
   issue tracker, each story reads "As a *role*, I want *something*, so
   that *benefit*", and cites its journey step (`JN-04 7`), its
   capability (`MF-11`) and the acceptance items that prove it done
   (docs/delivery/testing.md §1).

## What git does not see, and why

`clients/`, `sources/confidential/` and `sources/gatekeepr/` are
git-ignored. They hold customers' and prospects' real material, documents
prepared for specific banks, and snapshots of another project's briefs
that name a real estate. Their authoritative copies are not here.
`sources/regulation/` holds the law texts from Kenya Law, in git since
FS-901 (public, and the exact versions the cards were read from); only
its `ke/reports/` is git-ignored, for size.

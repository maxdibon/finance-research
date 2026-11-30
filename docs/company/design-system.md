---
id: design-system
name: Design system — how Dibon's documents look, so they are one house without being one template
kind: guide
status: living
released: 2026.10.15
owner: Commercial lead
classification: Internal
review_ids: [FS-728, FS-781, FS-816, FS-817, FS-1024, FS-1025, FS-1026, FS-1039, FS-1087, FS-1091, FS-1097, FS-1100, FS-1226, FS-1227, FS-1224, FS-1229, FS-1234, FS-1256]
last_reviewed: 2026-11-30
---

# Design system

**What this is:** the look every printed document shares (portfolios,
proposals, letters, checklists, agreements, handbooks), so a reader
knows it is ours at a glance, while each document keeps the layout its
job needs (FS-728, FS-781). Consistent, not identical; and a little
whimsy, in its place.

**The parts:**

| Part | What it is | Where |
|---|---|---|
| The stylesheet | Tokens and every component, for HTML printed to PDF | [design/system/dibon.css](../../design/system/dibon.css) |
| The template | One page using every component: copy it to start | [design/system/template.html](../../design/system/template.html) |
| The printer | Inlines the stylesheet and logo, writes the footer band, prints A4 | [design/system/build.js](../../design/system/build.js) |
| Word | The same bands, headings, lists and tables for docx-js | [design/system/docx.js](../../design/system/docx.js) |
| The logo | White for dark bands; vector candidates in white, amber and plum | design/brand/ |

```bash
node design/system/build.js                      # the template, as a check
node design/system/build.js my-letter.html       # any page that links dibon.css
```

The portfolio ([design/portfolio-pdf/](../../design/portfolio-pdf/build.js))
and the bank-channel proposal keep their own builders, with the same
tokens; a new document starts from the template.

## 1 · Principles

1. **One house, many rooms.** Every document has the header band on its
   first page and the footer band on every page. Inside, choose the
   components the job needs.
2. **Plain words first.** Short sentences, the reader's words, one idea in
   bold where it carries the paragraph (docs/company/experience.md).
3. **Customer-safe, inside as well as out.** Say what a customer is working
   towards; never judge their systems.
4. **Roles, never names,** in anything we keep; a name appears only on a
   named copy, recorded in the distribution log on the CRM opportunity.
5. **No register ids in anything that leaves the building.** The public
   check fails on one in the portfolio's copy.
6. **Look at it.** Render every page and look before sending; measuring is
   not looking.
7. **One figure, one source.** A figure the reader also sees elsewhere, on
   a dashboard, a statement or their own records, is shown as they see it
   and under their label; any other view of it goes in a note beside it,
   never in its place (FS-1225, FS-1226).

## 2 · Tokens

| Token | Value | Use |
|---|---|---|
| Aubergine | `#280430` | Bands, titles, strong text |
| Plum | `#460d4d` | Headings, markers, line drawings |
| Amber | `#fbb236` | The accent: rules, corners, page numbers, dots. Never body text |
| Amber text | `#8a5a00` | Amber words on white, where contrast matters |
| Cream | `#fff2eb` | Notes, text on aubergine |
| Paper | `#fffaf6` | Cards and full-page backgrounds |
| Ink | `#23122a` | Body text |
| Muted | `#5e4c66` | Leads, asides, captions |
| Line | `#ead9dc` | Table rules, borders |
| Money | `#0e7f5a` on `#e2f3ec` | Money in diagrams and tags, nothing else |

**Text on its ground** (FS-1229): every pair of text and ground the
documents use, with its contrast; 4.5:1 at least for body text, 3:1 for
large text and labels. The check recomputes each ratio from the tokens,
and refuses light amber as text in the stylesheets unless the line says
it sits on a dark ground (`/* dark ground */`).

| Text | Ground | Contrast | Use |
|---|---|---|---|
| Ink | Paper | 17.0:1 | Body text |
| Muted | Paper | 7.5:1 | Leads, asides, captions |
| Aubergine | Paper | 17.6:1 | Titles |
| Plum | Paper | 14.2:1 | Headings |
| Amber text | Paper | 5.7:1 | Amber words on a light ground |
| Cream | Aubergine | 16.7:1 | Text in the bands |
| Amber | Aubergine | 10.0:1 | Kickers and accents in the bands |
| Amber | Plum | 8.1:1 | Accents on plum |
| Amber | Paper | 1.8:1 | Never: light amber is not text on a light ground |

**Type:** Montserrat for display (titles, headings, kickers, labels, in
capitals with tracking for the small ones); Source Sans 3 for body text at
10 point. Word documents and decks use Calibri unless the brand fonts are
installed: every machine that builds documents installs Montserrat and
Source Sans 3 (both under the SIL Open Font Licence, from Google Fonts;
FS-1229).

**Page:** A4; side margins 18 mm; the footer band 12 mm high, with the
page number in its amber corner.

## 3 · Components

| Component | Class | When |
|---|---|---|
| Header band | `.head` (`.compact` for letters) | The top of the first page: logo, kicker, title, meta line |
| Footer band | from `<meta name="dibon-footer">` | Every page: "Dibon Consulting · what it is · when" |
| Kicker | `.kicker` | What kind of document this is, above the title |
| Lead | `.lead` | One or two sentences on why the reader has this |
| Section heading | `h2` | Numbered ("1 · Scope"), with the amber rule beneath |
| Double rule | `.rule` | Opening a section that deserves a pause |
| Questions | `ol.q` with `.qid` | Questions a reader answers by id (A1, A2) |
| Note | `.note` | The one thing the reader must not miss |
| Table | `table`, `td.num` | Columns of facts; numbers right-aligned |
| Cards | `.cards` > `.card` | Two or three things side by side |
| Figure | `.stat` | A number worth reading at a glance |
| Tag | `.tag`, `.amber`, `.money` | A status, a phase, a tier |
| Signature | `.sign` | Letters and agreements |
| Corner line-art | `svg.corner` | A drawn curve in a page's or band's corner |
| Aside | `.wink` | A kind line in the margin of the argument |
| Illustration | `svg.illo` | Line drawings: plum lines, amber dashes, green money |
| Icons | design/system/icons.js | The one library of Dibon's line icons, read by the portfolio, the decks and the templates (FS-1229) |
| Colophon | `.colophon` | The sign-off at the very end |

## 4 · Documents, and what each starts from

| Document | Starts from | Notes |
|---|---|---|
| Portfolio and its editions | design/portfolio-pdf/ | Its own pages and builder; copy only in docs/marketing/portfolio.md |
| A scope of work | design/system/scope-template.js, through docx.js | Word, since the customer edits it with us; tracked changes on before it goes; fees by reference to the proposal, never in it |
| Figures and where they come from | design/system/tie-out.html | One page; each figure as the reader's screen shows it, any other view a note beside it (principle 7) |
| A meeting record | `dibon meeting <customer> <date>` | Internal: written from the raw notes, which stay in the meeting's folder and are never sent; a summary for the customer, if one goes, is a document of its own |
| A deck for a meeting | design/system/deck-template.ps1, on design/system/deck.ps1 | PowerPoint on the machine; the portfolio's pages borrowed in their own words; its number, version and "draft" in the footer (§7) |
| A proposal, a one-pager | The template | Cover in the header band; cards and figures inside |
| A request or checklist to a bank or partner | The template, as the bank letters do | Numbered questions (`ol.q`); a spreadsheet beside it if they will answer in one |
| A letter | The template, `.head.compact`; or Word through docx.js when the reader will edit it | Signature by role |
| An agreement, an NDA | Word through docx.js | No whimsy at all |
| A questionnaire an institution answers | Word through docx.js, with a form field per question (tools/products/questionnaires.js) | Answers read back by script, never retyped; no "reply by email" |
| An institution's handbook | Markdown in docs/handbook/, published to its Odoo or the reader | The reader's own look |

## 5 · A little whimsy

We like a little whimsy: it makes a document feel made by people who
enjoy the work. It lives in the margins, never in the substance.

**Where it may go:**

- A **corner line-art** curve or a dot in a band or a page's corner.
- A **spot illustration**, line-drawn, where a picture explains faster
  than a paragraph.
- An **aside** (`.wink`): a short, kind line beside the argument, such as
  "We read the regulations so your team does not have to."
- The **kicker** and the **colophon**: "Made in Nairobi".

**Where it never goes:** figures, prices, dates and terms; anything a
regulator, an auditor or a court will read; agreements; incident notices
and anything about a customer's problem; anything at someone's expense.

**How much:** one touch per page at most, and none on a page that is
mostly numbers. If it needs explaining, it is not whimsy; cut it.

## 6 · One look per kind, in whoever's brand

FS-1025. **The aim:** two documents of the same kind, made by two people
at the same organisation, look the same: an agreement is an agreement,
whoever made it. Every document need not look alike, and not every
document is in our brand.

**One look per kind, by construction:** each kind of document is made
one way only: from its template and builder (§4), or generated by the
platform from its own template (agreements, key facts, statements,
receipts, the onboarding pack). No one starts a document of a kind that
has a template from a blank page, and the platform's documents cannot be
typed freely at all.

**Whose look a document takes:**

| When | Whose look | For example |
|---|---|---|
| **Dibon speaks in its own name** | **Dibon's** (§1 to §5) | The portfolio, proposals and decks, our letters, our agreements and NDAs with customers and partners, our reports to a customer, our invoices |
| **The institution speaks to its own customers or partners**, through what we built | **The institution's** (its theme, below) | Its agreements and key facts, statements and receipts, the onboarding pack it adopted, its website, its apps, its messages |
| **We prepare a document for an institution to use as its own** | **The institution's** | Its handbook, its credit policy, its product documents once adopted |
| **We prepare a document for an institution, as Dibon** | **Dibon's, "prepared for" the institution** | A Product Understanding Document, a delivery report, a review |
| **The form is set by someone else** | **Theirs, untouched** | Statutory forms (a registry's or the tax authority's), a regulator's returns, a party's own document (kept as received, rules, Dibon 11), an NDA in the other party's format |
| **No brand fits, or the institution has none yet** | **Plain:** the components and type, in neutral colours | A first draft for an institution still choosing its look |

**An institution's theme:** the same components and structure (§3), with
its own tokens: its logo, its colours mapped onto ours (its main colour
for aubergine and plum, its accent for amber), its fonts where it has
them. Money keeps its green, and contrast its rules, whatever the theme.
**In code** (FS-1087): `design/system/institution-docx.js` gives an
institution's Word documents the same components as ours with its
tokens, from its theme file in `design/system/themes/`; `plain.json` is
the plain look, the default until an institution gives us its own.
Kept with the institution's configuration, used by every builder, its
website and its apps; never whimsy in its documents.

## 7 · Numbers, versions, and who received what

FS-1026, FS-1100. **Every document Dibon produces for someone outside has a
number,** as the portfolio's do: `DC-FS-` (Dibon Consulting, Financial
Services), a kind, a type and a serial, so the number says what the
document is (DC-FS-TM-ICT-003, the ICT policy template). The kinds:

| Kind | Code | Example |
|---|---|---|
| Portfolio and its editions | PF | DC-FS-PF-FUL-001, the full portfolio |
| Proposal, one-pager | PR | |
| Deck, presentation | DK | |
| Letter, request, checklist to a bank or partner | LT | |
| Agreement, NDA | AG | |
| Questionnaire | QN | |
| Report, review, Product Understanding Document | RP | |
| Template or pack we give an institution | TM | DC-FS-TM-ONB-001, the onboarding pack; TM-003 to TM-008, the CBK licence pack's policies, statements, channels and index (templates/cbk-licence-pack) |

**The types,** one list for our documents and for every institution's
(FS-1100); a new kind of document takes a new code here first:

| Type | The document |
|---|---|
| ICT | ICT policy |
| DPR | Data protection policy |
| CRD | Credit, code of ethics and market conduct policy |
| CPC | Statements on the Consumer Protection Act and the Competition Act |
| CHN | Delivery channels and platforms |
| CBK | A submission to the Central Bank of Kenya, its index |
| ONB | Onboarding pack |
| FBK | Fallback for a platform outage |
| PRD | A product's questionnaire |
| ROL | Roles, approvals and going live |
| FUL | The portfolio, full edition |
| OVR | The portfolio's short overview |
| BCH | The bank channel proposal |
| MTG | A deck for a meeting |
| BNK | Requests to banks |
| INV | An investment product's terms, the questionnaire on them |
| SOW | A scope of work |
| TIE | Figures and where they come from |
| SHT | A product sheet: one product on one page, from the portfolio's own page |
| HST | A hosting brief for a partner that would host our platform |

- **The number is the document,** across its versions; a serial is never
  reused. Numbers given before 5 November 2026 had no type; each keeps its
  serial, so DC-FS-QN-001 is now DC-FS-QN-PRD-001. **The version** follows it (`DC-FS-PF-FUL-001 v1.2`): major for a
  new issue, minor for a change, a third place for a correction (FS-909).
- **On the document:** the number and version in the footer band, beside
  what it is and when. A draft says "draft" there too, as its file name
  does, so a printed page cannot pass for the issued one.
- **File names:** `Dibon-<title>-v<version>-<date>`, and `-for-<recipient>`
  for a copy made for one organisation; the number inside the file, not in
  its name. Until it is issued the name carries `-draft` before the date
  (`Dibon-<title>-v1.3-draft-<date>`); an issued file carries no status
  word. The date is the day of issue, or for a draft the day it was made,
  year first, so files sort.
- **A draft carries the version it will be issued as,** and the word
  "draft"; drafts of one version are told apart by their dates. No new
  document starts at v0.x. One already running on v0.x keeps it until it
  is next issued, which takes 1.0 (FS-1226).
  - **When the size of the change is not known yet,** a draft starts at
    the smallest step that fits (v1.3.1 for a correction, v1.4 for a
    change) and is renamed before issue if the work grows, from
    `v1.3.1-draft` to `v1.4-draft`: nothing has gone out under the old
    name.
  - **Two drafts made on one day:** the later replaces the earlier under
    the same name. A draft is a working file; only the latest matters.
  - **A draft sent to someone for comment** is "shared" and keeps its
    dated draft name; the distribution log enters each round, so the
    rounds are told apart by their dates.
- **One set of words for where a document stands,** the same on the
  page, in the file's name and in the document register (FS-1227):

  | Status | What it means |
  |---|---|
  | draft | Being written; not shared outside |
  | internal | Finished, but never leaves us: a team review, our own notes |
  | shared | A draft sent to a named party for comment, and logged; still changing |
  | agreed | Accepted by whoever must accept it: the owner, for our own pages and specs; both parties, for a joint document such as a scope. An agreement is agreed when it is signed, and the signed copy is kept as a record |
  | issued | One of our numbered documents released as a version; never edited again |
  | superseded | A newer version is issued or agreed; the old one is kept as it went |
  | withdrawn | Taken back after it was shared or issued, or abandoned before |

  A document we only keep, a party's original or a copy we sent, is
  "kept" or "to keep", which says where it sits, not how far it has got.
  "Final" and "signed" are not statuses. Registers and guides that are
  never finished stay "living"; specs and journeys keep the steps they
  have after "agreed" (building, built; validated, tested), outreach
  letters keep "answered", and a product version keeps its own, which
  follow the product at the institution, not the document.
- **Once issued, a file is not edited.** Any change, however small, is a
  new version with a file of its own (the third place for a correction).
  The copy that was shown or sent is the copy of record, kept as it went.
- **What leaves is a PDF,** under the same name. An editable file carries
  speaker's notes, hidden slides and tracked changes, and can be changed
  by whoever holds it; it stays with us. Where the reader must write in it
  (a questionnaire, a letter they will mark up, §4), the Word file goes,
  and the distribution log says so.
- **The shelf.** Every issued file, and every copy that leaves, is kept
  in Odoo Documents, in Kenya: one workspace, "Issued documents", a folder
  for each document number, each file under its name above. It is where a
  colleague finds what to send. Not in git, since a copy can carry a
  customer's figures; not GitHub's releases, which sit outside Kenya and
  which customers cannot reach. Until the workspace is set up, issued
  files sit in build/ on the owner's machine, where no colleague can find
  them (FS-1227).
- **A fingerprint for every copy that leaves.** The copy that went is
  kept as a Record in the document register, with the first twelve
  characters of its SHA-256 (`require('./tools/originals').sha256(file)`),
  and the distribution log names that row in its Record column. Anyone
  holding the file can match it; a file on the shelf whose fingerprint
  differs is not what went (FS-1227).
- **Who received what** is logged in the document register's
  distribution log (document-register, "Our documents"): the number and
  version, the organisation, the recipient's role, the date, who of ours
  sent it, by name and role, how it went (shown, sent or both, and in
  what form), and whether it was a named copy. A customer's people are
  named only on the CRM opportunity, never in git (§1, principle 4); our
  own are named, so anyone knows whom to ask about a sending (FS-1231).
- **An institution's own documents** carry its own numbering, not ours:
  its own scheme where it has one, otherwise its document code (three to
  eight letters, unique across our customers, on its customer page), a
  kind, a type from the list above and a serial, such as ROAN-POL-ICT-001
  for its ICT policy (OB-COM-28, FS-1091, FS-1100).

### What leaves Dibon: one path

Everything a third party receives from us takes the same path, whoever
it is for: regulators, customers and prospects, partners, and the
public (FS-1234). A portfolio's first drafts once left out a product
added the week before, and only a reader noticed; each step below is
there so that a check notices instead.

1. **Its words come from one source in git.** Markdown, which the
   builder lays out; never words typed into the PowerPoint, the Word file
   or the page. A confidential customer document keeps its source in the
   customer's working folder, outside git, under the same rules.
2. **Its facts are checked against the registers that own them** before
   a draft is built: the products against docs/modules, "Coming soon"
   against the module, integrations against claims.json, figures against
   their one source (principle 7), and a customer named only with its
   consent, recorded in docs/customers.md. In all the copy that leaves
   (docs/marketing/, docs/outreach/), the "facts" check holds three of
   these: a "Kapu" name is a product we carry; a product coming soon is
   called so wherever it is named; an integration shown on the owner's
   v1 decision is never called live (FS-1235).
3. **A draft is reviewed,** by the second reader (§8), and a change after
   the review is reviewed again. The review is a row in the document
   register's "Reviews" table, with the fingerprint of the sources it
   read, written by
   `node tools/issue.js reviewed <number> --version <v> --by "<name, role>"`.
   A copy whose sources have changed since is refused until it is
   reviewed again (FS-1235).
4. **A copy that leaves is built from main:** a clean tree whose commit
   is on origin/main, never a branch or an old checkout, so no one sends
   what has not been merged. The commit goes into the file's properties.
5. **It is built once and kept:** read-only in the party's folder in
   clients/, with its fingerprint, as a Record row, and on the shelf.
   That kept file is what is sent; a copy is never built again to send.
6. **Its sending is logged** in the distribution log, with who of ours
   sent it. A new version is checked against the log: whoever holds the
   old one is considered for the update.
   `node tools/issue.js holders <number>` lists them, and every copy kept
   names them (FS-1235).

**By audience,** what is added to the path:

| Audience | Second reader | Goes as | Also |
|---|---|---|---|
| Regulators (CBK, ODPC, RBA), through an institution | Legal, and the institution's own sign-off | Word, since the institution edits and submits it | Its numbering, not ours; every legal question it touches answered, or named in it as open |
| Customers and prospects: portfolios, decks, proposals, scopes | The commercial lead | PDF; Word for a scope of work | A named copy; figures tied out; "Coming soon" only where the module says so |
| Partners, such as banks as rails or channels | The commercial lead, and the technical lead for a specification | PDF | A signed agreement before anything confidential; integrations as claims.json has them |
| The public: downloads from our website, marketing | The commercial lead and the owner | PDF, not named | No customer named without consent, none of a customer's figures; the website carries the current issued version only, a superseded one taken down |

**Where each kind stands** on the path (FS-1234). Every builder stamps
the commit it was built from: in a PDF's Title, or in a Word or
PowerPoint file's Keywords, which its PDF carries over. Through
tools/issue.js, each one refuses a copy that leaves unless it is built
from main and reviewed as it stands, and keeps it.

| What | Words from | Built by | Steps built |
|---|---|---|---|
| Portfolio and overview | docs/marketing/portfolio.md | design/portfolio-pdf/build.js | All: products against the modules, a review of its sources, a named copy built from main, kept, rows printed |
| Product sheets, for downloads and to send | docs/marketing/portfolio.md: each product's own page, no other words | design/portfolio-pdf/build.js `--edition sheet`, one PDF per product, or `--product "<name>"` | As the portfolio, whose page it is; a draft (DC-FS-PF-SHT-003 v0.1) until reviewed and issued (FS-1235) |
| Bank channel proposal | docs/marketing/bank-channel-proposal.md; its version and date from this register's numbered documents | design/bank-channel-proposal/build.js | All: the facts check, a review of its sources, a copy for a bank built from main, kept, rows printed |
| Briefs and notes for a partner or a customer | Their Markdown in docs/outreach/ (or the customer's folder), what is printed between two markers | design/system/brief.js | All: no internal reference, version and date from this register, a review of its copy, a copy built from main, kept, rows printed (FS-1237) |
| Letters to banks for their APIs | docs/outreach/ | design/outreach-pdf/build.js | Stamped; a letter sent through `issue.js keep` |
| Word documents: policies, questionnaires, a scope of work | Templates and drafts in git; a customer's values in its folder, outside git | tools/policies/build.js, tools/products/questionnaires.js, design/system/scope-template.js | Stamped; a copy sent through `issue.js keep` |
| Decks | Each deck's Markdown copy: docs/marketing/deck-template.md for the example; a real deck's in the customer's folder, outside git, as clients/flex-money/working/deck/ and clients/sbm-bank/working/deck/ hold theirs (FS-1235) | A deck script on design/system/deck.ps1; deck-template.ps1 the example | The words in the copy, the script only layout; stamped; `-Pdf` saves the PDF; sent through `issue.js keep` |

A named copy of the portfolio, or of the bank channel proposal:

```
node design/portfolio-pdf/build.js --edition full --for "Organisation" --client <folder>
node design/bank-channel-proposal/build.js --for "Bank" --client <folder>
```

Any other file that leaves, once built and looked at:

```
node tools/issue.js keep <file> --client <folder> --party "Organisation" \
  --number <DC-FS-...> --version <v> --type <type>
```

Each refuses to build or keep from changed files, from a commit not on
origin/main (`git fetch` first), or without a review of that version
whose sources are unchanged; keeps the file read-only in
`clients/<folder>/issued/` (or `partners/<folder>/issued/`); prints the Record row and the
distribution-log row to add; and names whoever holds an older version.

## 8 · Before it goes out

- [ ] Printed and every page looked at, not only measured.
- [ ] The header band on page 1, the footer band and page number on every
      page.
- [ ] The footer label says what it is and when.
- [ ] No register ids, no names (except a named copy's recipient, logged),
      no customer data.
- [ ] Its number and version in the footer (§7), and its sending logged,
      with the copy that went kept as a fingerprinted Record and placed on
      the shelf.
- [ ] Where it cites regulations, its last page lists them (tools/regulations-page.py for Word; tools/citations.js --external otherwise).
- [ ] Made from its kind's template, in the right look (§6).
- [ ] Its words from its source in git, and its facts checked against
      their registers when it was built (§7, "What leaves Dibon").
- [ ] A copy that leaves built from main, kept, and that kept file sent
      (§7, "What leaves Dibon").
- [ ] A version for anything a reader will hold, and the status "draft"
      until it is issued, on the page and in the file's name (§7).
- [ ] Sent as a PDF, without notes or hidden slides, unless the reader
      must write in it; an issued file never edited, a change a new version.
- [ ] Whimsy within §5.
- [ ] **A second reader** approved it before it left: the commercial lead
      for anything going to a customer or partner, or their deputy; never
      its author (FS-1229).

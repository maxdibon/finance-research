---
id: document-register
name: Document register — every document with a party, as received, sent or worked on
kind: register
status: living
released: 2026.10.16
owner: Delivery lead
classification: Internal
review_ids: [FS-834, FS-835, FS-857, FS-874, FS-1026, FS-1039, FS-1043, FS-1044, FS-1049, FS-1061, FS-1063, FS-1080, FS-1100, FS-1132, FS-1147, FS-1148, FS-1220, FS-1223, FS-1224, FS-1225, FS-1228, FS-1227, FS-1226, FS-1231, FS-1234, FS-1235, FS-1244, FS-1251, FS-1254, FS-1256]
last_reviewed: 2026-11-30
---

# Document register

Every document Dibon holds with a client, partner or prospect (FS-835):
received, sent, or worked on. **The register holds metadata, never the
documents:** they live in `clients/` and `sources/confidential/`, outside
git, and in Odoo Documents once it is set up (rules, Dibon 10). Other
documents cite a document by its DR id. **Each customer's delivery map
shows its own documents** in its §6, a table generated from this one by
`node tools/docregister.js` (FS-857): register a document here, never
there. **The summary** says in one line what a document is and why we
hold it; "to confirm" marks one we have not yet read for it.

**Kinds and their statuses** (the check holds both):

| Kind | What it is | Statuses |
|---|---|---|
| Original | A third party's document, as received | kept (in the party's `originals/`, read-only, hashed: rules, Dibon 11) · to keep (registered, not yet moved there) |
| Record | Ours, as sent outside | kept · to keep |
| Working | Ours, being worked on | draft · shared · agreed · superseded · withdrawn · internal (never shared) |

**Fingerprint:** the first twelve characters of an original's or a
record's SHA-256, so anyone holding the file can match it.
`node tools/originals.js verify <party-folder>` checks a party's kept
originals against their manifest and against this register. **Dates**
are when it was received, sent or written; "file dated" where only the
file's own date is known. **"To confirm"** marks provenance not yet
checked with the owner (FS-840).

**A party's folder,** in `clients/<party>/` for a customer or prospect, or `partners/<party>/` for a partner (FS-1256; a person who may work with us, without being staff, in `partners/people/`), outside git, named as the party's page is, in lower case with hyphens, says where
each file stands, as its name does (FS-1226): `originals/`, what the
party sent us, kept read-only with its manifest; `updates/`, received
and not yet kept; `working/`, our drafts and working copies; `issued/`,
the copies that left us, each a Record; `meeting-YYYY-MM-DD/`, one for
each meeting, its notes and recordings; and `review.md`, our review.

**Type,** what a document is, in one word: agreement, certificate, letter, email, form, questionnaire, meeting, review, requirements, specification, proposal, policy, template, submission, statement, deck, portfolio or note (FS-1231). The check holds the list.

**Summary:** one sentence, at most 200 characters, saying what the document is and why we hold it. Anything longer, such as a document's history of versions, goes on the party's customer page under the document's id, and the summary links to it (FS-1231).

## Documents held, by party

Each party's documents in a table of their own, the parties in the order they first appeared. A new row goes at the end of its party's table, or opens a section for a new party; `dibon received` and `dibon meeting` do so. Ids run across all parties, never reused or skipped.

### Roan Capital

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-001 | Roan Capital | Business requirement document | requirements | The requirements for Roan Capital's lending platform, as we sent them with the executed NDA; every RC id on its delivery map comes from it | Record | 1.0 | kept | 2026-08-20 | Dibon, sent with the executed NDA | `clients/roan-capital/originals/` | `1c108b8e1add` | FS-395 |
| DR-002 | Roan Capital | Non-disclosure agreement, as sent for signature | agreement | The mutual NDA as we sent it for signature | Record | — | kept | 2026-07-31 | Dibon | `clients/roan-capital/originals/` | `150fba3c46a8` | FS-738, FS-827 |
| DR-003 | Roan Capital | Non-disclosure agreement, executed (dated 4 August 2026, three years) | agreement | The NDA as signed, dated 4 August 2026 for three years: the one in force | Original | — | kept | 2026-08-04 | Roan Capital, signed | `clients/roan-capital/originals/` | `5d73bc08e859` | FS-827 |
| DR-004 | Roan Capital | Certificate of incorporation, certified copy | certificate | A certified copy of Roan Capital's certificate of incorporation, for our customer records | Original | — | kept | 2025-11-04 | Roan Capital | `clients/roan-capital/originals/` | `b538d1997ccb` | FS-834 |
| DR-005 | Roan Capital | Sender ID authorisation letter, template | letter | The letter template Roan Capital supplied for authorising its SMS sender ID | Original | — | kept | 2026-10-12 | Roan Capital | `clients/roan-capital/originals/` | `b005f0b7fb9a` | FS-739 |
| DR-006 | Roan Capital | Sender ID whitelisting request, signed (dated 9 October 2026) | letter | Roan Capital's signed request to whitelist its SMS sender ID, dated 9 October 2026 | Original | — | kept | 2026-10-12 | Roan Capital, its director | `clients/roan-capital/originals/` | `51c90e29729f` | FS-739, FS-834 |
| DR-007 | Roan Capital | Loan application form | form | Roan Capital's loan application form, exactly as received; our versions 0.1 and 0.2 start from it | Original | — | kept | 2026-10-15 | Roan Capital | `clients/roan-capital/originals/` | `4d7cabb20b13` | FS-831 |
| DR-008 | Roan Capital | Kickoff summary and next steps, the email as sent (7 September 2026) | email | Our email after the kickoff: what was agreed, and the next steps | Record | — | to keep | 2026-09-07 | Dibon | `clients/roan-capital/` | `7289aa579202` | FS-835 |
| DR-009 | Roan Capital | Review of the requirement document and the back office | review | Our own reading of the requirement document, and what the back office needs | Working | — | internal | 2026-10-03 | Dibon | `clients/roan-capital/` | — | FS-395 |
| DR-010 | Roan Capital | Mutual NDA, corrected draft | agreement | A corrected NDA we drafted; withdrawn, as the executed NDA stands | Working | — | withdrawn | 2026-10-12 | Dibon | `clients/roan-capital/` | — | FS-740, FS-827 |
| DR-011 | Roan Capital | NDA changes, internal note | note | Our note on the changes the NDA would have needed | Working | — | internal | 2026-10-12 | Dibon | `clients/roan-capital/` | — | FS-740 |
| DR-012 | Roan Capital | 30-day loan questionnaire A, product terms | questionnaire | Questions for Roan Capital on the 30-day loan's terms: amounts, term, pricing | Working | — | superseded | 2026-10-15 | Dibon | `clients/roan-capital/meeting-2026-10-15/` | — | FS-815, FS-831 |
| DR-013 | Roan Capital | 30-day loan questionnaire B, eligibility and limits | questionnaire | Questions for Roan Capital on who may borrow, and how much | Working | — | superseded | 2026-10-15 | Dibon | `clients/roan-capital/meeting-2026-10-15/` | — | FS-815, FS-830 |
| DR-014 | Roan Capital | 30-day loan questionnaire C, how it runs | questionnaire | Questions for Roan Capital on how the loan runs from day to day | Working | — | superseded | 2026-10-15 | Dibon | `clients/roan-capital/meeting-2026-10-15/` | — | FS-815, FS-831 |
| DR-015 | Roan Capital | Product and operations meeting, agenda (15 October 2026) | meeting | The agenda for the product and operations meeting of 15 October | Working | — | draft | 2026-10-15 | Dibon | `clients/roan-capital/meeting-2026-10-15/` | — | FS-826 |
| DR-016 | Roan Capital | Product and operations meeting, our record (15 October 2026) | meeting | What was said and agreed at the 15 October meeting, kept for us | Working | — | internal | 2026-10-15 | Dibon | `clients/roan-capital/meeting-2026-10-15/` | — | FS-826 |
| DR-017 | Roan Capital | Loan application form, in our format, from DR-007 | form | The application form in our format, word for word as received | Working | 0.1 | draft | 2026-10-15 | Dibon | `clients/roan-capital/working/` | — | FS-834 |
| DR-018 | Roan Capital | Loan application form, suggested changes tracked, from DR-017 | form | The form with our 28 suggested changes tracked, each with its reason and the regulation behind it | Working | 0.2 | superseded | 2026-10-15 | Dibon | `clients/roan-capital/working/` | — | FS-833 |
| DR-019 | Roan Capital | Loan application form, schedule of v0.2's changes | note | The 28 changes in version 0.2 in one table, for Roan Capital to accept or decline | Working | 0.2 | superseded | 2026-10-15 | Dibon | `clients/roan-capital/working/` | — | FS-833 |
| DR-037 | Roan Capital | Loan application form, v0.2 with a page of the regulations cited, tracked, from DR-018 | form | The form with our 28 suggested changes, and a last page listing each regulation cited with what each provision requires; two readings marked as being confirmed | Working | 0.3 | draft | 2026-10-16 | Dibon | `clients/roan-capital/working/` | — | FS-874 |
| DR-038 | Roan Capital | Loan application form, schedule of v0.3's changes | note | The 28 changes in one table, for Roan Capital to accept or decline, and the page of regulations cited | Working | 0.3 | draft | 2026-10-16 | Dibon | `clients/roan-capital/working/` | — | FS-874 |
| DR-039 | Roan Capital | 30-day loan questionnaire A, product terms, with the regulations cited | questionnaire | Questions on the 30-day loan's terms, and a last page listing the regulations they rest on, two readings marked as being confirmed | Working | 0.2 | superseded | 2026-10-16 | Dibon | `clients/roan-capital/working/` | — | FS-874 |
| DR-040 | Roan Capital | 30-day loan questionnaire B, eligibility and limits, with the regulations cited | questionnaire | Questions on who may borrow and how much, and a last page listing the regulations they rest on | Working | 0.2 | superseded | 2026-10-16 | Dibon | `clients/roan-capital/working/` | — | FS-874 |
| DR-041 | Roan Capital | 30-day loan questionnaire C, how it runs, with the regulations cited | questionnaire | Questions on how the loan runs from day to day, and a last page listing the regulation it rests on | Working | 0.2 | superseded | 2026-10-16 | Dibon | `clients/roan-capital/working/` | — | FS-874 |
| DR-042 | Roan Capital | 30-day loan (Biashara) questionnaire A, product terms (DC-FS-QN-PRD-001) | questionnaire | Questions on the product's terms, for its product owner, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.3 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-043 | Roan Capital | 30-day loan (Biashara) questionnaire B, eligibility and limits (DC-FS-QN-PRD-001) | questionnaire | Questions on who may borrow and how much, for its credit lead, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.3 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-044 | Roan Capital | 30-day loan (Biashara) questionnaire C, how it runs (DC-FS-QN-PRD-001) | questionnaire | Questions on how the loan runs day to day, for its operations lead, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.3 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-045 | Roan Capital | Motor Vehicle questionnaire A, product terms (DC-FS-QN-PRD-002) | questionnaire | Questions on the product's terms, for its product owner, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.1 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-046 | Roan Capital | Motor Vehicle questionnaire B, eligibility and limits (DC-FS-QN-PRD-002) | questionnaire | Questions on who may borrow and how much, for its credit lead, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.1 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-047 | Roan Capital | Motor Vehicle questionnaire C, how it runs (DC-FS-QN-PRD-002) | questionnaire | Questions on how the loan runs day to day, for its operations lead, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.1 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-048 | Roan Capital | Title Deed questionnaire A, product terms (DC-FS-QN-PRD-003) | questionnaire | Questions on the product's terms, for its product owner, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.1 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-049 | Roan Capital | Title Deed questionnaire B, eligibility and limits (DC-FS-QN-PRD-003) | questionnaire | Questions on who may borrow and how much, for its credit lead, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.1 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-050 | Roan Capital | Title Deed questionnaire C, how it runs (DC-FS-QN-PRD-003) | questionnaire | Questions on how the loan runs day to day, for its operations lead, a form field for each answer, built from the product's draft, and a last page of the regulations cited | Working | 0.1 | superseded | 2026-10-27 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1043 |
| DR-051 | Roan Capital | Roles, approvals and going live (DC-FS-QN-ROL-004) | questionnaire | The open questions on roles, approvals, outages and what CBK needs before go-live, in six sections by who answers; at v0.3, after the team's review. [Detail](../customers/roan-capital.md#dr-051). | Working | 0.3 | draft | 2026-10-30 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1044, FS-1061 |
| DR-052 | Roan Capital | Fallback for a platform outage, template (DC-FS-TM-FBK-002) | template | A starter for Roan Capital's own procedure in a platform outage, for it to adopt; v0.2 after the team's review. [Detail](../customers/roan-capital.md#dr-052). | Working | 0.2 | draft | 2026-10-30 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1061 |
| DR-053 | Roan Capital | Email, documents for 29 October | email | Our draft covering email for the pack of 29 October; not sent; seven versions, the last after the team's review. [Detail](../customers/roan-capital.md#dr-053). | Working | 0.7 | draft | 2026-10-30 | Dibon | `clients/roan-capital/working/` | — | FS-1039, FS-1040, FS-1042, FS-1043, FS-1049, FS-1061 |
| DR-054 | Roan Capital | Team review request, the pack for 29 October | email | Our internal request to the team to review the pack before it went to Roan Capital, with who reviews what; not sent; nine versions. [Detail](../customers/roan-capital.md#dr-054). | Working | 0.9 | internal | 2026-10-29 | Dibon | `clients/roan-capital/working/` | — | FS-1040, FS-1041, FS-1043, FS-1049 |
| DR-055 | Roan Capital | Drive set-up for 29 October, Eric's checklist | note | The steps to set up, run and close the two Drive folders, for the team's review and Roan Capital's answers; v0.4, retimed to 29 October. [Detail](../customers/roan-capital.md#dr-055). | Working | 0.4 | internal | 2026-10-29 | Dibon | `clients/roan-capital/working/` | — | FS-1041, FS-1042, FS-1043, FS-1049 |
| DR-056 | Roan Capital | 30-day loan (Biashara) questionnaire, parts A to C in one (DC-FS-QN-PRD-001) | questionnaire | The 30-day loan's questions in one file, a part a page, a form field per answer, the regulations cited; v0.5 with what was agreed on 21 October. [Detail](../customers/roan-capital.md#dr-056). | Working | 0.5 | draft | 2026-10-28 | Dibon | `clients/roan-capital/working/` | — | FS-1043, FS-1044 |
| DR-057 | Roan Capital | Motor Vehicle questionnaire, parts A to C in one (DC-FS-QN-PRD-002) | questionnaire | As DR-056, for Motor Vehicle; v0.3 after the team's review: what 21 October told us set apart, as DR-059; Lillian's figures to confirm; parts addressed to the CEO and loan officers | Working | 0.3 | draft | 2026-10-30 | Dibon | `clients/roan-capital/working/` | — | FS-1043, FS-1061 |
| DR-058 | Roan Capital | Title Deed questionnaire, parts A to C in one (DC-FS-QN-PRD-003) | questionnaire | As DR-056, for Title Deed; v0.3 after the team's review, as DR-057 | Working | 0.3 | draft | 2026-10-30 | Dibon | `clients/roan-capital/working/` | — | FS-1043, FS-1061 |
| DR-059 | Roan Capital | 30-day loan (Biashara) questionnaire, what needs an answer set apart from what 21 October told us (DC-FS-QN-PRD-001) | questionnaire | The Biashara questionnaire, what needs an answer set apart from what is settled; v0.8 went on 18 November; v0.9 adds the loan day by day. [Detail](../customers/roan-capital.md#dr-059). | Working | 0.9 | draft | 2026-11-19 | Dibon | `clients/roan-capital/working/` | — | FS-1049, FS-1061, FS-1224, FS-1228 |
| DR-060 | Roan Capital | Team review (internal), the reviewed pack | review | The six files as the team left them on 29 October, with comments and edits, in one archive; our record of the review, never sent. [Detail](../customers/roan-capital.md#dr-060). | Working | — | internal | 2026-10-29 | Dibon | `clients/roan-capital/working/` | — | FS-1061 |
| DR-061 | Roan Capital | Roles and authentication, kick-off reference | note | Our dev lead's reference of roles, approvals and sign-in discussed before 29 October; differs from our access design in four places. [Detail](../customers/roan-capital.md#dr-061). | Working | — | shared | 2026-10-29 | Dibon | `clients/roan-capital/working/` | — | FS-1063 |
| DR-062 | Roan Capital | CBK, policies and documents to be submitted | requirements | The Central Bank's list of what Roan Capital submits: the platform agreement, policies, a system description, assurance and diagrams. [Detail](../customers/roan-capital.md#dr-062). | Original | — | kept | 2026-11-05 | Roan Capital, through Eric | `clients/roan-capital/originals/` | `baf1c99bcec3` | FS-1080 |
| DR-063 | Roan Capital | ICT policy, with the system description and diagrams | policy | Our draft of Roan Capital's ICT policy for CBK (ROAN-POL-ICT-001), with its system description and diagrams; at v0.18, with its answers. [Detail](../customers/roan-capital.md#dr-063). | Working | 0.18 | draft | 2026-11-09 | Dibon | `clients/roan-capital/working/` | — | FS-1080, FS-1108, FS-1109, FS-1110, FS-1111, FS-1116, FS-1132 |
| DR-064 | Roan Capital | Data protection policy | policy | Our draft of Roan Capital's data protection policy for CBK (ROAN-POL-DPR-002); at v0.10. [Detail](../customers/roan-capital.md#dr-064). | Working | 0.10 | draft | 2026-11-09 | Dibon | `clients/roan-capital/working/` | — | FS-1080, FS-1108, FS-1110, FS-1111, FS-1132, FS-1147 |
| DR-065 | Roan Capital | Credit, code of ethics and market conduct policy | policy | Our draft of Roan Capital's credit, ethics and market conduct policy for CBK (ROAN-POL-CRD-003); at v0.4. [Detail](../customers/roan-capital.md#dr-065). | Working | 0.4 | draft | 2026-11-09 | Dibon | `clients/roan-capital/working/` | — | FS-1080, FS-1132 |
| DR-066 | Roan Capital | Statements on the Consumer Protection Act and the Competition Act | policy | Our draft of Roan Capital's statements on the Consumer Protection and Competition Acts for CBK (ROAN-STM-CPC-001); at v0.3. [Detail](../customers/roan-capital.md#dr-066). | Working | 0.3 | draft | 2026-11-09 | Dibon | `clients/roan-capital/working/` | — | FS-1097, FS-1132 |
| DR-067 | Roan Capital | Delivery channels and platforms | submission | Our draft of Roan Capital's description of its channels for CBK (ROAN-DSC-CHN-001), also its notice of them; at v0.10. [Detail](../customers/roan-capital.md#dr-067). | Working | 0.10 | draft | 2026-11-09 | Dibon | `clients/roan-capital/working/` | — | FS-1097, FS-1108, FS-1109, FS-1110, FS-1113, FS-1132 |
| DR-068 | Roan Capital | Submission index | submission | Our draft of the index to Roan Capital's submission to CBK (ROAN-IDX-CBK-001), enclosed now or to follow; at v0.5. [Detail](../customers/roan-capital.md#dr-068). | Working | 0.5 | draft | 2026-11-09 | Dibon | `clients/roan-capital/working/` | — | FS-1097, FS-1132 |
| DR-069 | Roan Capital | Its answers to the CBK pack's yellow parts | questionnaire | Roan Capital's answers, document by document, to what the CBK pack marked for it to fill in. [Detail](../customers/roan-capital.md#dr-069). | Original | — | kept | 2026-11-09 | Roan Capital, through Eric | `clients/roan-capital/originals/` | `4d0d2e0e333d` | FS-1132 |
| DR-070 | Roan Capital | Email, your answers taken into the CBK pack | email | Our draft reply to Roan Capital's answers on the CBK pack: what was taken in, and four points to settle; not sent; v0.2. [Detail](../customers/roan-capital.md#dr-070). | Working | 0.2 | draft | 2026-11-09 | Dibon | `clients/roan-capital/working/` | — | FS-1132, FS-1147 |
| DR-071 | Roan Capital | Automation proposal, August 2026 | proposal | Our proposal to Roan Capital under the earlier name Kapu Pay, its stage 4 an investment module (LQ-38); found in Dibon's shared drive, in drive-2026-11-05/ | Original | — | kept | 2026-11-05 | Dibon's shared drive, found by Eric | `clients/roan-capital/originals/` | `e8c1e13716e4` | FS-1114, FS-1148 |
| DR-072 | Roan Capital | Jira backlog, September 2026 | requirements | A five-week sprint plan as a Jira import, built from the requirement document; found in Dibon's shared drive, in drive-2026-11-05/ | Original | — | kept | 2026-11-05 | Dibon's shared drive, found by Eric | `clients/roan-capital/originals/` | `3e1e5351200e` | FS-1114, FS-1148 |
| DR-073 | Roan Capital | Logbook upload process | specification | Roan Capital's logbook steps with NTSA: verify, joint registration, hold, discharge; found in Dibon's shared drive, in drive-2026-11-05/ | Original | — | kept | 2026-11-05 | Dibon's shared drive, found by Eric | `clients/roan-capital/originals/` | `7ee2206df0cc` | FS-1114, FS-1148 |
| DR-074 | Roan Capital | Scope in natural language | requirements | The scope of services for the services agreement, dated 5 November 2026; found in Dibon's shared drive, in drive-2026-11-05/ | Original | — | kept | 2026-11-05 | Dibon's shared drive, found by Eric | `clients/roan-capital/originals/` | `bff6e6c4405e` | FS-1114, FS-1148 |
| DR-075 | Roan Capital | Email, more questions on Biashara after v0.8 | email | Our draft follow-up to the Biashara questionnaire's v0.8, on the owner's answers: the committee, each charge, the 14-day loan; not sent; v0.4. [Detail](../customers/roan-capital.md#dr-075). | Working | 0.4 | draft | 2026-11-18 | Dibon | `clients/roan-capital/working/` | — | FS-1224 |
| DR-076 | Roan Capital | Biashara: our questions, and the loan from first day to last (DC-FS-QN-PRD-005) | questionnaire | Our draft for Roan Capital: the 14- and 30-day loans day by day, and ten questions; not sent; folded into the questionnaire's v0.9. [Detail](../customers/roan-capital.md#dr-076). | Working | 1.0 | superseded | 2026-11-19 | Dibon | `clients/roan-capital/working/` | — | FS-1228, FS-1224 |
| DR-079 | Roan Capital | Investor terms questionnaire, the copy shared (DC-FS-QN-INV-006) | questionnaire | Our questions on Roan Capital's investment product, shared as a Google Doc on 19 November; this copy a PDF of it; renumbered INV-006. [Detail](../customers/roan-capital.md#dr-079). | Record | 1.0 | to keep | 2026-11-19 | Dibon | `clients/roan-capital/updates/` | `7dc0e0243746` | FS-1224, FS-1170 |
| DR-089 | Roan Capital | Biashara questionnaire v0.9, the copy shared (DC-FS-QN-PRD-001) | questionnaire | The Biashara questionnaire v0.9 as the owner shared it on 19 November at 13:23, a Word file on the shared drive; kept as it went. [Detail](../customers/roan-capital.md#dr-089). | Record | 0.9 | to keep | 2026-11-19 | Dibon | `clients/roan-capital/issued/` | `4bf3ef49cb8a` | FS-1224, FS-1228 |
| DR-096 | Roan Capital | Its answers to the investor terms questionnaire | questionnaire | Roan Capital's answers on its investment product, to our questionnaire (DC-FS-QN-INV-006), shared by a member of its team at 16:27. | Original | — | kept | 2026-11-19 | Roan Capital | `clients/roan-capital/originals/` | `e21cd02bbe03` | FS-1230, FS-1170 |
| DR-097 | Roan Capital | Its answers to the Biashara questionnaire v0.9 | questionnaire | Roan Capital's answers written into the Biashara questionnaire v0.9 (DC-FS-QN-PRD-001) we shared on 19 November (DR-089). | Original | — | kept | 2026-11-26 | Roan Capital, through Eric | `clients/roan-capital/originals/` | `c955c6975de8` | FS-1224, FS-1228 |
| DR-098 | Roan Capital | Its accounting rules for bad-debt provisions | policy | Roan Capital's rules for provisioning bad debts: a one-page summary of CBK/PG/04's classes, days past due and minimum provision rates, emailed 27 November. | Original | — | kept | 2026-11-27 | Roan Capital | `clients/roan-capital/originals/` | `3076a4aee9d1` | FS-1252 |

### Prembly

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-020 | Prembly | Reseller agreement | agreement | Prembly's reseller agreement, as received: the terms on which we would resell its identity checks | Original | — | to keep | 2026-10-12 | Prembly | `sources/confidential/prembly/` | `2d4cc9ba5308` | FS-762 |
| DR-021 | Prembly | Standard data processing agreement (Kenya) | agreement | Prembly's standard data processing agreement for Kenya, as received | Original | — | to keep | 2026-10-12 | Prembly | `sources/confidential/prembly/` | `2426cab18d5e` | FS-762 |
| DR-022 | Prembly | Our proposed changes, letter (Word and PDF) | letter | Our letter proposing changes to Prembly's agreements | Working | — | draft | 2026-10-12 | Dibon | `sources/confidential/prembly/` | — | FS-762 |

### KCB

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-023 | KCB | Account mandate API specification, v1.1 | specification | The account mandate API we specified for KCB | Record | 1.1 | to keep | file dated 2022-11-15 | Dibon, supplied to KCB | `clients/kcb/` | `117577d010c8` | FS-416 |
| DR-024 | KCB | USSD platform, deployment notes, release 3.2.3 | specification | Deployment notes for the USSD platform we supplied to KCB, release 3.2.3 | Record | 3.2.3 | to keep | file dated 2023-01-23 | Dibon, supplied to KCB | `clients/kcb/` | `fbdcbfe63ba8` | FS-416 |
| DR-025 | KCB | USSD platform, deployment notes, release 3.2.34 | specification | Deployment notes for the USSD platform we supplied to KCB, release 3.2.34 | Record | 3.2.34 | to keep | file dated 2024-03-14 | Dibon, supplied to KCB | `clients/kcb/` | `b20413a17693` | FS-416 |
| DR-026 | KCB | M-Pesa B2C, C2B and reversal, technical proposal, v1.0 | proposal | Our technical proposal to KCB for M-Pesa payouts, collections and reversals | Record | 1.0 | to keep | file dated 2022-12-15 | Dibon, a proposal to KCB | `clients/kcb/` | `124c4cf06a9f` | FS-418 |
| DR-027 | KCB | MMC API specification, v2.7 | specification | The MMC API specification; that we supplied it is to confirm | Record | 2.7 | to keep | file dated 2024-01-29 | Dibon, supplied to KCB (to confirm) | `clients/kcb/` | `2bdd068ebf83` | FS-416 |
| DR-028 | KCB | MMC operations manual, v1.1 | specification | The MMC operations manual; that we supplied it is to confirm | Record | 1.1 | to keep | file dated 2023-02-14 | Dibon, supplied to KCB (to confirm) | `clients/kcb/` | `0547cd500f56` | FS-416 |
| DR-029 | KCB | Merchant financing menus | specification | The menus for merchant financing; that we supplied them is to confirm | Record | — | to keep | file dated 2023-01-25 | Dibon, supplied to KCB (to confirm) | `clients/kcb/` | `b09e7c9dcd5a` | FS-416 |

### KCB and NBK

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-030 | KCB and NBK | Our project list for KCB and NBK | note | Our own list of the projects for KCB and NBK | Working | — | internal | 2026-10-05 | Dibon | `clients/kcb/working/` | — | FS-443, FS-1256 |

### Onit Bank

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-031 | Onit Bank | API technical documentation (February 2025), what ran at Onit Bank | specification | The API documentation of February 2025, describing what ran at Onit Bank; its author is to confirm | Record | — | to keep | 2026-10-03 | Dibon (to confirm) | `clients/onit/` | `93f8b16117ee` | FS-390, FS-396 |

### A microfinance bank (a prospect)

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-032 | A microfinance bank (a prospect) | Digital banking proposal (23 February 2024) | proposal | Our digital banking proposal to a microfinance bank, a prospect | Record | — | to keep | file dated 2024-03-15 | Dibon (to confirm) | `clients/` | `f91deb48f2f7` | FS-835 |

### NBK

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-033 | NBK | Automated channels reconciliation and exception handling system | proposal | A system for reconciling automated channels and handling their exceptions, described for NBK | Record | — | to keep | 2026-10-01 | Dibon (to confirm) | `sources/confidential/` | `a699525cd256` | FS-007 |
| DR-094 | NBK | Dibon for NBK SME banking v1.0, the named copy sent (DC-FS-DK-MTG-003) | deck | SME Recon offered through NBK to its business customers, schools and water providers first; shown to its SME banking on 25 November and emailed the same day. | Record | 1.0 | to keep | 2026-11-25 | Dibon | `clients/nbk/issued/` | `319ce9778dbe` | FS-1244, FS-1234 |
| DR-095 | NBK | Dibon Financial Services Portfolio v1.3, the named copy sent (DC-FS-PF-FUL-001) | portfolio | The full portfolio, named for National Bank of Kenya, shown to its SME banking on 25 November and emailed with the deck the same day. | Record | 1.3 | to keep | 2026-11-18 | Dibon | `clients/nbk/issued/` | `56e484fd66a1` | FS-1244, FS-1234 |

### A partner bank

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-034 | A partner bank | Kapu Pay technical documentation, prepared for a partner bank | specification | Technical documentation of Kapu Pay, prepared for a partner bank | Record | — | to keep | 2026-10-01 | Dibon | `sources/confidential/` | `796204fb9fd0` | FS-015, FS-071 |

### Dibon

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-035 | Dibon | KapuPay discussion, notes and the role mapping (8 June 2026) | meeting | Our notes from the 8 June 2026 Kapu Pay discussion, with the mapping of roles | Working | — | internal | 2026-06-08 | Dibon | `sources/confidential/` | — | FS-079 |

### Flex Money

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-036 | Flex Money | Reconciliation dashboard demonstration and its script | deck | A demonstration of the reconciliation dashboard, with the script it follows | Working | — | draft | 2026-08-04 | Dibon | `clients/flex-money/` | — | FS-835 |
| DR-078 | Flex Money | Reconciliation today, and the road from here: the deck as presented (DC-FS-DK-MTG-002) | deck | The deck shown to Flex Money's senior management on 18 November, five figures changed by our team before the meeting; the copy of record, to be sent as a PDF of the slides shown | Record | 1.0 | to keep | 2026-11-18 | Dibon | `clients/flex-money/issued/` | `b6f56566bc57` | FS-1225, FS-1227 |
| DR-080 | Flex Money | July 2026 statements, as shared (an archive) | statement | Its agency, partner and payout statements for July 2026, as it shared them in its Drive folder; real transactions, held on the NDA alone (LQ-48) | Original | — | kept | 2026-11-14 | Flex Money's finance team | `clients/flex-money/originals/` | `78c6922cbafb` | FS-1200, FS-1226 |
| DR-081 | Flex Money | June 2026 statements, as shared (an archive) | statement | Its statements for June 2026, from the same Drive folder; without its largest partner's files | Original | — | kept | 2026-11-14 | Flex Money's finance team | `clients/flex-money/originals/` | `79edc7a63962` | FS-1200, FS-1226 |
| DR-082 | Flex Money | A third archive from its Drive folder | statement | To confirm: what it holds beside the June and July archives; downloaded the same day | Original | — | kept | 2026-11-14 | Flex Money's finance team | `clients/flex-money/originals/` | `1000938d4061` | FS-1200, FS-1226 |
| DR-083 | Flex Money | Flex Reconciliation: Dibon demo review and next stage, its review of our demonstration | review | Flex Money's review of our demo (DC-FS-DK-MTG-002): what to watch, what to ask of us, four gated steps to production; sent to Jimmy, commercial lead, on 20 November. [Detail](../customers/flex-money.md#dr-083). | Original | — | kept | 2026-11-18 | Flex Money | `clients/flex-money/originals/` | `009ee6e6a8ac` | FS-1225, FS-1226 |
| DR-084 | Flex Money | Mutual NDA of 12 August, as signed by Dibon | agreement | Signed and stamped for Dibon; Flex Money's name and signature blank in our copy. To confirm: its countersigned copy | Record | — | to keep | 2026-08-12 | Dibon | `clients/flex-money/issued/` | `408106e06c15` | FS-1200, FS-1226 |
| DR-085 | Flex Money | Operational briefing | note | Our account of discovery with its operations and finance teams. To confirm: whether it went to Flex Money | Working | — | draft | file dated 2026-11-14 | Dibon | `clients/flex-money/working/` | — | FS-1200, FS-1226 |
| DR-086 | Flex Money | Discovery meeting agenda | meeting | Our agenda for discovery in August, promising a process map, a gap analysis, a recommended solution and a roadmap; shared with Flex Money (to confirm) | Working | — | shared | file dated 2026-11-14 | Dibon | `clients/flex-money/working/` | — | FS-1200, FS-1226 |
| DR-087 | Flex Money | Discovery questionnaire | questionnaire | Our questions for its teams at discovery; shared with Flex Money (to confirm) | Working | — | shared | file dated 2026-11-14 | Dibon | `clients/flex-money/working/` | — | FS-1200, FS-1226 |
| DR-088 | Flex Money | Roles and permissions for the reconciliation tool, a draft | specification | Roles drafted for the prototype; it names Dibon wrongly. To confirm: whose it is; if Flex Money's, it is kept as an original | Working | — | draft | file dated 2026-11-14 | To confirm | `clients/flex-money/working/` | — | FS-1200, FS-1226 |

### HFCB

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-077 | HFCB | Dibon Financial Services Portfolio v1.3, the named copy sent (DC-FS-PF-FUL-001) | portfolio | The full edition prepared for HFCB, as one of our team sent it on 18 November | Record | 1.3 | to keep | 2026-11-18 | Dibon | `clients/hfcb/issued/` | `06f4c786f7c0` | FS-1223, FS-1227 |

### Liquid Intelligent Technologies

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-090 | Liquid Intelligent Technologies | Hosting Dibon's financial platform in Kenya, with Liquid v1.1, the named copy sent (DC-FS-LT-HST-002) | letter | Our hosting brief as sent to Liquid on 25 November with the overview: what we would run on its Azure Stack in Kenya, what to confirm, Microsoft 365. | Record | 1.1 | to keep | 2026-11-25 | Dibon | `partners/liquid/issued/` | `87be2280b601` | FS-1237 |
| DR-091 | Liquid Intelligent Technologies | Dibon Financial Services Overview v1.3, the named copy sent (DC-FS-PF-OVR-002) | portfolio | Our overview, named for Liquid, sent with the hosting brief on 25 November; rebuilt with the sharper logo before it went. | Record | 1.3 | to keep | 2026-11-25 | Dibon | `partners/liquid/issued/` | `be7e4bd83160` | FS-1237, FS-1241 |
| DR-092 | Liquid Intelligent Technologies | Its reply to our hosting brief, by email | email | Liquid C2's reply: Microsoft 365 stays global and can be resold; Azure Stack Hub decommissioned for OpenStack, with machines, Kubernetes, S3 and block storage. | Original | — | kept | 2026-11-25 | Liquid | `partners/liquid/originals/` | `d43a1072271f` | FS-1237, FS-1243 |
| DR-093 | Liquid Intelligent Technologies | Its answers to our follow-up, by email | email | Liquid C2's answers to our follow-up: two Kenyan sites, Nairobi and Mombasa; our own controls on its Kubernetes; prices a month; the same services in five more countries. | Original | — | kept | 2026-11-25 | Liquid | `partners/liquid/originals/` | `32e079a5a258` | FS-1243, FS-1237 |

### Sygnia Consult

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-099 | Sygnia Consult | Its company profile, 2026 | deck | Sygnia Consult's profile: a Nairobi consultancy in strategy, project management, people and culture, and technology for financial institutions. | Original | — | kept | 2026-11-27 | Sygnia Consult, through Eric | `partners/sygnia-consult/originals/` | `7546c5fdf3cb` | FS-1254 |
| DR-101 | Sygnia Consult | Dibon Financial Services Portfolio v1.0, the named copy sent (DC-FS-PF-FUL-001) | portfolio | The full portfolio, named for Sygnia's lead, built on 2 October and sent by 6 October, when he replied. | Record | 1.0 | to keep | 2026-10-02 | Dibon | `partners/sygnia-consult/issued/` | `c21fbf459868` | FS-1254 |
| DR-102 | Sygnia Consult | Dibon Financial Services Overview v1.0, the named copy sent (DC-FS-PF-OVR-002) | portfolio | Our overview, named for Sygnia's lead, sent with the portfolio by 6 October. | Record | 1.0 | to keep | 2026-10-02 | Dibon | `partners/sygnia-consult/issued/` | `345b78991ca4` | FS-1254 |

### Associates

| Id | Party | Title | Type | Summary | Kind | Version | Status | Date | From | Where | Fingerprint | Rows |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DR-100 | Associates | A systems integration specialist's profile | deck | One slide: a former Telkom colleague of Eric's, last at One Acre Fund, with Fineract and Mifos Payment Hub work live in nine African countries. Not Sygnia's; it moves with FS-1256. | Original | — | kept | 2026-11-27 | Its subject, through Eric | `partners/people/originals/` | `51ef6a16f94b` | FS-1254, FS-1256 |

## Our documents, numbered, and who received them

FS-1026. Documents Dibon produces for someone outside, by their number
(design-system §7). A copy kept of one we sent is also a DR row above, a
Record, under its party. A numbered document's status is one of draft,
shared, agreed, issued, superseded or withdrawn, the design system's words
(FS-1227).

**Numbered documents:**

| Number | Title | Kind | Version | Status | Issued | Made by |
|---|---|---|---|---|---|---|
| DC-FS-PF-FUL-001 | Dibon Financial Services Portfolio (the full edition) | PF | 1.3 | issued | 2026-11-18 | design/portfolio-pdf/ |
| DC-FS-PF-OVR-002 | Dibon Financial Services Overview (the short edition) | PF | 1.3 | issued | 2026-11-18 | design/portfolio-pdf/ |
| DC-FS-PF-SHT-003 | Product sheets: one page for each product, the portfolio's own page, for downloads and to send | PF | 0.1 | draft | — | design/portfolio-pdf/ (`--edition sheet`) |
| DC-FS-PR-BCH-001 | Bank channel proposal | PR | 1.0 | issued | 2026-10-05 | design/bank-channel-proposal/ |
| DC-FS-DK-MTG-001 | Dibon for SBM Bank, the deck for the meeting of 22 October | DK | 1.0 | issued | 2026-10-22 | build/proposals/ |
| DC-FS-DK-MTG-002 | Reconciliation today, and the road from here: the deck for the meeting with Flex Money of 18 November | DK | 1.0 | issued | 2026-11-18 | Kept with the client's papers, outside git: the copy of record is the one presented, in the meeting's folder, five figures changed by our team before the meeting (FS-1225); its builder not yet in design/system (FS-1220) |
| DC-FS-DK-MTG-003 | Dibon for NBK SME banking: the deck for a first conversation with its SME banking | DK | 1.0 | issued | 2026-11-25 | Kept with the client's papers, outside git: its words in deck.md and its layout in build-deck.ps1, beside each other in NBK's working folder, from design/system/deck-template.ps1 (FS-1244) |
| DC-FS-LT-BNK-001 | Requests to banks for statements, alerts and balances, one copy per bank | LT | 0.1 | draft | — | design/outreach-pdf/ |
| DC-FS-LT-HST-002 | Hosting Dibon's financial platform in Kenya, with Liquid: the brief before the meeting | LT | 1.1 | issued | 2026-11-25 | docs/outreach/liquid-hosting-brief.md, by design/system/brief.js |
| DC-FS-QN-PRD-001 | Roan Capital: the 30-day loan (Biashara), its questionnaire, parts A to C in one file | QN | 0.9 | shared | — | Kept with the client's papers, outside git: v0.9 built from v0.8 by a script beside it; earlier versions by tools/products/questionnaires.js |
| DC-FS-QN-PRD-002 | Roan Capital: Motor Vehicle, its questionnaire, parts A to C in one file | QN | 0.2 | draft | — | tools/products/questionnaires.js |
| DC-FS-QN-PRD-003 | Roan Capital: Title Deed, its questionnaire, parts A to C in one file | QN | 0.2 | draft | — | tools/products/questionnaires.js |
| DC-FS-QN-ROL-004 | Roan Capital: roles, approvals and going live | QN | 0.2 | draft | — | design/system/docx.js |
| DC-FS-QN-PRD-005 | Roan Capital: Biashara, our questions, and the loan from first day to last: folded into DC-FS-QN-PRD-001 v0.9 before it was sent; its serial is not reused | QN | 1.0 | withdrawn | — | Kept with the client's papers, outside git: a Markdown file built from diagrams drawn by a script beside it (DR-076) |
| DC-FS-QN-INV-006 | Roan Capital: the investment product, its investor terms questionnaire | QN | 1.0 | shared | — | Kept with the client's papers, outside git: a Word file built by a script beside it, from the copy first shared as a Google Doc (DR-079) |
| DC-FS-TM-ONB-001 | Onboarding pack for an institution's business customers and partners | TM | 0.1 | draft | — | docs/templates/onboarding-pack.md |
| DC-FS-TM-FBK-002 | An institution's fallback for a platform outage, starter template (from runbooks/institution-fallback) | TM | 0.1 | draft | — | design/system/docx.js |

**Distribution log:** each sending of a numbered document. The
organisation, the recipient's role, never their name (it stays on the
CRM opportunity). **Sent by** is our own person, by name and role, so
anyone knows whom to ask; "To confirm" until we know (FS-1231). **Record** names the DR row that keeps the copy that
went, with its fingerprint (design-system §7, FS-1227).

| Number | Version | To | Recipient's role | Date | Sent by | How | Named copy | Record |
|---|---|---|---|---|---|---|---|---|
| DC-FS-DK-MTG-001 | 1.0 | SBM Bank | Its team at the meeting of 22 October (to confirm: shown, or also sent) | 2026-10-22 | Eric, team lead, and Jimmy, commercial lead, presenting (the meeting's record) | Presented; sending to confirm | No | — |
| DC-FS-DK-MTG-002 | 1.0 | Flex Money | Its senior management at the virtual meeting of 18 November | 2026-11-18 | To confirm | Presented in part, the meeting running out of time; to be sent as presented (the owner, FS-1225), the sending to confirm | No | DR-078 |
| DC-FS-DK-MTG-003 | 1.0 | NBK | Someone in its SME banking, a role to do with user experience (to confirm); name in Dibon's Odoo | 2026-11-25 | Eric, team lead | Shown at a meeting that day, then emailed by the owner at 18:33, copied to Jimmy, commercial lead, and Carol, delivery; reviewed by the owner alone, the team not yet | Yes | DR-094 |
| DC-FS-PF-FUL-001 | 1.2 | SBM Bank | To confirm | To confirm | To confirm | To confirm | To confirm | — |
| DC-FS-PF-FUL-001 | 1.3 | HFCB | To confirm | 2026-11-18 | Jimmy, commercial lead | Sent as the named PDF; the copy we hold (the owner, FS-1225) | Yes | DR-077 |
| DC-FS-PF-FUL-001 | 1.3 | NBK | Someone in its SME banking, a role to do with user experience (to confirm); name in Dibon's Odoo | 2026-11-25 | Eric, team lead | Shown at a meeting that day, then emailed with the deck by the owner at 18:33, copied to Jimmy, commercial lead, and Carol, delivery | Yes | DR-095 |
| DC-FS-QN-PRD-001 | 0.8 | Roan Capital | Its team (to confirm) | 2026-11-18 | Betty, delivery lead | Sent as Word at 16:26, asking it to clarify its answers (the owner, FS-1224) | No | — |
| DC-FS-QN-INV-006 | 1.0 | Roan Capital | Its CEO and team (to confirm) | 2026-11-19 | Betty, delivery lead | Shared as a Google Doc in Dibon's shared drive by our delivery lead, with the status email of that morning | No | DR-079 |
| DC-FS-QN-PRD-001 | 0.9 | Roan Capital | Its team, for its answers today (to confirm) | 2026-11-19 | Eric, team lead | Shared at 13:23 as the Word file on the shared drive | No | DR-089 |
| DC-FS-LT-HST-002 | 1.1 | Liquid Intelligent Technologies | Its C2 product manager for cloud platforms, and one other (role to confirm); names on the CRM opportunity | 2026-11-25 | Eric, team lead | Emailed by the owner at 10:22 with the overview, copied to Jimmy, Lillian, Allan, Gibeon and Betty | Yes | DR-090 |
| DC-FS-PF-OVR-002 | 1.3 | Liquid Intelligent Technologies | Its C2 product manager for cloud platforms, and one other (role to confirm); names on the CRM opportunity | 2026-11-25 | Eric, team lead | Emailed by the owner at 10:22 with the hosting brief, copied to Jimmy, Lillian, Allan, Gibeon and Betty | Yes | DR-091 |
| DC-FS-PF-FUL-001 | 1.0 | Sygnia Consult | Its lead (name on the CRM opportunity) | By 2026-10-06 | Eric, team lead | Emailed by the owner, copied to Jimmy, commercial lead (the reply of 6 October went to both, copied to Betty and Carol); the day it went, to confirm | Yes | DR-101 |
| DC-FS-PF-OVR-002 | 1.0 | Sygnia Consult | Its lead (name on the CRM opportunity) | By 2026-10-06 | Eric, team lead | Emailed by the owner, copied to Jimmy, commercial lead (the reply of 6 October went to both, copied to Betty and Carol); the day it went, to confirm | Yes | DR-102 |

**Reviews:** each review of a numbered document's version by its second
reader (design-system §8), before a copy of it leaves: who reviewed it,
when, the sources read, and their fingerprint. `node tools/issue.js
reviewed` writes the row. A copy whose sources have changed since its
review is refused until it is reviewed again (design-system §7, step 3;
FS-1235).

| Number | Version | Reviewed by | Date | Sources | Fingerprint |
|---|---|---|---|---|---|
| DC-FS-PF-FUL-001 | 1.3 | Eric, team lead | 2026-11-23 | `docs/marketing/portfolio.md`, `design/portfolio-pdf/document.json`, `design/portfolio-pdf/pages.html`, `design/portfolio-pdf/pages-rest.js` | `1d019e64d666` |
| DC-FS-PF-OVR-002 | 1.3 | Eric, team lead | 2026-11-23 | `docs/marketing/portfolio.md`, `design/portfolio-pdf/document.json`, `design/portfolio-pdf/pages.html`, `design/portfolio-pdf/pages-rest.js` | `1d019e64d666` |
| DC-FS-LT-HST-002 | 1.0 | Jimmy, commercial lead | 2026-11-24 | `docs/outreach/liquid-hosting-brief.md`, `design/system/brief.js` | `06c0aef0288a` |
| DC-FS-LT-HST-002 | 1.0 | Lillian, engineering lead | 2026-11-24 | `docs/outreach/liquid-hosting-brief.md`, `design/system/brief.js` | `06c0aef0288a` |
| DC-FS-LT-HST-002 | 1.0 | Eric, team lead | 2026-11-24 | `docs/outreach/liquid-hosting-brief.md`, `design/system/brief.js` | `06c0aef0288a` |
| DC-FS-LT-HST-002 | 1.0 | Allan, ops lead | 2026-11-24 | `docs/outreach/liquid-hosting-brief.md`, `design/system/brief.js` | `06c0aef0288a` |
| DC-FS-LT-HST-002 | 1.1 | Eric, team lead | 2026-11-25 | `docs/outreach/liquid-hosting-brief.md`, `design/system/brief.js` | `1e516fa3bc01` |
| DC-FS-DK-MTG-003 | 1.0 | Eric, team lead | 2026-11-25 | `clients/nbk/working/deck/deck.md`, `clients/nbk/working/deck/build-deck.ps1` | `9620b22ea236` |

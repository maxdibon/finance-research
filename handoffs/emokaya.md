# Eric · personal handover

Eric (CTIO), the owner: team lead, architect, security lead, product
owner for Kapu MFI. Read after the team's handover, HANDOFF.md, by
Eric's Claude; written by it at the end of each session (FS-931). What
another person's Claude would need belongs in the team's handover, not
here.

## Preferences

- **Recommend, then wait for "go".** A direct instruction is done at once.
  When a message could mean two things, answer every reading and ask which.
- **"Go" is not "push".** Push only when he says "push". "Merge and push":
  a merge commit under his name, then main to GitHub. "Upload": Claude's
  branch to GitHub, still Claude's.
- **Record first.** Every point he raises becomes the next register row
  before it is answered.
- **Options with one recommended first,** said plainly; he picks quickly.
- **Disagree openly;** say when an earlier claim was wrong, and say what was
  not done. Correct the record at once when he corrects a reading (the
  M-Shwari example, FS-920).
- **His words:** short sentences; the team's words where they fit
  (download, save, upload, share, release).
- **Customer-safe, even inside:** frame what a customer is working towards;
  never judge its systems.
- **Documents share a look** (docs/company/design-system.md), consistent, not
  identical, a little whimsy in the margins only.
- **Attribution matters:** his work is his, Claude's is Claude's (FS-886,
  FS-905).
- **Downloads need his word;** never sign in, or enter a password, for him.
- **Visibility:** he prefers the team's work in the cloud and on a shared
  board (FS-929, FS-930); meetings are in person, no chat tool yet.
- **Building has started** (FS-1192; "document, don't build", FS-1016, no
  longer holds): the MVP on public Azure, made-up data only. A change to
  the design still goes through its document first, never a code file.
- **Two sessions** (FS-1206): pricing and Flex Money in one, the build in
  another, in a working copy and branch of its own. Each agrees a register
  id by message before writing it, commits only its own rows, and stays
  out of the other's documents (traps, "two sessions on one register").
- **A customer's real data never reaches an AI tool** (rules, rule 1;
  LQ-47): of a customer's files Claude sees headings, counts and totals
  worked out on the machine, and nothing else.
- **Track legal concerns** (FS-1023): every legal uncertainty becomes an
  LQ row in docs/governance/legal-questions.md in the same pass; name the new LQ ids
  in the reply.
- **Show where it landed:** after a batch of work, say where each piece is
  in the reader, with its links.

- **Figures match what the reader sees** (18 November, FS-1225): a deck
  or document shows the figure, under the label, that the reader's own
  screen shows; any other view is a note beside it, never the headline.
- **A deck starts from the design system** (FS-1220): its look, a number
  (DC-FS-DK-MTG-nnn), a version and a register row from the first build;
  the portfolio's pages are there to borrow, in their own words.
- **Once issued, a file is not edited;** what leaves is a PDF; a draft
  says so on the page and in its name (design system §7, FS-1226).

## Where I left off

As at 26 November 2026. Main is pushed and current here, and
finance-code's main holds the contracts (FS-1208). contracts.lock names
c6d3cb3, the vocabulary's new term Default (FS-1246), merged into
finance-code's main as dce6bce and pushed on his word. Merging and pushing are his word ("push"); a copy
that leaves is built only from main (design-system §7). `origin` is
still github.com/eric-mokaya/finance. The next ids are the ones after
FS-1246, LQ-66 and DR-097; neither session holds one in advance. Ask
the other session before taking any id.

**On a fresh clone, after any fast-forward, and whenever
contracts.lock moves, run `node tools/contracts.js`** before the checks
or `dibon save`: code/ is now a copy git
ignores, made from the finance-code checkout beside this one at the
commit the lock names. A change to a contract (the product vocabulary's
schema, the transaction model) is made in finance-code first, then the
lock moved (FS-1246 did it that way).

The break tests last passed, all 228, on 26 November (f140d0c).

**Two sessions share one register.** How they keep out of each other's
way, and how the register is kept under its size limit, are in the traps
(docs/service-management/traps.md: "Two sessions on one register", "The
register at its size limit", "Two sessions' messages cross"). Read those
three before the first commit.

**For the build session** (it reads this first):

- **Write the standards you need** (FS-1207), from
  docs/reviews/gatekeepr-standards-2026-11-14.md: six rules to adopt as
  they stand, eight to adapt. Each rule names what enforces it. Its steps
  2 to 5 (an ordering of laws, the access and notification rules, a
  standards registry, the apps' framework, FS-1059) wait on his word.
- **Where the code lives** (FS-1208, the build session's): one
  repository for all the code for now, finance-code; the Azure sandbox
  and the GitHub project files have moved there, under platform/, and
  the contracts (the lender rules, the transaction model, the approval
  engine's rules) under contracts/, the only copy. Here they are read at
  the commit contracts.lock names (above).
- **Where the build stands** (FS-1240, FS-1236, FS-1238, FS-1242; FS-1219
  before them), as at 24 November: the owner's own trial, before the team
  is included. The cluster runs in working hours, started on his word;
  his address changes often (three times in two days), and the traps say
  how to let the new one in; a VPN for the trial is proposed (FS-1242).
  Co-hosting is rehearsed (FS-1239): Roan Capital runs in its own
  namespace, `roan-capital`, with its databases, its own Keycloak and
  operator, a network policy and a quota.
  Fineract 1.15.0 runs there at `core`, from our image with one
  extension (the password encoder); its interface takes only the staff
  realm's tokens, its password sign-in on because 1.15 needs a scheme of
  its own and refused at the edge. Its screens, the Mifos web app, run
  beside it at `core`. Fineract makes a Keycloak account a Super user on
  first sign-in, for the first administrator only. **Next, his:** delete
  the `staff` realm in the console so it is imported again with the
  screens' client fineract-web; then set up `super.admin` and sign in to
  Fineract's screens; then Claude switches automatic users off, and
  `super.admin` disables `mifos` and `interopUser` (the password script,
  make-first-admin.sh, cannot: Fineract's interface refuses passwords).
  Odoo is designed for 20 with OCA's auth_oidc ported by us; its
  Enterprise package is a private release asset in finance-code; a pull
  token for the cluster is his. Then the rails stand-in. Each is designed
  in docs/deployments/mvp-sandbox.md §3 first, and its measured use goes
  in §10. Nothing from the trial is added to the technology register, and
  the MVP day's rows are left as they are (his word, 17 November).
- **Roan Capital's updated documents, reviewed** (FS-1224), 18 November:
  its answers on the Biashara questionnaire, our v0.8 asking it to
  clarify them (sent that day), its note on its credit committee and
  investors, the meeting notes and the timeline, in
  clients/roan-capital/updates/, outside git. The answers change the
  rate, the fees, the no-payout hours and more, and the credit committee
  now decides each loan in place of the chain (his word). **No page of
  ours is brought in line:** that waits on his go, and the pricing
  session leaves the cost review as it is until the clarifications are
  back. Also waiting on his word: the received files kept as originals,
  and v0.8 and its sending in the document register. **Since, 26
  November:** its answers to v0.9 (DR-097) and to the investor
  questionnaire (DR-096) are kept as originals and read; the Biashara
  answers are set out item by item in its product's page, "Roan
  Capital's answers to v0.9", which stands where the tables above it
  differ. On his word, its three open answers are taken where lawful
  (FS-1246): default on day 31 from disbursement for both terms; limit
  growth of 25% after three loans repaid in a row and three months; on
  a cooling-off withdrawal the borrower returns what they received. The
  design follows: three clocks kept apart (lender-rules 2.12), a new
  term Default, recovery partners (MF-43, phase 2; LQ-59), charges for
  a third party only once it is engaged, what a guarantor sees, and in
  transactions money held for a third party, with W29 to W32. Its
  14-day minimum interest (LQ-13) and its bureau fee with no check
  (LQ-55) are confirmed as its practice and not built. Still open with
  it: the charge sheet, the affordability rule, what the 7 days in the
  CBK documents mark; and the investor follow-up (FS-1230).
- **A follow-up email to Roan Capital is drafted and not sent** (DR-075,
  in clients/roan-capital/working/, its earlier versions in superseded/
  there): the committee, each charge's amount, who receives it and how
  it is shared, the 14-day loan on a timeline, the smallest loan. It is
  his to read, change and send. The timeline assumes the seven-day grace
  discussed, which Roan Capital's written answer contradicts. Its
  questions, with the loan's diagrams through to recovery and who does
  what, are now one document, DC-FS-QN-PRD-005 v1.0, a draft (DR-076),
  beside it, built by the scripts in biashara-timeline/ there; v0.4 of
  the email still has the guarantor called too early (FS-1228), and could
  become its cover note.
- **Charges, taxes and the transaction model** (FS-1228; LQ-58): read
  out of the specifications for him. The model's charge is a fee, a tax
  or a rail's charge, and does not say who receives it. Two proposals
  wait on his go: the charge to name who receives it and to tell a
  passed-on cost or a government fee from a fee, in the transactions
  specification first; and the follow-up revised with the diagrams that
  set periods apart from single days, the default run asked, and
  government bodies named in its table.
- **The register keeps itself short** (FS-1235): an open row over 2,000
  characters fails the check, and `node tools/register.js trim FS-…`
  moves its earlier dated notes to review/history/, leaving the row's
  references and where it stands. Close a row once it is settled and
  carried out. 37 finished rows were closed on 23 November; REVIEW.md is
  about 120 KB of its 200.
- **The pricing session keeps** FS-1185, FS-1202, FS-1203 and everything
  on Flex Money; leave those documents alone.

**For the documents session** (formerly "the pricing session"):

- **What leaves Dibon takes one path** (design-system §7, "What leaves
  Dibon"; FS-1234, FS-1235): words in Markdown in git; facts checked (the
  "facts", "portfolio" and "notes" checks); a review recorded against its
  sources (`node tools/issue.js reviewed`, with the number, version and
  reviewer); a copy built only from main, stamped with its commit,
  kept read-only in the party's issued/ folder with its fingerprint; its
  sending logged with who sent it. The builders: the portfolio (also
  `--edition sheet`, the product sheets, a draft), the bank channel
  proposal, briefs (design/system/brief.js), decks (a Markdown copy read
  by design/system/deck.ps1), the Word builders; and `issue.js keep`,
  `holders`, `waiting` and `stamp`. A merge is followed by a docs release
  when notes "for: everyone" wait: none has been cut since 15 October, so
  portfolio v1.2 and v1.3 have not reached the release notes
  (`node tools/cut.js docs`, his).
- **Liquid** (FS-1237, partners PT-01): the hosting brief
  DC-FS-LT-HST-002 v1.1 and the overview v1.3, both named for Liquid,
  sent by him on 25 November at 10:22 to two of its people (their roles
  to confirm; names on the CRM opportunity), copied to Jimmy, Lillian,
  Allan, Gibeon and Betty (DR-090, DR-091). Liquid has replaced Azure
  Stack with OpenStack (DR-092, FS-1243). Its answers to our follow-up
  (DR-093): two Kenyan sites over 400 km apart, Nairobi and Mombasa (being
  brought up); our own hardening and tools in our tenant; prices a month,
  servers near Azure's list, a fifth under the floor's assumption. Its
  object storage at USD 0.25 a GB is taken, on his word, as a misquote:
  the floor keeps its assumption until Liquid answers. **Our second reply
  went at 17:52 on 25 November**, its questions in five groups
  (technical, service levels, security and assurance, commercial,
  legal), the meeting not asked a third time; whether to ask again waits
  on its answer. LQ-66 asks about access from outside Kenya and locked
  records. All in docs/outreach/liquid-partner-request.md.
- **NBK** (FS-1244): someone in its SME banking (a role to do with user
  experience, to confirm) was shown the deck DC-FS-DK-MTG-003 and the
  full portfolio on 25 November, and he sent both that evening at 18:33,
  copied to Jimmy and Carol (DR-094, DR-095). The deck was issued at 1.0
  on his review alone; the team's read is to come. NBK is owned by Access
  Bank since May 2025, a merger with Access Bank Kenya planned. The next
  step proposed: a working session with SME banking and digital.
- **Pricing models** (FS-1245): a proposal in
  docs/reviews/pricing-models-2026-11-26.md, waiting on his decision: a
  fixed fee by tier at the floor, stepping up; a variable part per unit
  of what each kind of institution earns from, stepping down; exceptions
  our desk works charged as work. Flex Money about KES 1.6 million a
  month warm; for a lender like Roan Capital the fixed fee is the price.
- **Co-hosting is decided** (FS-1239): smaller institutions of one kind
  share a cluster, three to five to it; a larger one, and every
  deposit-taker, has its own (his word). Each keeps its own instance:
  databases, Keycloak, OpenBao, backups. Six criteria in architecture §9;
  the build session's test of what is shared, there too, is proposed;
  LQ-64 asks whether a regulator's audit reaches a shared cluster.
- **The legal questions** are in eight sittings for counsel, most urgent
  first (legal-questions.md, "For counsel, by sitting"); a check keeps
  every open one in exactly one. **LQ-52 is for a call with counsel
  now:** Flex Money's NDA asks notice of an incident within 72 hours.
- **The register's other news** (FS-1235): prospects in customers.md
  (SBM Bank, HFCB); customer pages for Onit Bank, NBK and Standard
  Investment Bank; capital and liquidity on the law cards LR-04, LR-07,
  LR-09 and LR-33, and by rulebook in the treasury module (FS-1173).
- **The logo** (FS-1241): the documents' script "Dibon" traced into
  design/brand/dibon_logo_white.svg; every builder uses it, and the PNG
  for Word and PowerPoint is re-rendered at 3000 px.
- **Waiting on his word:** HFCB's recipient's role; SBM Bank's portfolio
  v1.2 sending and whether its slides were sent; who presented Flex
  Money's deck; Liquid's recipients' roles; NBK's contact's role; the
  pricing models (FS-1245); the investor follow-up to Roan Capital
  (FS-1230); the shelf in Odoo; the docs release.

- **Flex Money, after the meeting of 18 November** (FS-1225; FS-1220 and
  FS-1221 closed). It went well and ran out of time; our deck and the
  portfolio were not gone through. No pilot: our team drafts a scope,
  Flex Money adds to it, it goes to the directors with the commercials
  apart, and they decide. Their concern is partners who send no
  statements. The papers are in clients/flex-money/ (meeting-2026-11-18/, issued/, originals/),
  outside git: our team's debrief, Flex Money's own review deck, and the
  deck as presented, which is the copy of record for DC-FS-DK-MTG-002
  v1.0. **The deck is not corrected** (his word): they have what was
  presented, and updates follow. Flex Money's deck asks eight things,
  chiefly one set of numbers, reconciliation three ways with a daily
  proof of each partner's balance, FX and fees on every item, and a tie
  to QuickBooks; four gated steps, a price fixed for each and paid at
  its gate. **Waiting on his word:** a PDF of the slides as shown (the
  PowerPoint carries a hidden slide for our team and speaker's notes);
  a one-page tie of the numbers (369,691 compared is 320,680 matched
  and 49,011 unmatched, of which 32,405 wait for files and 16,606 are to
  review); a skeleton of the scope from the eight asks; the commercials.
- **The price** (FS-1202, FS-1203, FS-1212, FS-1214): the meeting heard
  the model without numbers, a platform fee and a fee per transaction.
  Proposed for the commercials: a fixed fee for each build phase, then
  the platform fee (KES 650,000 with a cold standby, 850,000 warm) and
  KES 3, 1.50 and 0.75 a remittance by band, quoted before tax (LQ-45).
  Still waiting: pooling small institutions, the standby model, Roan
  Capital's reference price and the light tier. Roan Capital's written
  rate is 0.9% a day (the build session's FS-1224), where the cost
  review's §7 works 1%: rework it when its answers are final. Treasury
  for Flex Money (FS-1210) waits too.
- **The MVP our team built for Flex Money** (FS-1221, closed): reviewed
  from outside and from his pictures. It runs at a cloud provider outside
  Kenya with Flex Money's real July files (LQ-52); he agreed they are
  told it will move. What our team owes it after the meeting is on the
  row: HTTPS only, the sign-in service's name and its administration
  console, the value added across currencies, the trace's wording, the
  queue. Only its reconciliation screens work; the rest are sample data.
- **Replacing a customer's systems** (FS-1222, LQ-53): the teller and
  bureau system is a candidate after the branches step; the remittance
  system is integrated with, not replaced. Ask, do not offer.
- **The portfolio is v1.3**, issued 18 November (FS-1223, closed): Kapu
  Treasury the tenth product, marked as coming soon. A named copy went
  to HFCB, the bank's name since May 2026, by our commercial lead; the
  recipient's role is to confirm. clients/hfcb/, outside git, holds the
  copy, what its site and disclosures show, and a note on where to start.
  His review of v1.3 is recorded (23 November), so named copies build
  from main; Liquid's was the first. The next edit starts v1.4 as a
  draft. Flex Money's and SBM Bank's decks now have Markdown copies in
  their client folders for their next versions (Flex Money's figures are
  blanks for our team to fill; never read from the presented copy, LQ-47).
- **Our documents' names, numbers and comments** (FS-1226, FS-1227): the
  design system's §7 now says draft on the page and in the name, an
  issued file never edited, and a PDF for what leaves. **All colleagues
  will use GitHub** (his word). Settled on 19 November: drafts of the
  next version, one set of status words from the register's own (draft,
  internal, shared, agreed, issued, superseded, withdrawn), the shelf
  (Odoo Documents in Kenya, still to set up) and a fingerprinted Record
  for every copy that leaves. Settled on 19 November too: "one figure,
  one source" (principle 7), a check on document numbers, a deck template
  in design/system/, Flex Money's documents registered (DR-080 to
  DR-088) and one layout for a client's folder. **Waiting on his word:**
  the shelf's workspace in Odoo, to set up; the team's chat (FS-759).
- **Legal questions raised since the 14th:** LQ-47 to LQ-53, LQ-57, LQ-63
  and LQ-64 are this session's (LQ-52, real data on a server abroad;
  LQ-53, supplying the system a licensee transacts on; LQ-57, AI
  note-takers in customers' meetings; LQ-63, Microsoft 365 for
  institutions; LQ-64, a regulator's audit of a shared cluster); LQ-54
  to LQ-56, LQ-58 to LQ-62 and LQ-65 are the build session's.
- **For his diary:** a demonstration for another bank is planned for
  about 30 November, the day of Roan Capital's go-live.
- **GateKeepr's files** are in sources/gatekeepr/, outside git; his
  untracked RBA regulations PDF still waits to be filed (FS-1180).

**From 14 November and before:**

- **The business analysed** (FS-1194):
  docs/reviews/business-analysis-2026-11-14.md: PESTLE, Five Forces,
  VRIO and gap, SWOT as their summary, SOAR left for a workshop. The
  market hard at the centre and open at three edges; the lasting
  advantage a record in production; the banks' work funds the build;
  seven gaps. **Waiting on his word:** its seven judgements (§7), the
  first of them one reference before anything else, and holding new
  design until R1 is live.
- **Dibon's financials and team** (FS-1195): his budget, payroll, CVs,
  client references and price list are in
  `sources/dibon/financials and team/`, ignored by git. Never copy pay,
  tax, identity or bank details, or a contact's name, out of it: the
  documents carry its conclusions in aggregate only. From it:
  docs/market/messaging-prices.md (not docs/marketing/, which is for
  prospects); customers CU-06, unnamed because its name is on the
  protected list, and CU-07. **Waiting on his word:** the price list's
  date, VAT and owner, and which price a platform customer pays
  (FS-331); whether October's and November's statutory lines are paid;
  whether the two project invoices belong in customers.md; a budget and
  a thirteen-week forecast for the build.
- **The team's skills** (FS-1196):
  docs/service-management/team-skills.md, the team against the platform
  and a row for each member, "strong here" and "skills to acquire".
  Daniel's CV is under the name Emmanuel. **Open:** each person to
  confirm their row; CVs for Abel, Chan and Cage; a second person for
  each skill that rests on one.

- **Building starts** (FS-1192): the MVP on the public Azure sandbox,
  made-up data only, while Liquid is settled. Roan Capital's soft launch
  on 30 November with real borrowers needs a site in Kenya by then or
  counsel's answer to LQ-46. **The hackathons** (FS-1193):
  docs/delivery/client-cycle.md, each client's six stages, its
  configuration pack, the environments, four hackathons; squads and the
  board in ways-of-working §1, §4. **Open:** the hackathons' dates, the
  pack's schema, how long a demo lives; each member to confirm a squad.
- **Kapu Treasury** (FS-1164 to FS-1182): docs/modules/treasury.md. Books
  of its own money and of money held for others, never mixed; rulebooks
  as data (TR-14 to TR-17); packages for every kind of customer, from a
  remittance operator or forex bureau to a microfinance bank, a Sacco, a
  fund manager and a bank; TR-01 in phase 1, the rest later.
  **Waiting:** the Flex Money treasury team's notes (FS-1169); the RBA's,
  CMA's and CBK's documents he will provide (FS-1180), then his untracked
  RBA regulations PDF filed with them and the rulebooks' values filled;
  law cards for the capital and liquidity rules (FS-1173); a module of
  its own when R2's scope is set.
- **Kapu Business** (FS-1183, FS-1186): SME Recon, treasury's Business
  package, the gateway and the business suite sold as one;
  docs/products/briefs/kapu-business.md. **Waiting:** its external
  version (FS-1174); LQ-42.
- **One writer per kind of account** (FS-1184): loans by the lending
  service, deposits and shares by the deposits service, the institution's
  own accounts by treasury, enforced by the core adapter. **The
  architecture reviewed** (docs/reviews/architecture-2026-11-11.md, A1 to
  A16 applied, FS-1187) and six diagrams brought up to it (FS-1188,
  FS-1189).
- **The transaction model** (FS-1119 to FS-1166): docs/specs/transactions.md,
  its dictionary docs/transaction-fields.md (TF-01 to TF-73), and in
  `code/transactions/` the schemas, 23 rules and the worked transactions,
  held together by the "transactions" check. **Waiting on his word:**
  transactions §12 (exchange rates' source; investments with a fund's
  administrator); LQ-37, LQ-38 for counsel.
- **The rails spec** (FS-1155 to FS-1162, FS-1167): docs/specs/rails.md,
  fifteen rules; RL-02, RL-11 and RL-22 in R1. **Waiting on his word:**
  rails §13 (each operator's number check; each rail's callback proof,
  FS-209; field limits); Safaricom's SIM-swap query for us as an
  authorised partner (FS-386).
- **The reader's template** is design/reader/ (FS-1165): its frame and
  styles, read by tools/site.js on every rebuild.
- **Roan Capital's CBK pack:** its answers recorded and the documents
  rebuilt (FS-1132 to FS-1148), by the "Roan Capital docs review"
  session; its rows say what is left.
- **Two sessions at once** until 12 November: "Back-office spec: multiple
  ERP versions" worked in this same checkout and has ended; its last
  commit was FS-1190. Ids were agreed by message, and each committed only
  its own lines of REVIEW.md, one after the other.

**Carried from 5 November** (check each against the Roan Capital
session's rows, FS-1132 to FS-1148, which may have settled some):

- **Decided on 5 November:** every rail and every bank, both ways
  (FS-1108, FS-1109); WhatsApp out of R1 (FS-1110); Dibon the SMS
  provider under its PRSP licence (FS-1111); M-Pesa payouts proposed to
  Roan Capital (FS-1113); Tende Pay not for now, perhaps a competitor
  (FS-1115).
- **The services agreement** (being finalised; CBK receives it, reg
  6(2)): it should carry the exit schedule (Roan Capital's deployment
  §11), approval pack items 11 to 14 (CBK's access, reg 31(5)), the
  processor terms the policies promise, and that a site's loss sits
  outside the 99.9% (FS-1112, FS-1114, FS-1116). Roan Capital also owes
  CBK thirty days' notice of the outsourcing (reg 31(3)).
- **Soft launch 30 November,** Roan Capital's current process run beside
  it for about a month; field visits by the browser route (FS-1106);
  its first website, built by Dibon (FS-1105).
- **The hackathon (MVP day) moved to Friday 6 November.** Its outcomes
  then close FS-928 to FS-930 and FS-938 to FS-951, and the MVP day page
  is archived; **the release waits for that** (FS-1053, his word).
- **Prembly:** production tests this week, on the test plan (FS-1076);
  several identity providers, chained (FS-1077, FS-1078). Lillian's
  branch and row left as they are (his word).
- **From before:** the architecture README's item 5 (FS-1068); the
  settings baselines (FS-1037, FS-1050, FS-1060); waiting on his word,
  FS-935 and FS-367 (Critical), FS-1036, FS-1038, FS-1051, FS-1034,
  FS-1035, FS-1059; SBM Bank (FS-911 to FS-913, FS-920) and Lofty Corban
  (CU-05, FS-918).
- **On his machine:** Python is `py -I`, with no openpyxl: a workbook is
  read as a zip of XML; PDFs and Word files through pdf-parse (its
  `PDFParse` class) and mammoth in another local project's node_modules
  (E:/Agents/Claude/DialysisWater). A script with a regular expression is
  written with the Write tool, never a heredoc (traps). Poppler for scanned PDFs, unpacked outside the
  repository and not on PATH; confidential scans rendered inside their
  folder and deleted after. No LibreOffice: Word files are rendered to PDF
  through Word itself, closing only the Word it started. The docx package
  for the builders: DOCX_MODULE pointing at another local project's copy
  (E:/Agents/Claude/DialysisWater/node_modules/docx), set in the same
  call as the build. Roan Capital's diagrams are SVG, drawn by a script
  and shot to PNG with headless Edge.

## Generated

*Made by dibon session start and end, from the register and the branches: never edit it by hand.*

### Rows with Eric: Critical, High, and waiting on Eric's word (82 of 198)

| Row | Point | Criticality |
|---|---|---|
| FS-202 | IPRS access: does each institution hold its own agreement, or Dibon on their behalf? | Critical |
| FS-205 | Whether the tax authority's PIN check, the business registration service, and operators' name lookups are avai | Critical |
| FS-340 | Identity: consider verification partners such as Smile ID and MetaMap | Critical |
| FS-367 | Dibon should also register with the ODPC as a data controller, for its own staff and customer data. Registrati | Critical |
| FS-735 | Roan Capital's contracted phase 1 is narrower than our R1: origination, KYC capture and digital onboarding, ap | Critical, waiting |
| FS-736 | The emails speak of a platform shell and foundational setup under way, and the 3 Oct review found a prototype  | Critical |
| FS-935 | Roan Capital's vehicle recovery ladder (a reminder on day 25, recovery or sale between days 31 and 47) against | Critical |
| FS-1080 | CBK has asked Roan Capital to prepare and submit its policies and documents (CBK Bank Supervision Department's | Critical |
| FS-016 | Compliance one-pager pricing: "Kshs 500,000 / USD 386.97" is off by 10×. At the rate the same sheet uses for O | High |
| FS-049 | Odoo Sign is a simple electronic signature. Confirm which financial documents Kenyan law requires an advanced  | High |
| FS-127 | Ask Safaricom whether a third party may operate on a client's shortcode with the client's consent (delegated a | High |
| FS-209 | How each rail authenticates its callbacks: signatures, fixed source addresses, mutual TLS, or nothing. Where n | High |
| FS-279 | The undated compliance one-pager with the 10× pricing error (FS-016) should be withdrawn before this portfolio | High |
| FS-329 | Onboarding: IPRS covers Kenyan citizens only. How do Collect, Sacco and MFI onboard foreigners, refugees and c | High |
| FS-363 | Start the certification and licence applications as soon as possible | High |
| FS-564 | JN-03 findings: business-registry access (FS-205) blocks R1's business borrowers; statements from source (ID-1 | High, waiting |
| FS-690 | R1 binds each customer to their SIM (ID-12) and sends codes, signing links and M-Pesa disbursements to that nu | High, waiting |
| FS-748 | Which internal, client and third-party policies do we still need? | High |
| FS-786 | Is the virtual-accounts question an opportunity for us to run our core, for institutions without a capable pla | High, waiting |
| FS-796 | Continue with the companion design for Roan Capital | High |
| FS-812 | FS-807: agreed. Back to the draft product document: if it does not sit in the documentation, how will the deve | High, waiting |
| FS-893 | Permissions: who can join what, see what and do what, and who decides that: the PM, CTIO and CEO, or the team? | High |
| FS-898 | Delegation: how do we cover someone on leave (approvals, rows, merges, Claude's word)? | High |
| FS-908 | How do we test all of this on GitHub: the words, the board, join, conflicts, and the GitHub settings? | High, waiting |
| FS-912 | For the meeting in person: what Dibon needs from SBM, and pricing and feasibility | High, waiting |
| FS-916 | Lofty Corban's regulators are CMA, RBA and IRA, none of whose laws our law register holds: which to read first | High |
| FS-920 | SBM: what we promised in the meeting. A diagram of how data is handled (asked for), the documentation on how w | High |
| FS-928 | Coordinating the MVP day and after: dependencies, the critical path, everyone with their own Claude and GitHub | High |
| FS-929 | Work in the cloud, for visibility: each person deploys their components on Azure to test and check configurati | High |
| FS-930 | Use GitHub's board (Projects) as part of the set-up, for the MVP day and after | High, waiting |
| FS-934 | Roan Capital's three products, as locked on 21 October: Biashara (unsecured, KES 3,000 to 100,000, 14 or 30 da | High |
| FS-950 | MVP day (Friday 6 November), Eric: The day's authority: decisions, reviews, merges, and a mock change advisory | High |
| FS-992 | A wallet product brings millions of accounts, tiny loans and savings round the clock: Fineract and the lending | High |
| FS-1035 | Dibon's own Odoo is hosted on odoo.sh: how do we reconcile that with our design (rule 10: client material in D | High, waiting |
| FS-1036 | Decide: each institution's production instance on a Kubernetes cluster of its own, a namespace per zone inside | High, waiting |
| FS-1038 | Decide how each site's OpenBao unseals: a key held at the site, as deployment §2 says for site B, or automatic | High, waiting |
| FS-1051 | platform-security SE-08 says the databases are encrypted at rest by "PostgreSQL with transparent data encrypti | High |
| FS-1059 | Decide how the apps are built: their framework, whose name is in the app store, and the channel API's backend | High, waiting |
| FS-1063 | Roan Capital's people: three staff, its CEO and two loan officers, the CEO the platform's administrator; and t | High, waiting |
| FS-1065 | After an outage, hold every payout that was waiting until the institution has entered its hand payouts and the | High |
| FS-1069 | "I can't find info on the collateral register" | High |
| FS-1075 | Prembly: a Postman collection from Lillian, and Prembly's Kenya brochure, added to sources/confidential/prembl | High |
| FS-1076 | A test plan for Prembly in production this week; and Smile ID's online documentation reviewed, to compare with | High |
| FS-1084 | Investor funds and a read-only investor portal for Roan Capital: capital locked for set periods (24 months, sa | High |
| FS-1089 | A standard for how fast security issues are fixed, and how long logs are kept, to include in the ICT policy | High |
| FS-1090 | The security fix times in plain words, with examples; does the architecture already include Azure Firewall; do | High |
| FS-1105 | Include delivering Roan Capital's website | High |
| FS-1135 | Roan Capital asks for the definitions of the cooling-off period (its credit policy, A.6) and of the grace peri | High |
| FS-1169 | Treasury, which Flex Money has spoken of as a department: what it is, what it does, and how we handle it for e | High |
| FS-1178 | Applying for Android Enterprise device management: why we are applying, and whether Dibon manages phones itsel | High |
| FS-1185 | Pricing, reopened (FS-024 parked it): what options can we explore? Eric's two models: 1% of the transaction am | High |
| FS-1190 | Review all our assumptions about market data, such as sizing, and all our pricing | High |
| FS-1194 | Run a business analysis on this project: SWOT, PESTLE, Porter's Five Forces, VRIO, SOAR and gap; which make se | High |
| FS-1195 | Dibon's financials and team added to sources/dibon: the 2026 budget, the payroll, the team's CVs, client refer | High |
| FS-1196 | The team's skills: at team level against what the platform is built on, and for each member "strong here" and  | High |
| FS-1201 | What was first built for Flex Money is a prototype, which will be absorbed into the larger platform | High |
| FS-1202 | With the 0.1% model, what do our revenues look like for Flex Money? | High, waiting |
| FS-1204 | Review the four Markdown files in sources/dibon (STANDARDS, DESIGN_STANDARD, ENGINEERING_STANDARD, OBLIGATIONS | High |
| FS-1205 | Review clients/flex-money/docs/email_excerpt_sep.txt for additional context | High |
| FS-1207 | The build session should write the standards it needs | High |
| FS-1210 | What can we add for treasury as it relates to Flex Money? | High, waiting |
| FS-1212 | Estimate the floor: Liquid's pricing taken as public Azure in the South Africa region plus 25%; the team's sal | High |
| FS-1214 | If a company like Roan Capital is working with about KES 5 million of capital, how does it fit into this prici | High |
| FS-1219 | Keycloak on the trial cluster: how it runs and how it is reached | High |
| FS-1224 | A review of the Roan Capital documents in its updates folder: its answers on the Biashara questionnaire, our c | High |
| FS-1225 | The notes from after the virtual meeting with Flex Money are in the client's folder (meetings, 18 November 202 | High |
| FS-1228 | How a loan's periods are told apart from its other dates on its diagrams; what Roan Capital's "default run" is | High |
| FS-1230 | Roan Capital's answers to the investor terms questionnaire | High |
| FS-1233 | What the evolution of Roan Capital's products teaches for flexible product design, our product models and our  | High |
| FS-1234 | HFCB's portfolio was first drafted without Treasury, added only after his review: how do we make sure what we  | High |
| FS-1236 | Fineract on the trial cluster: how it runs, how it is reached and how staff sign in | High |
| FS-1237 | Meeting Liquid: what should we share with it beforehand? Liquid, as a Microsoft partner, to host Microsoft 365 | High |
| FS-1238 | Odoo on the trial cluster: how it runs, how it is reached and how staff sign in | High |
| FS-1240 | Co-hosting rehearsed on the trial: Roan Capital in a namespace of its own | High |
| FS-1242 | Devices and access: managed company devices, own devices, a virtual desktop in Kenya, and access by device and | High |
| FS-819 | Do we store, for instance, all M-Pesa transactions in the companion? In the same database as Fineract? | Medium, waiting |
| FS-820 | FS-791 is answered by FS-792, unless something is missing. FS-819's one copy of the M-Pesa records: is the gen | Medium, waiting |
| FS-821 | Seven years at the scale target is large: how do we store it, like AWS S3's storage classes, to keep costs dow | Medium, waiting |
| FS-919 | Lofty Corban's open question: following a customer's international transfer that has not yet arrived (an SLA,  | Medium, waiting |
| FS-927 | Duplicate transactions: two the same within a few seconds, as when a customer retries believing the first fail | Medium, waiting |
| FS-1034 | Dibon keeps its own books in QuickBooks: port them to Odoo, and keep both for a time to learn what each can do | Medium, waiting |
| FS-513 | The Apr 2025 RFP notes asked for network devices (firewalls, switches) watched through SNMP and syslog, and fo | Low, waiting |

And 116 more, Medium or Low: the Board, filtered by name, or the Review page.

### Work started

None.

### Eric's Claude's work waiting

- `claude/emokaya/FS-1202-flex-money-pricing`: nothing saved yet; here now, 1 file unsaved

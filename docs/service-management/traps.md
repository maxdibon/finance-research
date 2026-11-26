---
id: traps
name: Traps — what has cost a session real time, and what to do instead
kind: guide
status: living
released: unreleased
owner: Chief Technology and Innovation Officer
classification: Internal
review_ids: [FS-1053, FS-1118, FS-1122, FS-1151, FS-1213, FS-1217, FS-1224, FS-1219, FS-1236, FS-1238]
last_reviewed: 2026-11-26
---

# Traps

What has cost a session real time in this repository, each with what to
do instead. Every session's Claude reads this before its first edit;
`dibon session start` hands it over with the handover. It was the
handoff's own section until it grew past the rest (FS-1053). **When
something costs you time, add it here in the same pass,** in a line or
two: the trap, then what to do.

- **Heredocs and `node -e` eat backslashes, backticks and quotes**: a lost
  `\d` once made the check report every problem at line 0. Write any
  script holding them with the file tool and run it.
- **Count every anchor and stop unless it matches once**; a replacement
  that matches nothing can still write somewhere (FS-779). **Load a file
  once per script**: two edits from the same original overwrite each
  other. **Normalise CRLF and LF** before matching.
- **A guard for a table's header can swallow a real row of the same
  name**, and **a blank line inside a Markdown table splits it**: compare
  row counts before and after.
- **PowerShell variable names ignore case** (`$w` is `$W`), and
  PowerShell 5.1 garbles non-ASCII in file names: find them by wildcard.
- **PowerShell 5.1 splits a here-string at its double quotes** when it
  passes it to git: a commit message quoting "a phrase" becomes stray
  pathspecs and nothing is committed. Write the message to a file and
  `git commit -F` it (FS-1111).
- **A register row tagged [decision] needs its entry in docs/decisions/,**
  in the file for its hundred; the first id of a new hundred needs the
  file and its row in docs/decisions.md's index (FS-1109).
- **An environment variable set for a builder** (DOCX_MODULE) must be set
  in the same PowerShell call as the build; a call chained after a
  failure never sets it, and the build fails on the missing package.
- **PowerShell 5.1's `Set-Content -Encoding utf8` writes a byte-order
  mark,** and the file tool keeps it when it rewrites the file: a commit
  message so written fails the commit-msg hook, its subject no longer
  starting "FS-". Write message files with the file tool from the start
  (FS-1122).
- **The phase-1 cap is full**; adding a capability trips scope,
  references, dependencies, customers and obligations at once.
- **A break test goes stale** when the design catches up with it: run the
  whole suite after any change to ids or relations. **A new spec touches
  six others** (used_by, Related lines, the end-of-day runner).
- **The portfolio overflows silently:** build with `--html-only` and run
  `design/portfolio-pdf/measure.js`; look at the printed pages, do not
  only measure them. It is public copy: no register ids, not even in
  notes.
- **Word over COM** can crash on closing: note the WINWORD processes
  before starting one, and close only your own. A document open in Word
  is locked: copy beside it, never over it.
- **The docx package cannot make Word form fields**: the builder swaps
  marker paragraphs for content controls after packing.
- **Nested backticks break the reader**: describe a fence marker in words.
- **A settled answer must be encoded in the same commit**, or the
  products check blocks it.
- **A protected name can hide in a folder name**: the names check reads
  every committed word, paths in tables included.
- **A script can match nothing and still print "ok":** a mangled pattern
  once marked no register rows at all. Check the result (count the rows
  changed), never the script's own word.
- **Writing the marker `[decision]` in a row's notes marks the row as a
  decision**, and the decisions check then wants an entry for it: say "as
  a decision" in prose.
- **Every commit subject starts with its register row** ("FS-123: …"), or
  Merge, Revert or Release: the commit-msg hook refuses others.
- **A register row has seven cells** (FS-882): Id, Raised by, Point,
  Status, Criticality, With (a first name from the team in
  ways-of-working §1, or "—" once closed), Notes. A script that adds or
  closes rows writes all seven.
- **Take the next FS id from the real register**,
  `node -e "console.log(require('./tools/register').nextId('.'))"`: the
  newest row may already be closed and in review/. Never from a sandbox
  or a practice copy, whose ids go nowhere.
- **After closing or reopening a row, run `node tools/register.js tidy`**,
  or the register check fails: closed rows live in review/, open rows in
  REVIEW.md. A closed row's later edits are in its review/ file.
- **Windows cannot rename across drives** (Downloads on C:, the
  repository on E:): copy, check the copy, then remove the source, as
  `tools/originals.js` does.
- **Never type a release into a document's `released:` line**: a new
  document says `unreleased` and the release stamps it. A diff that moves
  only that line is no change, to the reader's "changed since", to the
  history and to the reviewed check alike. The rule is written twice, in
  `tools/release.js` and in the reviewed check: change both together.
- **A throwaway clone for testing a tool gets no confidential files:**
  copying `sources/confidential/protected-names.txt` into one was refused,
  rightly. `tools/cut.js` and the history need none of it.
- **Run the full tests after a release,** not only the checks: a test
  that rebuilt the changelog from scratch failed from the release on,
  as the documents then named a release the fixture lacked (FS-861).
- **A throwaway clone tests what is committed in it, not your edits:**
  `git diff` leaves out new files (copy them in), and `dibon start`
  branches from the repository, which for a clone is the real
  repository; remove the clone's `origin` first.
- **The reader cannot italicise around a code span:** a line in
  asterisks holding a code span shows its asterisks. Write the path
  plainly inside emphasis.
- **The browser pane may not draw when it is hidden**, and a click or
  screenshot then times out: read the page with `find`, `get_page_text` or
  `javascript_tool` instead.
- **Subagents claim more than they did.** Check their work.
- **Headless Chrome will not overwrite a PDF,** nor one that is open: print
  to a fresh name, then move it into place (the portfolio's build and the
  SBM deck's print both do).
- **A pretend repository tests what is committed in it:** copy the guide
  and any new tool in, and `git add -A` them before the commit, or the
  words check or a missing module fails the test.
- **The register's ids are checked in tools/ too:** a test that invents
  an FS id fails review-ids; use a real one.
- **Angle brackets in a register row** are read as HTML: a branch
  pattern goes in backticks.
- **A reader tab opened from a file is a snapshot:** in the browser pane, a
  `file://` page never refreshes when the site is rebuilt, and looks as
  if today's work is missing. Use `preview_start` name `site` and its
  localhost address, and reload.
- **A merge does not rebuild the reader:** the hook runs on a commit, not
  on a merge, so after "merge and push" the reader may still be built from
  the last branch committed on. Run `node tools/site.js` on main.
- **Run the tests on a still tree:** a run that overlaps edits, commits or
  a branch switch reported 50 failures that a quiet rerun did not
  (FS-1028). The suite takes several minutes: start it, then leave the
  files alone.
- **Register ids have four digits past FS-999** (FS-1000): every tool reads
  `FS-\d{3,4}` and sorts by number; a new pattern must too.
- **A change to a product draft can break a products test** that finds
  its row by the old text: the test then edits nothing and fails. Run
  the products tests after changing a draft (FS-1044).
- **A product draft's notes do not reach its questionnaire:** only its
  items do. Fold anything agreed into the items, or the customer is
  asked again what they already told us (FS-1044).
- **The SBM deck is an artifact on claude.ai,** not a file here; its PDF
  is rebuilt locally into build/proposals/.
- **The repository's git user is the owner's:** a plain `git commit` puts
  Claude's work under his name. Commit as `git config --get dibon.claude`
  names, with `-c user.name=... -c user.email=...` on every commit, and
  check `git log --format=%an main..HEAD` before any merge. On 9 November
  six commits made after a context summary went in under his name and were
  rewritten before the push (FS-1151).
- **Two sessions on one register:** the register check fails on any gap in
  the FS, LQ or DR ids, so a session cannot hold an id in reserve. Agree
  each id by message before writing it, commit in id order, and
  fast-forward to the other session's commit before writing the next row;
  never merge a branch built on history that has since been rewritten
  (FS-1151).
- **The register at its size limit:** REVIEW.md holds every open row, and
  no Markdown file may pass 200 KB; long notes fill it. The check then
  refuses any new row, and one break test fails for everyone with
  nothing changed: it clones the committed register and adds two rows,
  so it reads what is committed, not your fix. Close each row that is
  settled and carried out, with a dated note, and run
  `node tools/register.js tidy`; keep notes short and let the page hold
  the detail. To prove the fix, commit it and run that test again
  (FS-1224).
- **Two sessions' messages cross:** a message reaches the other session
  only when its turn ends, so its commit can land between your
  fast-forward and your test run. Look at what its branch has that yours
  has not before every edit and again before the commit
  (`git log HEAD..<its branch>`). Tell it before a test run and ask it to
  hold its commits; a run on a tree that will not be the one committed
  proves nothing, so stop it and start again on the combined tree. Never
  replay or rewrite a commit the other session may already have taken
  (FS-1224).
- **OpenTofu's provider cache fails the markup check:** `tofu init` puts a
  `.terraform` folder beside the code; git ignores it, and the checks
  still read the provider's own changelogs there, each over 200 KB. Set
  `TF_DATA_DIR` to a folder outside the repository before `tofu init`
  (FS-1213).
- **The Azure CLI remembers an account whose sign-in has expired:** it
  still shows the subscription, and every real call then fails. A
  sign-in in the browser does not renew it; the person runs `az login`
  themselves. It also keeps a subscription's old name until
  `az account list --refresh` (FS-1213).
- **An apply cut by a dropped connection leaves things in Azure that
  OpenTofu has no record of:** the request arrived, its answer did not.
  Before applying again, compare `az resource list` for the group with
  `tofu state list`, bring each stray in with `tofu import`, and read the
  plan: it should then show only what is truly missing (FS-1217).
- **The trial times out from outside, though everything in it is
  well:** the cluster lets in one address, the owner's, and his internet
  provider gives him a new one from time to time. Check from inside
  first (run-command on the server, `curl --resolve` to the ingress);
  if that answers, read his current address from his own Azure sign-in
  (the `ipaddr` claim of `az account get-access-token`, decoded
  locally, never sent anywhere), put it in place of the old one in the
  cluster's settings file, which git ignores, and apply OpenTofu: the
  plan should change the firewall's rules and nothing else (FS-1219).
- **An account imported into Keycloak cannot open its own account page:**
  the sign-in works, code and all, then the page says "Something went
  wrong". An account made from a realm file holds only the roles listed
  on it; the realm's default roles, which let a person see and manage
  their own account, are not added. List `default-roles-<realm>` on every
  account in the file; for a realm already imported, assign it by hand
  under the account's Role mapping (FS-1219). To bring a changed realm file in, the owner removes the realm in Keycloak; then, once Flux has applied the file, delete the import's job (`kubectl delete job staff -n roan-capital`, the institution's namespace): the operator runs it again from the file. Check first that the import's resource in the cluster holds the change (`kubectl get keycloakrealmimport staff -n roan-capital -o yaml`): on 26 November the job was deleted 44 seconds before Flux applied the file, and the realm came back without Odoo's client (FS-1238).
- **Fineract 1.15 does not sign staff in through Keycloak alone, as
  shipped:** with its OIDC federation on it will not start without a
  password encoder and without one of its own schemes; with one on, that
  scheme takes every request and Keycloak's tokens are ignored (a
  browser's own password box, then "session expired"); its /userdetails
  is missing; and its OIDC chain never matches Jersey's paths (the
  screens spin at /callback). Our extension fills all four (finance-code
  services/fineract-extensions); 1.16.1 is no different. Spring Security's
  start-up log says which chains exist ("Will secure"), and Keycloak's
  stored events say how far a sign-in got (FS-1236).

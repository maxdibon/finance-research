---
id: engineering-standard
name: Engineering standard — how code is written, checked and allowed to change the design
kind: policy
status: draft
released: unreleased
owner: Chief Technology and Innovation Officer
classification: Internal
review_ids: [FS-1204, FS-1207]
last_reviewed: 2026-11-17
---

# Engineering standard

How code is written, checked and allowed to change the design, for
everyone who builds the platform, a person or a person's Claude
(FS-1207). The [rules](rules.md) say what we hold ourselves to with
customers' data and money; this page says how the code keeps to them.

It is written as the build meets the need for each rule, not ahead of
it: a rule is added in the change that first needs it, with what
enforces it named in the same change. Its first page, of 17 November
2026, holds what building the MVP's sandbox and cluster has already
needed. It starts from the review of GateKeepr's standards
([the review](../reviews/gatekeepr-standards-2026-11-14.md), FS-1204),
whose own numbers are given beside each rule taken from it.

**A draft, from the owner's own trial of the build:** he is testing the
build himself before the rest of the team is included, and has not yet
agreed this page. Until he does, it describes how the build session
works, binds nobody else, and changes nobody's role or work.

## 1 · The rule about rules

**A rule with no check is a paragraph** (the review's A1). Every rule
here names what enforces it, and is one of four kinds:

| Kind | What it means |
|---|---|
| **Enforced** | A machine refuses the change: a hook, a check, the pipeline, a policy in the cloud |
| **Ratcheted** | Known debt is counted. The count may not rise, and may not fall without the baseline being lowered on purpose (the review's A3) |
| **Tracked** | Wanted, and what will enforce it is named, but that is not built yet. Until it is, the rule rests on review |
| **Review** | A person checks, at the pull request. Said plainly, and treated as the weaker kind |

The rules left to review are the ones to watch. Each tracked rule names
what would move it to enforced; building that is work like any other,
with its register row.

**The code's pipeline** was written the same day and passed on its first
run: three jobs on every push and pull request, on GitHub's own runners,
which hold no secret of ours. It shows a failure; it does not yet stop a
merge. That is main's ruleset, in rule 7, which is the owner's to set.

## 2 · The rules

"Here" is the documents' repository, `finance`; "the code" is
`finance-code` ([the GitHub specification](../specs/github.md) §6).

| # | Rule | Enforced by | Kind |
|---|---|---|---|
| 1 | **Design is not decided in a code file** (the review's B2). When the code needs the design to change, the document changes first, here, by its own pull request; the code follows. A document is never edited to match what was built: the build stops and goes back | Review, at the pull request. To build: the check that reads a pull request's "Needs:" line (the GitHub specification §4.4) | Tracked |
| 2 | **Made-up data only, outside Kenya.** No customer's, borrower's or staff member's data in a repository, a test, or anything deployed on public Azure ([rules](rules.md), Dibon 1) | In the sandbox: one region only, by Azure's policy; every resource tagged as made-up data. Elsewhere, review | Review |
| 3 | **No secret in git.** A password, key or token in a commit is a defect, whoever's it is. What a run fills in (sign-in ids, addresses, state) is ignored by git. A secret the platform must hold lives in OpenBao ([rules](rules.md), Dibon 2); in the sandbox, in the state, in storage that has no keys and takes an Entra sign-in only | The ignore rules in both repositories. In the code: Gitleaks over the whole history, in its pipeline (platform security SE-12) | Enforced in the code's pipeline; it does not yet block a merge (rule 7) |
| 4 | **Everything is pinned.** A release, an image and a provider are named by their exact version, a provider by its lock file, which is committed. "Latest" is a defect: the machine rebuilt next month is the machine built today | The lock file, which OpenTofu refuses to run against if it disagrees. In the code: the pin check, in its pipeline, which refuses a module without its lock file, any setting given the value "latest", an action used by tag or branch, and an image with no tag | Enforced in the code's pipeline; it does not yet block a merge (rule 7) |
| 5 | **A new dependency is a decision** (the review's B6). It is named as one in the commit that brings it, with why. Anything that will run in production, or touch personal data, has its row in the [technology register](../architecture/technology.md) first, with its licence; nothing with a copyleft licence goes into what is shipped to a phone store | Review. The technology register's own rules, for what it lists | Review |
| 6 | **Code is formatted and valid before it is committed, and a plan is read before it is applied.** For OpenTofu: the format check, validate, then a plan, read by the person who says apply | The format check and validate, for every module, in the code's pipeline. That a plan was read stays with review | Enforced in the code's pipeline, for format and validity; review, for the plan |
| 7 | **Every commit names its register row,** in both repositories, and main changes only by the owner's merge ([ways of working](../service-management/ways-of-working.md) §6) | The commit hook, in both repositories, for the row. For main, here: by practice. To build: main's ruleset in the code's repository (the GitHub specification §4.2) | Tracked |
| 8 | **A check is proved by breaking it** (the review's A5). Each check is pointed at a deliberately broken case, where it must fire, and at a sound one, where it must stay quiet | Here: the break tests, run before every commit. In the code: its first check, the pin check, has its break tests, run in the pipeline before the check itself | Enforced, here and in the code |
| 9 | **What is applied is recorded where it runs, the same day.** A deployment's page says what was set, what was found, and what was measured; a figure that was estimated says so until it is measured | Review. The deployments' own check holds each page to its template | Review |
| 10 | **No direct clock** (the review's A4). Code never asks the system for the time; it asks a clock it is given, which a test can freeze. Interest, arrears days and the end-of-day run all turn on dates, and a lender rule that cannot be tested on a chosen date cannot be trusted | Applies from the first service. To choose with its language: a lint that refuses the system clock | Tracked |

## 3 · Not on this page yet

Each waits for the build to need it, or for the owner's word
(the review's §6):

- **An ordering of laws** (B1): which rule wins when two disagree, with
  speed last. The owner's to word; it belongs in the [rules](rules.md).
- **Who may read a name, what is held, and who is notified** (B3 to B5):
  each goes into the specification it changes.
- **A registry of outside standards with our drift from each** (B7), in
  platform security.
- **Proof for a decision's requirement** (B8): a test or a path in the
  code, named on the decision.
- **The phone book is never read** (A6), and the rules for the apps
  (the review's §3): with the apps' framework (FS-1059).
- **An enforcement register that counts itself** (A2): how many rules
  are of each kind, computed by a check and never typed. Until that
  check exists, the table above is the register, and nobody types its
  totals.

# Approvals: who may decide a step, and how

**Version 0.1.0** (FS-1233). The typed form of the approval engine's
rules on one decision ([approval-engine §4](../../docs/specs/approval-engine.md)):
the originator and the request's parties never decide; no one decides two
steps running; a member decides, or their named stand-in while they are
away; one person fills one place on a step; and a decision that moves
money needs a fresh step-up, then, once the institution's approvers have
registered their phones, a passkey on a registered phone that showed what
is approved. As with [lender rules](../lender-rules/README.md), these
files move to the engine's code repository when it is created, and are
read from it at a pinned version; until then this is the only copy.

| File | What it is |
|---|---|
| [decision.schema.json](decision.schema.json) | One case: the request, its open step (members, stand-ins, who decided the step before), the institution's setting, who is away, the votes already cast, and the decision arriving, in JSON Schema |
| [rules.js](rules.js) | The rules, tried in order; `refuse(case)` returns the first that refuses the decision, citing its rule, or null when the engine accepts it |
| [rules.examples.json](rules.examples.json) | Worked examples, AE1 to AE20, each valid against the schema and refused by the rule it names, or by none; every rule refuses at least one. The people are made up |

**Who reads them.** The docs' check (`node tools/check.js`,
"approvals") on every commit: the schema in the validator's subset; every
example valid and refused as it says; every rule with an example it
refuses. In the code: the approval engine's tests, before it records a
decision.

**What they leave out.** Resolving a request's chain (rule 1), refusing a
chain no one can fill (rule 4), counting a quorum to its end (rules 5 and
6), returns, withdrawals, reminders and escalation (rules 7 to 10), and
email links (§7) are the engine's own tests (§14), not this contract.

**The levels** are Keycloak's (settings/keycloak S11): `loa3` a one-time
code again, `loa4` a passkey on a registered phone (S36). The engine reads
`acr` and the age of the authentication from the token.

**Changing a rule** changes three things together: its rule in
approval-engine §4, its check here, and its examples.

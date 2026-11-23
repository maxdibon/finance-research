// Who may decide a step, and how (FS-1233): the approval engine's rules
// on one decision, as approval-engine §4 states them. Each is named,
// cites its rule, and has worked examples in rules.examples.json that any
// implementation must pass, ours (the docs' check) and the engine's.
//
// `refuse(c)` takes one case, in the shape of decision.schema.json: the
// request, its open step, the institution's setting, who is away, the
// votes already cast on the step, and the decision arriving. It returns
// the first rule that refuses the decision, as { id, source, message },
// or null when the engine accepts it. Rules are tried in order, so a
// case is refused by the rule a person would name first.

'use strict';

// A fresh step-up, no older than this (rule 12, RC-32).
const FRESH = 300;

const RULES = [
  {
    id: 'originator-never-decides',
    source: 'approval-engine rule 2 (RC-13, ID-26)',
    check: ({ request: r, decision: d }) => {
      if (d.actor === r.originator) return 'the originator decides no step of their own request';
      if (r.parties.includes(d.actor)) return 'a party to the request (the borrower, a guarantor, an officer of the business) decides none of it';
      return null;
    },
  },
  {
    id: 'not-two-steps-running',
    source: 'approval-engine rule 3 (MD-06)',
    check: ({ step: s, decision: d }) => (s.decided_previous_step.includes(d.actor)
      ? `${d.actor} decided step ${s.seq - 1}, and decides no step next to it` : null),
  },
  {
    id: 'eligible-or-standing-in',
    source: 'approval-engine rules 8 and 14',
    check: ({ step: s, absent, decision: d }) => {
      if (d.for === undefined) return s.eligible.includes(d.actor) ? null : `${d.actor} does not hold the step's role`;
      if (s.type !== 'quorum') return 'a stand-in decides only on a quorum step';
      if (!s.eligible.includes(d.for)) return `${d.for} is not a member of the step`;
      if (!(s.stand_ins || []).some((x) => x.member === d.for && x.stand_in === d.actor)) return `${d.actor} is not named to stand in for ${d.for}`;
      if (!absent.includes(d.for)) return `${d.for} is not recorded as away, so decides for themselves`;
      return null;
    },
  },
  {
    // A place on the step is a member's; whoever fills it first keeps it,
    // and may change their vote until the step closes (rule 6). One person
    // fills one place.
    id: 'one-person-one-place',
    source: 'approval-engine rules 3, 6 and 14',
    check: ({ votes, decision: d }) => {
      const place = d.for || d.actor;
      if (votes.some((v) => (v.for || v.actor) === place && v.actor !== d.actor)) return `${place}'s place on the step is already taken`;
      if (votes.some((v) => v.actor === d.actor && (v.for || v.actor) !== place)) return `${d.actor} has already decided on this step, for ${votes.find((v) => v.actor === d.actor).for || 'themselves'}`;
      return null;
    },
  },
  {
    id: 'step-up-for-money',
    source: 'approval-engine rule 12 (MD-10, AC-05); settings/keycloak S11, S12',
    check: ({ step: s, institution: i, decision: d }) => {
      if (!s.moves_money || i.devices_registered) return null;
      if (!['loa3', 'loa4'].includes(d.acr)) return `a decision that moves money needs a fresh step-up; this one is at ${d.acr}`;
      if (d.auth_age_seconds > FRESH) return `the step-up is ${d.auth_age_seconds} seconds old; at most ${FRESH}`;
      return null;
    },
  },
  {
    id: 'money-on-a-registered-device',
    source: 'approval-engine rule 15; settings/keycloak S36 (FS-1233)',
    check: ({ step: s, institution: i, request: r, decision: d }) => {
      if (!s.moves_money || !i.devices_registered) return null;
      if (d.acr !== 'loa4') return `a decision that moves money is confirmed with a passkey on a registered phone; this one is at ${d.acr}`;
      if (d.auth_age_seconds > FRESH) return `the passkey was used ${d.auth_age_seconds} seconds ago; at most ${FRESH}`;
      if (!d.device || d.device.registered !== true) return 'the phone is not one the institution has registered';
      if (d.device.shown_hash !== r.body_hash) return 'the phone showed something other than what is approved';
      return null;
    },
  },
];

function refuse(c) {
  for (const r of RULES) {
    const message = r.check(c);
    if (message) return { id: r.id, source: r.source, message };
  }
  return null;
}

module.exports = { RULES, refuse, FRESH };

// Rules across a product's terms (FS-825): what the schema cannot say.
// Each is named, cites its source, and has worked examples in
// rules.examples.json that any implementation must pass, ours (the docs'
// check) and the code's. A rule whose terms are missing, or still blank,
// is not applied: it waits for them.
//
// `product` maps each term's key to its value (the settled value, or
// what is proposed until then).

'use strict';

const has = (v) => v !== undefined && v !== null;
const DAYS = { day: 1, week: 7, month: 30 };

// Bands of one term by amount (FS-1233): sorted, each in order, none
// overlapping, none leaving a gap (amounts are whole shillings, so a band
// to 19999 is followed by one from 20000), and together covering the
// amount limits when they are known. A band where nothing applies is
// written as one, with an amount of 0 or the types that apply.
function bandProblems(label, bands, a) {
  const out = [];
  const s = [...bands].filter((b) => has(b.from) && has(b.to)).sort((x, y) => x.from - y.from);
  s.forEach((b, i) => {
    if (b.from > b.to) out.push(`${label}: a band from ${b.from} to ${b.to}`);
    if (i && b.from <= s[i - 1].to) out.push(`${label}: bands overlap at ${b.from}`);
    if (i && b.from > s[i - 1].to + 1) out.push(`${label}: nothing from ${s[i - 1].to + 1} to ${b.from - 1}`);
  });
  if (s.length && a && has(a.min) && s[0].from > a.min) out.push(`${label}: nothing from the minimum, ${a.min}, to ${s[0].from - 1}`);
  if (s.length && a && has(a.max) && s[s.length - 1].to < a.max) out.push(`${label}: nothing from ${s[s.length - 1].to + 1} to the maximum, ${a.max}`);
  return out;
}
const exactlyOne = (x, keys) => keys.filter((k) => has(x[k])).length === 1;

const RULES = [
  {
    id: 'amount-limits-in-order',
    source: 'product-versions §4, Amount limits',
    check: ({ amount_limits: a }) => (a && has(a.min) && has(a.max) && a.min > a.max
      ? `the minimum (${a.min}) is above the maximum (${a.max})` : null),
  },
  {
    id: 'term-lengths-in-order',
    source: 'product-versions §4, Term',
    check: ({ term: t }) => {
      if (!t) return null;
      if (has(t.min) && has(t.max) && t.min > t.max) return `the shortest term (${t.min}) is above the longest (${t.max})`;
      if (!has(t.allowed) && !(has(t.min) && has(t.max))) return 'neither a list of allowed terms nor a minimum and a maximum';
      return null;
    },
  },
  {
    id: 'instalments-fit-the-term',
    source: 'product-versions §4, Repayment frequency',
    check: ({ term: t, repayment_frequency: r }) => {
      if (!t || !r || !DAYS[r.every] || !DAYS[t.unit]) return null;
      const shortest = has(t.allowed) ? Math.min(...t.allowed) : t.min;
      if (!has(shortest)) return null;
      return shortest * DAYS[t.unit] < DAYS[r.every]
        ? `an instalment every ${r.every} does not fit a term of ${shortest} ${t.unit}(s)` : null;
    },
  },
  {
    id: 'one-price-per-fee',
    source: 'product-versions §4, Fees',
    check: ({ fees }) => {
      if (!Array.isArray(fees)) return null;
      const bad = fees.filter((f) => ['amount', 'percent', 'tiers'].filter((k) => has(f[k])).length !== 1);
      return bad.length ? `${bad.map((f) => f.name).join(', ')}: each fee needs exactly one of an amount, a percent or tiers` : null;
    },
  },
  {
    id: 'fee-tiers-within-limits',
    source: 'product-versions §4, Fees and Amount limits',
    check: ({ fees, amount_limits: a }) => {
      if (!Array.isArray(fees)) return null;
      const out = [];
      for (const f of fees.filter((x) => Array.isArray(x.tiers))) {
        const tiers = [...f.tiers].sort((x, y) => x.from - y.from);
        tiers.forEach((t, i) => {
          if (t.from > t.to) out.push(`${f.name}: a tier from ${t.from} to ${t.to}`);
          if (i && t.from <= tiers[i - 1].to) out.push(`${f.name}: tiers overlap at ${t.from}`);
          if (a && has(a.min) && has(a.max) && (t.from < a.min || t.to > a.max)) out.push(`${f.name}: a tier (${t.from} to ${t.to}) outside the amount limits (${a.min} to ${a.max})`);
        });
      }
      return out.length ? out.join('; ') : null;
    },
  },
  {
    id: 'no-early-repayment-charge',
    source: 'CBK lender regulations reg 56(3), (4); LQ-13',
    check: ({ fees }) => {
      if (!Array.isArray(fees)) return null;
      const bad = fees.filter((f) => /early|prepay|pre_pay|minimum_interest|settlement/.test(f.name || ''));
      return bad.length ? `${bad.map((f) => f.name).join(', ')}: a charge on early repayment is never a term` : null;
    },
  },
  {
    // 30 days for a loan contracted for 30 days or less, 90 for a longer
    // one; with no term yet, only what no term allows (over 90).
    id: 'default-period-within-reg-57',
    source: 'CBK NDTCP Regulations 2026 reg 57(1)',
    check: ({ default_period: d, term: t }) => {
      if (!d || !has(d.days_past_due)) return null;
      const longest = t && DAYS[t.unit] && (has(t.allowed) ? Math.max(...t.allowed) : t.max);
      const limit = !has(longest) ? 90 : longest * DAYS[t.unit] <= 30 ? 30 : 90;
      return d.days_past_due > limit
        ? `${d.days_past_due} days past due: reg 57(1) makes a loan ${has(longest) ? `of up to ${longest} ${t.unit}(s)` : 'of any term'} non-performing after ${limit} at the latest` : null;
    },
  },
  {
    id: 'default-interest-after-grace',
    source: 'product-versions §4, Grace and Default interest',
    check: ({ grace: g, default_interest: d }) => (g && d && has(g.days) && has(d.from_day_past_due) && d.from_day_past_due <= g.days
      ? `default interest from day ${d.from_day_past_due} falls inside ${g.days} days' grace` : null),
  },
  {
    id: 'excise-duty-on-fees',
    source: 'Excise Duty Act, First Schedule, Part II; LQ-14',
    check: ({ tax_on_fees: t, fees }) => {
      if (Array.isArray(fees) && fees.length && !t) return 'fees with no tax on fees: excise duty is due on them';
      if (t && has(t.excise_duty_percent) && t.excise_duty_percent !== 20) return `excise duty of ${t.excise_duty_percent}%; the Act sets 20%`;
      return null;
    },
  },
  {
    id: 'risk-class-range',
    source: 'product-versions §4, Rate by risk class; reg 59(2)(c)',
    check: ({ rate_by_risk_class: r }) => {
      if (!r || r.by_risk_class !== true) return null;
      if (r.range === undefined) return 'a rate by risk class with no range to publish';
      if (has(r.range) && has(r.range.min) && has(r.range.max) && r.range.min > r.range.max) return `the range runs from ${r.range.min} down to ${r.range.max}`;
      return null;
    },
  },
  {
    id: 'collection-ladder-in-order',
    source: 'product-versions §4, Collection ladder',
    check: ({ collection_ladder: c }) => {
      if (!c || !Array.isArray(c.stages)) return null;
      const out = [];
      c.stages.forEach((s, i) => {
        if (has(s.from) && has(s.to) && s.from > s.to) out.push(`${s.stage} runs from day ${s.from} to day ${s.to}`);
        const p = c.stages[i - 1];
        const same = i && (s.counted_from || c.counted_from) === (p.counted_from || c.counted_from);
        if (same && has(s.from) && has(p.from) && s.from < p.from) out.push(`${s.stage} starts before ${p.stage}`);
      });
      return out.length ? out.join('; ') : null;
    },
  },
  {
    id: 'third-party-payee-has-proof',
    source: 'product-versions §4, Payee (FS-989)',
    check: ({ payee: p }) => (p && p.to === 'third_party' && (!has(p.proof) || p.approved_list !== true)
      ? 'a third party is paid only against a proof, and only from an approved list' : null),
  },
  {
    id: 'credit-line-has-draw-term',
    source: 'product-versions §4, Facility (FS-989)',
    check: ({ facility: f }) => (f && f.kind === 'credit_line' && (!has(f.draw_term) || !has(f.renews))
      ? 'a credit line says how long each draw runs and when the limit renews' : null),
  },
  {
    id: 'till-share-has-a-share',
    source: 'product-versions §4, Repayment source (FS-989)',
    check: ({ repayment_source: r }) => (r && Array.isArray(r.sources) && r.sources.includes('till_share') && !has(r.till_share)
      ? 'repayment from till takings says what share of them' : null),
  },
  {
    id: 'auto-recovery-says-from-what',
    source: 'product-versions §4, Repayment source (FS-991)',
    check: ({ repayment_source: r }) => (r && Array.isArray(r.sources) && r.sources.includes('auto_recovery') && !has(r.recover_from)
      ? 'automatic recovery says what it recovers from: savings, the wallet, or both' : null),
  },
  {
    id: 'financed-goods-bought-from-someone',
    source: 'product-versions §4, Collateral (FS-989)',
    check: ({ collateral: c, payee: p }) => (c && Array.isArray(c.types) && c.types.includes('financed_goods') && !(p && p.to === 'third_party')
      ? 'goods financed as their own security are paid for to whoever sells them' : null),
  },
  {
    id: 'one-price-per-band',
    source: 'product-versions §4, Fees (FS-1233)',
    check: ({ fees }) => {
      if (!Array.isArray(fees)) return null;
      const bad = fees.filter((f) => Array.isArray(f.tiers) && f.tiers.some((b) => !exactlyOne(b, ['amount', 'percent'])));
      return bad.length ? `${bad.map((f) => f.name).join(', ')}: each band needs exactly one of an amount or a percent` : null;
    },
  },
  {
    id: 'bands-cover-the-range',
    source: 'product-versions §4, the rules across terms (FS-1233)',
    check: ({ fees, collateral: c, amount_limits: a }) => {
      const out = [];
      for (const f of (Array.isArray(fees) ? fees : []).filter((x) => Array.isArray(x.tiers))) out.push(...bandProblems(f.name, f.tiers, a).filter((m) => !/overlap|a band from/.test(m)));
      if (c && Array.isArray(c.bands)) out.push(...bandProblems('collateral', c.bands, a));
      return out.length ? out.join('; ') : null;
    },
  },
  {
    id: 'receivers-share-the-whole',
    source: 'product-versions §4, Fees; transactions rule 8 (FS-1233)',
    check: ({ fees }) => {
      if (!Array.isArray(fees)) return null;
      const bad = fees.filter((f) => Array.isArray(f.receivers) && f.receivers.every((r) => has(r.percent))
        && Math.abs(f.receivers.reduce((s, r) => s + r.percent, 0) - 100) > 1e-9);
      return bad.length ? `${bad.map((f) => f.name).join(', ')}: the receivers' shares do not add up to the whole fee` : null;
    },
  },
  {
    id: 'a-markup-is-not-at-cost',
    source: 'reg 59(2)(f), as we read it; LQ-62 (FS-1233)',
    check: ({ third_party_costs: c }) => {
      if (!c || !Array.isArray(c.items)) return null;
      const bad = c.items.filter((x) => x.kind === 'third_party_at_cost' && has(x.markup));
      return bad.length ? `${bad.map((x) => x.name).join(', ')}: a cost with a markup is not passed on at cost; it is a fee, inside the APR` : null;
    },
  },
  {
    id: 'a-quorum-or-a-count',
    source: 'product-versions §4, Approval chain; approval-engine rule 14 (FS-1233)',
    check: ({ approval_chain: c }) => {
      if (!c || !Array.isArray(c.stages)) return null;
      const bad = c.stages.filter((s) => has(s.quorum) && has(s.min_approvals));
      return bad.length ? `${bad.map((s) => s.role).join(', ')}: a stage gives a quorum or a number of approvals, not both` : null;
    },
  },
  {
    id: 'partner-economics-priced',
    source: 'product-versions §4, Partner; treasury TR-27 (FS-1233)',
    check: ({ partner: p }) => {
      if (!p || !Array.isArray(p.economics)) return null;
      const out = [];
      for (const e of p.economics) {
        if (!exactlyOne(e, ['amount', 'percent'])) out.push(`${e.name}: needs exactly one of an amount or a percent`);
        if (has(e.payer) && e.payer === e.payee) out.push(`${e.name}: paid by ${e.payer} to itself`);
        if (e.payer === 'borrower' || e.payee === 'borrower') out.push(`${e.name}: what the borrower pays is a fee, not the partner's economics`);
      }
      return out.length ? out.join('; ') : null;
    },
  },
  {
    id: 'cut-off-is-a-window',
    source: 'product-versions §4, Cut-off',
    check: ({ cut_off: c }) => (c && has(c.no_payout_from) && c.no_payout_from === c.to ? 'the cut-off starts and ends at the same time' : null),
  },
];

// Every rule's finding for a product, as { id, source, message }.
function apply(product) {
  return RULES.map((r) => ({ id: r.id, source: r.source, message: r.check(product) })).filter((x) => x.message);
}

module.exports = { RULES, apply };

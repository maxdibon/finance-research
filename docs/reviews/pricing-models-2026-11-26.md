---
id: pricing-models-2026-11-26
name: Pricing models by kind of institution — 26 November 2026
kind: review
status: draft
released: unreleased
owner: Chief Technology and Innovation Officer
classification: Internal
review_ids: [FS-1245, FS-1185, FS-1212, FS-1202, FS-1214]
last_reviewed: 2026-11-26
---

# Pricing models by kind of institution · 26 November 2026

**What this is:** the owner's direction of 26 November, written up: one
shape of price for every institution, with a part that follows what each
kind of institution earns from, in place of 0.1% of money moved for all
(FS-1185). It builds on the market and pricing review (11 November) and
the cost and floor review (16 November), and works the numbers for Flex
Money and Roan Capital. It is a proposal until the owner decides
(FS-1245).

**The short answer:** a fixed fee that steps up by tier, set at the
floor, so a quiet month never costs us money; a variable part per unit
of what the institution earns from, stepping down as it grows; work our
desk does on exceptions charged as work; and messages, identity checks
and rail charges passed through at cost. For Flex Money it gives about
KES 1.6 million a month on July's count, with a warm standby; for a
lender like Roan Capital the fixed fee is the price until its book is in
the tens of millions.

**The floor stands as it was:** Liquid's prices for servers are below
its assumption and its object storage price is taken as a misquote, so
the floor keeps public Azure's list plus 25% until Liquid answers
(FS-1212, FS-1243).

## 1 · Why one model does not fit all

0.1% of money moved fits neither customer we have priced. A lender like
Roan Capital moves little: at a KES 5 million book it would pay
KES 2,400 to 22,900 a month, a fortieth of the pooled floor at best
(cost and floor §7). A remittance operator like Flex Money moves a great
deal on a thin margin: KES 6 to 29 million a month at 0.1%, depending on
what is counted, out of scale with what it earns (FS-1202). Each kind of
institution earns from something different, and its price should follow
that.

## 2 · The shape: four parts

| Part | What it carries | How it moves |
|---|---|---|
| **Fixed fee, by tier** | The deployment, its standby, the regulator's audits and our assurance evidence, the run team's share, liability | Steps **up** by tier: the more an institution needs of us, the higher its tier |
| **Variable part** | Per unit of what the institution earns from (§3) | Steps **down** by band: its thousandth unit is never dearer than its first |
| **Exceptions worked by our desk** | Items that do not match and that our desk works for it, where it asks us to | A number included each month, a rate per exception beyond; none when its own staff work them |
| **Passed through** | Messages, identity checks, rail charges | At cost (FS-331) |

A one-off fee covers onboarding: migration, and integration with an
institution's own core where it has one. Support tiers, with their
response times and liability caps, are priced by what the institution
asks for.

**Why the variable part steps down, though larger institutions bring
more work and risk:** most of that work and risk comes once per
institution (its own cluster, a hot standby, its regulator's audits, its
integration, its liability), so it belongs in the tier. Our cost per
unit falls as volume grows; a rate that rose would penalise growth,
invite the largest volumes to go elsewhere or an institution to split
itself, and look worst in the procurements we most want to win. The
work that does rise per item, exceptions, is charged as work.

## 3 · The variable part: how it is chosen

**Two gates first:**

1. **Law and tax.** It must not make us a partner in the institution's
   income (a share of interest edges towards a stake, LQ-43), and its
   VAT treatment must be known (LQ-45).
2. **Counted by us.** From our own platform, checkable by both sides,
   without reading accounts or data we do not otherwise hold.

**Then weighed by:** whether it rises with what the institution earns;
whether it rises with what it costs us; whether both sides can predict
it; whether it penalises what we want (separate logins, reconciling
small items); whether it works from the smallest to the largest; whether
it is simple and comparable with the market; whether its unit can be
defined so that it cannot be gamed.

| Kind | Variable part | Runner-up | What decides it | To define |
|---|---|---|---|---|
| Lender or microfinance institution | Per active loan a month | A share of the book | A share of the book earns little on micro-loans; per loan follows both its income and our work | "Active" at the month's end; written-off loans |
| Transaction processor (remittance, payments) | Per transaction | A share of value moved | Thin margins put a share of value out of scale; each transaction is our matching | One remittance, or its pay-in and payout each; failed and reversed ones |
| Sacco | Per active member a year | Per account | Members drive its income and our work; a year's price fits its AGM | "Active": contributing in the last three or six months |
| Bank, as our customer | Per module, and transactions reconciled per channel | A flat licence | Banks budget by the year; transactions are our cost | Which channels count |
| Bank, as our channel (SME Recon) | Per active business a month | A flat fee per bank | Each business is a subscription and our support; the bank pays for take-up | "Active": a statement reconciled that month |
| Fund manager | A share of assets under management | Per investor account | Its own fees are a share of assets | Whether it may charge our fee to the scheme (LQ-44) |

## 4 · The tiers

The fixed fee is the floor for the institution's deployment, from the
cost and floor review, the run team shared by five institutions (KES a
month):

| Tier | For | Fixed fee |
|---|---|---|
| Light | Small lenders and credit-only Saccos, in pools of ten, a cold standby | About 200,000 (a design change: not every service twice) |
| Pooled | Three to five small institutions of one kind, warm standby | About 432,000 (344,000 cold) |
| Dedicated, reconciliation only | One institution's reconciliation on its own cluster | About 866,000 warm (615,000 cold) |
| Dedicated, full stack | A large lender or processor on its own cluster | About 982,000 warm (660,000 cold) |
| Deposit-taker | A bank or deposit-taking Sacco: its own cluster, a hot standby, an assurance package | From about 1.1 million, to be worked |

Banks and Saccos are quoted by the year, invoiced quarterly or monthly.

## 5 · Flex Money

Dedicated reconciliation, per remittance at KES 3 for the first 100,000
a month, KES 1.50 for the next 400,000 and KES 0.75 beyond (the bands
already proposed in cost and floor §6). KES thousand a month:

| Remittances a month | Variable | With a cold standby | With a warm standby | Per remittance, warm |
|---|---|---|---|---|
| 200,000 | 450 | 1,065 | 1,316 | KES 6.58 |
| 399,000 (July) | 749 | 1,364 | 1,615 | KES 4.05 |
| 600,000 | 975 | 1,590 | 1,841 | KES 3.07 |
| 1,000,000 | 1,275 | 1,890 | 2,141 | KES 2.14 |
| 2,000,000 | 2,025 | 2,640 | 2,891 | KES 1.45 |

**The same rates stepping up** (KES 0.75, 1.50, 3) would give 524 at
July's count, less than today, but 2,175 at a million and 5,175 at two
million: the price would rise fastest just as Flex Money grew.

**Exceptions, if our desk works them:** 1,000 a month included, KES 50
each beyond. At 1% of July's count unmatched, about KES 150,000 a month;
at 2%, about 349,000. The share unmatched is assumed: its own is in
neither the floor nor this review.

Its 0.1% readings, for comparison: KES 6 to 29 million a month.

## 6 · Roan Capital

Per active loan at KES 100 for the first 1,000, KES 60 for the next
9,000 and KES 30 beyond. Its loan sizes are not in our records, so the
average loan is assumed at KES 25,000 and its book is shown at several
sizes; income is the cost and floor review's upper bound, the 30-day
Biashara loan at 1% a day, fully lent with nobody defaulting (30% of the
book a month), with a lender earning 4% a month beside it. KES thousand
a month:

| Book | Active loans | Variable | Light tier total | Pooled tier total | Share of income, Roan's rates, light | Share of income, 4% a month, light | Same, pooled |
|---|---|---|---|---|---|---|---|
| 5 million | 200 | 20 | 220 | 452 | 14.7% | 110% | 226% |
| 20 million | 800 | 80 | 280 | 512 | 4.7% | 35% | 64% |
| 50 million | 2,000 | 160 | 360 | 592 | 2.4% | 18% | 30% |
| 100 million | 4,000 | 280 | 480 | 712 | 1.6% | 12% | 18% |
| 250 million | 10,000 | 640 | 840 | 1,072 | 1.1% | 8% | 11% |

**What it shows:**

- **The fixed fee is the price for small lenders.** At a KES 5 million
  book the variable part is KES 20,000 of 220,000.
- **Roan Capital's own rates carry the light tier** even at a small
  book: about 15% of its income at the upper bound, falling as its book
  grows. Its real income is below the bound, by defaults and by loans
  not fully lent.
- **A lender earning 4% a month cannot,** until its book is large: at a
  tenth of its income, it carries the light tier from a book of about
  KES 150 million, the pooled from about 276 million and its own cluster
  from about 473 million.
- **Today Roan Capital is a pool of one** on a warm standby of its own,
  whose cost is the dedicated figure. The proposal stands from the cost
  and floor review: price it as the first reference at what it can
  bear, the light tier's fee, the gap counted openly as the reference's
  cost, with a step-up in writing as its book grows; and build the light
  tier.

## 7 · What would settle it

1. **Liquid's answers** on terms, cores and storage classes, which move
   the tiers (FS-1243).
2. **Roan Capital's active loans and average loan,** from its first
   months live, in place of the assumed KES 25,000.
3. **Flex Money's share of unmatched items,** to set what is included.
4. **The light tier's design:** which services may run once for the
   smallest institutions.
5. **Three to five competitor prices** for the bands (market review,
   P8).
6. **The finance lead and counsel** on tax and law (LQ-43, LQ-44, LQ-45)
   before a price is quoted.

## 8 · What this replaces, once decided

FS-1185's single model, 0.1% of money moved for every institution, kept
only where an institution's own income is a share of value; the bands in
cost and floor §6 are kept for Flex Money. The competitor table's
"per institution" line (market review P3) is then updated.

---
id: cost-and-floor-2026-11-16
name: What an institution costs us a month, and the floor — 16 November 2026
kind: review
status: draft
released: unreleased
owner: Chief Technology and Innovation Officer
classification: Internal
review_ids: [FS-1212, FS-1211, FS-1190, FS-1214]
last_reviewed: 2026-11-17
---

# What an institution costs us a month, and the floor · 16 November 2026

**What this is:** the first worked estimate of what running one
institution costs Dibon a month, which the market review named as the
thing that sets a floor under any price (its "what would settle it",
item 1). It answers FS-1212 and replaces the round KES 250,000 used in
the first price for Flex Money, which was not worked from cost (FS-1211).

**It is an estimate, and four of its inputs are assumptions:** Liquid's
prices (taken, on the owner's word, as public Azure in South Africa
North plus 25%); the size of an instance (none has been sized:
architecture review A7); the share of the team's time that is running
rather than building; and the price of managed detection, which is not
in it at all. Each is marked below, with what would replace it.

**The short answer:** hosting, not people, sets the floor. A small
lender on a deployment of its own, with a warm standby, costs about
KES 740,000 a month to host before anyone is paid; the same lender in a
deployment shared by four costs about KES 265,000. With the run team
shared by five institutions, **the floor is about KES 430,000 to
510,000 a month for a pooled institution and about KES 800,000 to 1
million for one on its own.** KES 250,000 covered neither.

## 1 · The inputs

| Input | Value | From | Standing |
|---|---|---|---|
| Azure list prices, South Africa North | A 2-core server USD 0.127 an hour, an 8-core USD 0.508, an 8-core with 64 GB USD 0.672; premium disks USD 24 (128 GB) to USD 89 (512 GB) a month; object storage USD 0.022 a GB hot, 0.012 cool, 0.0045 cold; a VPN gateway USD 0.19 an hour; a basic firewall USD 0.395 an hour; data out USD 0.18 a GB | Microsoft's public price list, read 16 November 2026 | Known |
| Liquid's price | Azure's list price plus 25% | The owner, FS-1212 | **Assumed.** Liquid has not quoted (FS-032). Whether it offers a year's reservation, which takes about 38% off servers on Azure, is unknown |
| The shilling | KES 128 to the dollar | Flex Money's July files imply 127.85 | A planning rate |
| An engineer, a month | KES 200,000, loaded | Dibon's own pay in aggregate (FS-1195): the upper end of what we pay, the employer's statutory costs, and a share of the office | A planning rate, not anyone's pay |
| A desk role, a month | KES 90,000, loaded | The same, at the middle of what we pay | A planning rate |
| The office | About KES 20,000 a person a month | Dibon's 2026 budget, in aggregate | Known, roughly |
| The run team | Four engineers at half their time, two desk staff at three quarters, and an allowance for being on call: KES 580,000 a month | The operating model's rota; the split is Claude's | **Assumed.** In the first year the same people build |
| Staging and the fleet's tools | USD 1,500 a month on public Azure: KES 192,000 | Claude's estimate from the sandbox's shape | **Assumed** |
| Contingency | 10% | — | — |

**Not in the estimate:** managed detection and response (to be quoted
with Liquid, by machine); Odoo Enterprise licences (FS-529); messages
and identity checks, which pass through at cost; each go-live's
penetration test; certification; counsel.

## 2 · The size assumed

No instance has been sized, so these are the smallest shapes the specs'
own minimums allow (two of each service, three brokers, three secrets
nodes, each database a primary and a standby), memory deciding the
count of servers and one server spare.

| Deployment | Site A | Site B, warm standby |
|---|---|---|
| A lender's full stack, on its own | 3 control servers (2 cores), 4 workers (8 cores, 32 GB), 14 disks | 3 control servers, 2 workers for the database replicas |
| Pooled, 3 to 5 small institutions | 3 control servers, 4 to 6 workers (8 cores, 64 GB); each institution its own namespace, databases, keys and backups; the cluster, edge, event bus, secrets service and observability shared | 3 control servers, 2 workers |
| Reconciliation only, on its own | 3 control servers, 3 workers, larger database disks, a year of statement files | 3 control servers, 1 worker |

**The design's minimums make the smallest instance large.** Roan
Capital has three staff; its deployment as specified runs some fifty
containers on seven servers at one site. That is the price of an
isolated instance with no single point of failure, and it is why
pooling matters more than any other choice here.

## 3 · Hosting, for one institution, a month

KES thousand; Azure's list price plus 25%.

| Deployment | Cold standby | Warm standby | Hot standby | Warm, servers reserved a year |
|---|---|---|---|---|
| A lender's full stack, on its own | 446 | 738 | 886 | 568 |
| Pooled, 3 in a deployment | 190 | 308 | 377 | 236 |
| Pooled, 4 in a deployment | 170 | 264 | 336 | 203 |
| Pooled, 5 in a deployment | 158 | 238 | 312 | 183 |
| Reconciliation only, on its own | 405 | 633 | 780 | 508 |

The standby models are the architecture's own (deployment, "Availability
models"): cold is backups and a day to rebuild; warm is databases
replicating and four hours to return; hot is everything running twice.

## 4 · The floor, for one institution, a month

KES thousand: hosting with a warm standby, the run team and the fleet's
tools shared by N institutions, and 10%.

| Deployment | N = 2 | N = 3 | N = 5 | N = 5, cold standby | N = 5, warm, servers reserved |
|---|---|---|---|---|---|
| A lender's full stack, on its own | 1,236 | 1,095 | 982 | 660 | 795 |
| Pooled, 3 in a deployment | 763 | 622 | 509 | 379 | 429 |
| Pooled, 4 in a deployment | 715 | 573 | 460 | 357 | 393 |
| Pooled, 5 in a deployment | 686 | 545 | 432 | 344 | 371 |
| Reconciliation only, on its own | 1,121 | 979 | 866 | 615 | 729 |

People and the fleet's tools come to KES 386,000 an institution when two
share them, 257,000 at three and 154,000 at five. **This is cost, not
price:** a price floor adds a margin on top.

## 5 · The four choices

### Pooling: yes, for small institutions, three to five to a deployment

A pool cuts hosting by about two thirds. It keeps what the isolation
rule protects (FS-491): each institution has its own namespace,
databases, keys, backups and sign-in realm, and network rules that let
none reach another. It shares the cluster, its servers, the edge, the
event bus (each with its own topics and credentials), the secrets
service (each with its own keys) and observability.

What it costs: a fault or a compromise at the level of the cluster
reaches every institution in it; all are upgraded together; a busy
neighbour can slow the rest; and each institution's regulator must be
told it shares infrastructure. So: three to five to a pool; the same
kind of institution under the same regulator; never a bank; and any
institution may buy its way out to a deployment of its own. **This
changes a settled decision,** and is the owner's to make; it also
answers FS-1036.

### Standby: warm by default

Warm standby is what our recovery commitments already assume (four
hours for a site). In a pool of four it costs about KES 95,000 an
institution more than cold. Cold is worth offering by name, at a lower price, to an
institution that can wait a day, and suits a reconciliation-only
customer, where nothing stops paying if we are down. Hot is for banks,
priced apart.

### Support round the clock: an agent first, engineers on call

| What | Who | Cost a month |
|---|---|---|
| Every request answered and logged at any hour | The AI-first desk (operating model) | In the fleet's tools |
| Requests handled in working hours, Monday to Saturday | Two desk staff, as today | In the run team |
| Severity 1 at any hour | An engineer on call and a second behind them, a week at a time, from four engineers with the team lead as escalation | The allowance, KES 45,000, in the run team |
| Security watched round the clock | Managed detection and response, bought (platform security SE-13) | **To quote** |

A seat staffed round the clock takes five people: KES 450,000 a month
for a desk role, KES 1 million for an engineer. Not until a customer
pays for it. At five to ten institutions the rota needs six engineers,
in two lines, and a third desk role for weekends. What the law says of
hours on call is LQ-51.

### The floor: by deployment, and it belongs in the fixed part of a price

A price with a fixed part and a part that follows use should set the
fixed part at the floor, so that a quiet month never costs us money.

## 6 · What this means for Flex Money

Flex Money is too large to pool. A reconciliation-only deployment of
its own costs us about KES 615,000 a month with a cold standby and
KES 866,000 with a warm one, at five institutions. The first price had
KES 250,000 fixed and KES 1.4 million following use: the total covered
the cost, the fixed part did not. **Proposed:** a platform fee of
KES 650,000 with a cold standby (KES 850,000 warm), and remittances at
KES 3 for the first 100,000 a month, KES 1.50 for the next 400,000 and
KES 0.75 beyond: on July's count, about KES 1.4 million a month cold,
1.6 million warm. If Flex Money hosts it itself, hosting leaves the
fee, and the floor is the people: KES 154,000 to 386,000.

## 7 · A lender with KES 5 million of capital

Asked of a company like Roan Capital (FS-1214). At its own locked rates
(FS-934), with the capital fully lent and nobody defaulting, so an upper
bound:

| Product | Paid out a month | Interest a month | Moved, in and out | 0.1% of it |
|---|---|---|---|---|
| Biashara, 30 days, 1% a day | KES 5.0 million | KES 1.5 million | KES 11.5 million | KES 11,500 |
| Biashara, 14 days, 1% a day | KES 10.7 million | KES 1.5 million | KES 22.9 million | KES 22,900 |
| Motor vehicle, 6 months, 15% a month | KES 0.8 million | KES 0.75 million | KES 2.4 million | KES 2,400 |

**It does not fit as the model stands.** The share of money moved pays
a fortieth of the pooled floor at best; the pooled floor is a third to
two thirds of all such a lender earns; and until others join it the
first lender is a pool of one, costing the dedicated figure. The one
benchmark we hold, Musoni's listed price, is about KES 185,000 a month.

**A lighter tier** brings the floor within reach: a pool of ten small
lenders, a cold standby and half the memory each comes to about
KES 190,000 to 210,000 a month for one, and about KES 130,000 to 150,000
in pools serving twenty. It needs a design change: not every service
running twice for the smallest institutions.

**Where a lender begins to carry a floor,** if its platform may take a
tenth of its gross interest (an assumption): at Roan Capital's rates,
from about KES 7 to 13 million of capital for the light floor and
KES 15 to 30 million for the pooled one; for a lender earning 4% a
month, KES 50 million and KES 115 million. The share of money moved
equals the pooled floor only at about KES 460 million moved a month.

**Proposed:** Roan Capital priced as the first reference, at what it
can bear, the gap counted openly as the reference's cost, with a
written step-up as its capital grows (its investor funds, FS-1084);
the light tier designed for the lenders after it; small lenders priced
by tier, the share of money moved kept for institutions moving
hundreds of millions a month.

## 8 · What would replace the assumptions

1. **Liquid's quote,** for these three shapes at both sites, with and
   without a year's commitment, and its price for managed detection.
2. **A measured size:** the sandbox's real use of memory and processor
   under a day's made-up load, in place of the specs' minimums (A7).
3. **The run team's hours,** counted for a month once Roan Capital is
   live.
4. **Whether each service must run twice for the smallest institution:**
   the largest saving left, and a design question.

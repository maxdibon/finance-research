---
id: architecture-deployment
name: Architecture deployment — sites, the fleet, and what is central
kind: architecture
status: draft
released: 2026.10.15
owner: Solution architect
classification: Internal
review_ids: [FS-032, FS-359, FS-466, FS-491, FS-645, FS-649, FS-651, FS-655, FS-656, FS-657, FS-658, FS-659, FS-660, FS-691, FS-692, FS-693, FS-694, FS-701, FS-703, FS-775, FS-896, FS-1032, FS-1037, FS-1094, FS-1187, FS-1243, FS-1253]
last_reviewed: 2026-12-01
---

# Deployment: sites, the fleet, and what is central

Where instances run, what Dibon runs centrally, and how a site's loss is
survived (FS-649). The four deployment options and who holds access are
in [the README](README.md) §9; recovery objectives in platform-security
§3.

## 1 · Sites and the fleet

```
  +------------------------------------------+      +------------------------------------------+
  | SITE A                                   |      | SITE B                                   |
  | runs production                          |      | a second Kenyan site                     |
  | [liquid_azure_stack]                     |      | [liquid_or_second_provider]              |
  |                                          |----->|                                          |
  | per institution, isolated:               | copy | database replicas, a few minutes behind  |
  |   edge  |  services  |  data  |  bastion |      | backups: immutable and write-once        |
  |                                          |      | a clean rebuild from code (SE-23)        |
  | institution 1 . institution 2 . ...      |      |                                          |
  +------------------------------------------+      +------------------------------------------+
                        |                                                 |
                        |                                                 |
                        v                                                 v
  +------------------------------------------+      +------------------------------------------+
  | DIBON CENTRAL                            |      | OFFLINE                                  |
  | runs the fleet, never a ledger           |      | the last copy                            |
  | [kapu_service]                           |      | [offline_media]                          |
  |                                          |      |                                          |
  | engineers' Keycloak (hardware keys)      |      | one backup copy offline (SE-20)          |
  | fleet Grafana . GoAlert                  |      | backup keys split among five             |
  | GitHub runners . Flux . Harbor . Rekor   |      | holders, three to open (SE-21)           |
  +------------------------------------------+      +------------------------------------------+

  out of the country only by name: detection telemetry to the managed security service
  (SE-13); WhatsApp, Twilio and email platforms carry notifications and links only (§7)
  GitHub holds our code and workflow definitions, never customer data; runners stay in Kenya

  on an institution's premises: the same layout in its data centre, with its own second site
```

- **Site A** runs each institution's instance in its own namespace,
  divided into four zones: the edge (firewall and gateway), services,
  data, and the bastion through which people reach anything inside.
  Traffic between zones and services is denied unless allowed (SE-05).
- **Site B** is a second Kenyan site: database replicas a few minutes
  behind, immutable backups, and enough to rebuild an instance from code
  (SE-10, SE-22, SE-23). Losing site A loses at most 5 minutes of tier-1
  data and takes up to 4 hours to recover (platform-security §3).
- **Dibon central** runs the fleet, never a ledger: engineers' Keycloak,
  the fleet's Grafana and on-call, our GitHub runners in Kenya, Flux,
  Harbor, and the transparency log (FS-700, FS-701). It holds no institution's data; its loss stops changes
  and fleet views, not any institution's service.
- **Offline:** one backup copy offline, its keys opened only by three of
  five key holders (§4; SE-20, SE-21).
- **On an institution's premises:** the same layout, in its data centre
  and its second site, run by it or by Dibon (README §9).

**Open:** whether site B is Liquid's or a second provider's; Liquid is
not yet contracted (partners PT-01, FS-032).

## 2 · Availability models

**Within a site, every tier-1 component fails over by itself, in
seconds:** PostgreSQL through CloudNativePG (Apache-2.0) with a
synchronous standby, so a server's loss loses nothing; Kafka on three
brokers, each message held by three of them; OpenBao on three nodes,
its data in PostgreSQL (FS-693);
Keycloak and our services on two replicas or more (FS-655).

**Across sites, each institution chooses** (FS-651, FS-655):

| Model | The second site | RPO: data lost if site A is lost | RTO: back in | Tier 1 available, a month | Who decides to fail over | Suits |
|---|---|---|---|---|---|---|
| Cold standby | Backups and the code to rebuild; nothing running | At most 5 minutes: the WAL archive reaches site B at least every 5 minutes (SE-22) | About a day | 99.9%, a site disaster outside it | People | Small Saccos and lenders that can wait a day |
| **Warm standby (the default)** | Databases replicating; services deployed at zero, started on failover | At most 5 minutes | 4 hours | 99.9%, a site disaster outside it | People | Most institutions; what the recovery objectives in platform-security §3 assume |
| Hot standby | Everything at full size | At most 5 minutes | About 30 minutes | 99.9%, a site disaster inside it | The on-call engineer, from the runbook | Larger Saccos, banks |
| Hot, automatic | Everything at full size, and a small witness at a third location | At most 5 minutes; none if the sites are near enough to replicate synchronously | About 5 minutes | 99.95%, a site disaster inside it | Automatic: the witness keeps both sites from believing they are live | Banks that need it |

Every model keeps a server's loss inside the site: nothing lost, back in
minutes. RPO and RTO are for tier 1; tiers 2 and 3 have their own
(platform-security §3). 99.9% a month allows about 43 minutes down, so
a site's loss fits inside it only when recovery takes less: under hot
standby, not under cold or warm (§2, "Warm standby, the default, in
detail"). The figures are proposed until each contract sets them
(FS-692).

**Active-active only where it is safe.** Multi-writer PostgreSQL (pgEdge's
Spock, EDB Postgres Distributed) settles conflicting writes after the
fact, which a ledger cannot allow: two sites could accept the same money
twice. Consensus databases (YugabyteDB, CockroachDB) avoid conflicts but
need three sites, add a round trip between sites to every write, and are
not supported by Fineract or Keycloak. Kafka stretched across sites needs
three locations; MirrorMaker 2 copies asynchronously and suits hot
standby. Under cold and warm standby nothing is copied: the outboxes,
in the replicated databases, refill a fresh cluster (FS-694).
So:

| Runs in both sites at once | Has one writer, and fails over |
|---|---|
| The edge, DNS, stateless services, read-only copies for reports and insights, observability (each site watches the other); later, Keycloak, which supports multi-site where the database replicates synchronously between nearby sites | The ledger (Fineract), the approval engine's records, Kafka's writes, OpenBao |

**Why not a 5-minute recovery for everyone:** money does not stop when we
do. Collections land in the institution's own paybill whatever our state,
and are caught up from M-Pesa's records; payouts queue (safe mode,
SE-24). A server's loss, the common case, already recovers in seconds; a
site's loss is rare, and a team of four should not run the hardest kind
of database where its failure is a wrong balance.

**Commercially, availability is its own choice,** beside the deployment
option, the managed level and the support tier, as managed levels were
kept apart from support tiers (FS-360); each support tier may suggest a
default. Each model's recovery objectives go into the contract.

### Warm standby, the default, in detail

What runs where, how each store reaches site B, what we promise, and how
site B takes over (FS-691).

```
                 users, staff, approvers, borrowers; the rails' callbacks
                                         |
                     one name in DNS, pointing at the active site
                     |                                      :
                     v                                      v after failover
  +---------------------------------------------+    +---------------------------------------------+
  | SITE A                                      |    | SITE B                                      |
  | active: all traffic, the one writer         |    | warm standby: copies arriving, idle         |
  | [liquid_azure_stack]                        |    | [liquid_or_second_provider]                 |
  |                                             |    |                                             |
  | EDGE ................... in traffic         |    | EDGE ................... no traffic         |
  | SERVICES ............... full size          |    | SERVICES ............... at zero            |
  |   lending and deposits, approvals, lender   |    |   the same signed images; rails, the        |
  |   rules, rails, recon, messaging, identity  |    |   runner and every consumer off, so         |
  |   and the vault, the back-office gateway,   |    |   nothing pays or closes twice              |
  |   the Kapu Console, the end-of-day runner   |    |                                             |
  | KAPU CORE . ACCESS . ODOO .. full size      |    | KAPU CORE . ACCESS . ODOO .. at zero        |
  |                                             |    |                                             |
  | DATABASE  primary + synchronous standby  1  |--->| DATABASE  replica cluster, streaming     1  |
  | EVENT BUS  three brokers                 2  |    | EVENT BUS  none: built on failover       2  |
  | OPENBAO  three nodes, data in DATABASE   3  |    | OPENBAO  at zero, data in DATABASE       3  |
  | OBJECT STORAGE  the vault's files        4  |--->| OBJECT STORAGE  replicated, locked       4  |
  | OBSERVABILITY  watches A and B              |<-->| OBSERVABILITY  watches B and A              |
  +---------------------------------------------+    +---------------------------------------------+
                     |                                      |
                     +---- WAL archive, backups (SE-10) ---->+----> OFFLINE: the weekly copy (§3)
```

Site B holds every image and manifest site A runs, deployed by the same
GitOps, but **at zero**: only the stores receive. Anything that acts on
the world (rails, the end-of-day runner, Fineract's jobs, every Kafka
consumer) stays off until site B is promoted, so the two sites never both
pay, post or close the day. The edge runs in both; DNS sends traffic to
the active site only.

**How each store is copied:**

| # | Store | At site A | To site B | RPO | RTO | Kept within (SLO) | On failover |
|---|---|---|---|---|---|---|---|
| 1 | Databases: Fineract, every service's, Keycloak's, the approval engine's, Odoo's | CloudNativePG: a primary and a synchronous standby, so a server's loss loses nothing | A replica cluster streaming asynchronously, and every WAL segment archived to site B's object storage (SE-22) | 5 minutes | Minutes, to promote | Lag under 60 seconds; paged at 3 minutes, before the 5-minute objective is at risk | Promoted; the last transaction it applied marks the start of the loss window |
| 2 | Event bus | Three brokers, each message on three | Nothing: every service's outbox keeps each published event 7 days, in its database (1) | As its database | Minutes, to build a cluster from code | Outbox age under 5 minutes | A fresh cluster built from GitOps; the relays republish 7 days of events, and consumers skip any they have applied (event-bus-kafka §6, FS-694) |
| 3 | OpenBao | Three nodes, its data in PostgreSQL | With the databases (1) | As the databases | Minutes, then unsealed | As the databases | Started against the promoted database; unsealed with site B's own key, not the backup keys, which are for the offline copy (§4) (FS-693) |
| 4 | Object storage: the vault's files, Odoo's filestore | Ceph, Liquid's S3-compatible storage, or Azure Blob | Bucket replication, versioned and locked against deletion at site B | 15 minutes for the vault; 1 hour for Odoo's files (tier 2) | None: already there | Backlog under 15 minutes | Site B's buckets used |
| — | Images, manifests, configuration | Dibon central's registry and GitOps | Both sites pull the same signed images | — | Minutes | — | The active-site setting switched in GitOps |

**What we promise, and what we watch:**

| | Promise (SLA, in the contract) | Our own targets (SLO, in Grafana, RO-17) |
|---|---|---|
| Tier 1 available | 99.9% a month, measured at the edge (RC-35), outside agreed windows and a declared site disaster | 99.95% a month |
| A server lost | Nothing lost; back in minutes, automatically | Failover inside the site under 2 minutes |
| Site A lost | Tier 1: at most 5 minutes of data, back within 4 hours. Tier 2: 1 hour, 8 hours. Tier 3: 24 hours, 72 hours (platform-security §3) | Replication lag, snapshot age and backlog as above; back within 2 hours in drills |
| Payments in the loss window | Recovered from the rails' own records and matched again | Every one found within the first business day |
| Standby ready | Failover exercised with the institution twice a year | Checked daily, automatically: replicas healthy, images pullable, site B's addresses on every allowlist, DNS time-to-live 60 seconds; restores tested every quarter (SE-10) |

**A site's loss sits outside the 99.9%.** 99.9% a month allows about 43
minutes down; recovering a site takes up to 4 hours. Under warm standby
the contract measures a site disaster by its own objectives, not by the
monthly figure. An institution that needs a site's loss inside the 99.9%
chooses hot, automatic standby.

**Ready before go-live:** the rails' egress gateway at each site, every
call to a rail leaving through it (rails rule 11); site B's outbound
addresses registered with Safaricom and with each bank that allowlists
callers; M-Pesa callbacks
and bank endpoints addressed by name, never by site A's address; site B's
OpenBao unseal key held at site B; the runbook rehearsed once.

**Recovering from the loss of site A:**

| # | Step | Who |
|---|---|---|
| 1 | **Detect.** Site A fails its health checks from site B and from Dibon central; a severity 1 incident opens, on-call is paged by phone, and the institution is told (incident management) | Observability; on-call engineer |
| 2 | **Decide.** If site A will not be back within an hour, fail over; the decision is recorded with its time. Payouts are already paused by safe mode, while collections keep landing in the institution's own paybills (SE-24) | Incident manager, with the institution's contact |
| 3 | **Fence site A.** Make sure it cannot write: its traffic withdrawn at DNS and the provider's network, its workers stopped if it can be reached. Two writers are worse than an outage | On-call engineer |
| 4 | **Promote the stores at site B:** the databases, OpenBao's data with them; then OpenBao started and unsealed. Record the last applied point: that is the loss window | On-call engineer |
| 5 | **Start the services at site B** at full size, by switching the active site in GitOps: a fresh event bus first, refilled from the outboxes; consumers skip what they have applied | On-call engineer |
| 6 | **Switch traffic.** DNS to site B; callbacks follow the name | On-call engineer |
| 7 | **Check before reopening.** Smoke tests; for the loss window, M-Pesa's transactions pulled (rails RL-20) and bank statements matched; every queued payout checked against the rail's statement before release (FS-661); the day's close run if the failover crossed it | On-call engineer; the institution's accountant |
| 8 | **Reopen.** Safe mode lifted; the institution told; staff sign in again, since sessions do not survive | Incident manager |
| 9 | **Afterwards.** Site A rebuilt from code as the new standby (SE-23); a fail-back at a planned window, by the same steps; the incident's review | Engineering; incident manager |

**Settled** (FS-703): OpenBao has no replication between clusters (its
issue #38 is open), so its data lives in PostgreSQL, a backend its
documentation calls production ready (FS-693); site B runs no Kafka under
cold or warm standby (FS-694). **Open:** site B's provider (§1), needed before Roan Capital's go-live, since its contract takes warm standby (FS-775).

The steps are the [site failover runbook](../runbooks/site-failover.md);
each deployment's own continuity is its page in
[deployments](../deployments/README.md) (FS-1037).

## 3 · The offline copy

How the last copy is kept safe (FS-651; platform-security SE-20):

- **Encrypted before it leaves** the backup domain, with keys production
  never holds (§4); without three key holders the media is unreadable.
- **Written by the backup domain, never by production,** and connected
  only to be written or restored.
- **Kept in a third place,** away from both sites: a bank safe-deposit box
  or a secure storage provider.
- **Moved by two people,** in sealed, numbered bags, with a custody log
  both sign, and an entry in the access register (SE-26).
- **Each copy's hash** recorded in the audit chain when it is made
  (recon RO-24), and checked on restore.
- **A weekly copy,** keeping four weekly and twelve monthly copies
  (proposed); media past retention wiped and destroyed, with a
  certificate.
- **Separate for each institution,** with its own keys. On an
  institution's premises, the institution keeps its own offline copy.

## 4 · Unlocking a backup

**The recovery vault** (platform-security SE-21, FS-656 to FS-659): a
separate OpenBao, kept switched off and sealed, holding only the key that
wraps every backup's encryption key. It opens with **any three of five
shares** (Shamir's secret sharing), each share encrypted, as it is made,
to one holder's hardware security key and to their backup key. The
wrapping key never leaves the vault.

**The five holders:** the CTIO; two senior engineers; the compliance and
risk officer (until hired, the administrator); and one outside Dibon,
proposed to be the legal partner under a custody agreement, so the
company can still open its own backups if its people cannot. Each holds
their encrypted share as a file in the share register and as a printed
QR code in a sealed, numbered envelope in the safe; either is useless
without their hardware key and its PIN.

**The process:**

1. **A reason, recorded:** an incident, the quarterly restore test or the
   drill, as a ticket.
2. **The request:** the initiator, usually the on-call engineer, names the
   institution, the backup, the point in time and why.
3. **Approval:** two approvers other than the initiator, each signing with
   a hardware key or an authenticator code (FS-659). For an incident, the
   CTIO or deputy; if the restore replaces the institution's live data,
   also its named contact. For a test or drill, Dibon's approval, and the
   institution told.
4. **A clean environment,** built from code (SE-23); never production.
5. **The vault started there,** still sealed.
6. **Three holders, none of them the initiator,** each decrypt their own
   share on their own machine (hardware key in, PIN, touch) and enter it:
   in person at the station for tests and drills; through the bastion
   (SE-26) on a recorded call in an incident.
7. **The vault unseals on the third share,** unwraps that one backup's key
   for the restore, and nothing else.
8. **The restore checked:** the backup's hash against the audit chain;
   the trial balance; reconciliation against the rails.
9. **Promoted or destroyed:** live in an incident; destroyed after a test.
10. **The vault sealed and switched off** (one command).
11. **Recorded:** the vault's audit log (every share entered, the unseal,
    every key unwrapped, the seal) on write-once storage; the request
    record (initiator, approvers, the three holders, from where); the
    institution told.

| If | Then |
|---|---|
| A holder loses their hardware key | Their backup key opens the same share; the lost key is revoked |
| A holder leaves, or a share may be exposed | Three holders re-key the vault: five new shares for the new list; the old stop working |
| Our systems are down | The envelope, the holder's hardware key and an offline laptop suffice |
| Fewer than three holders reachable | No unlock; hence five holders and one outside Dibon |

**Not TOTP for shares** (FS-659): a time-based code proves possession to
a server that holds the same secret; it cannot decrypt anything, so the
shares would have to sit in one service that whoever controls it could
empty. TOTP may sign approvals; shares stay on hardware keys, with a
passphrase-encrypted share as the only fallback.

The unlock is practised as training: docs/training/key-holder.md.

## 5 · Who carries a hardware security key

| Who | Carries | Why |
|---|---|---|
| Every Dibon engineer with access to production or the `ops` realm | Two hardware keys: one in use, one registered backup | SE-26; the `ops` realm signs in by hardware key only (access-keycloak §3) |
| The five recovery key holders | Two hardware keys each, with OpenPGP, since their shares are encrypted to them | §4 |
| The institution's approvers and administrators | An authenticator app (R1), and a security key or a passkey on their phone | AC-16; step-up at the act (AC-05) |
| The institution's other staff | An authenticator app or a security key | Staff sign in at level 2 (access-keycloak §5) |
| Borrowers, guarantors, members | Nothing: a code from an authenticator app, or by SMS to their bound phone (FS-1094) | access-keycloak §3 |

**Which devices** (research on 2026-10-08; prices as listed that day):

| Device | What it does | In Kenya | Recommended for |
|---|---|---|---|
| **YubiKey 5C NFC** (Yubico) | FIDO2 and passkeys, OpenPGP, PIV, one-time codes; USB-C and NFC for phones | Stocked by Nairobi resellers; Twixt Technologies listed it at KSh 12,000, and the 5 NFC (USB-A) at KSh 9,500; others out of stock or dearer | **Engineers and key holders: the standard.** OpenPGP for the shares; NFC for phones |
| YubiKey 5 NFC | The same, USB-A | As above | Where machines have USB-A only |
| Nitrokey 3C NFC | FIDO2, OpenPGP; open-source firmware that can be updated | Imported from Germany | The alternative if YubiKey stock fails |
| YubiKey Security Key C NFC; Feitian ePass FIDO; Token2 PIN+ | FIDO2 and passkeys only, no OpenPGP | Yubico's from local resellers; the others imported | **Approvers and administrators** without a passkey-capable phone: cheaper, and they hold no shares |
| A passkey on the person's own phone | FIDO2, in the phone's secure hardware | Any recent Android or iPhone | **Approvers by default:** no device to buy |
| Biometric keys (YubiKey Bio) | FIDO2 by fingerprint, no OpenPGP | Listed by some resellers | Not for key holders |

Buy from an authorised reseller, keep each device's serial number in the
asset register, and register two per person before the first is needed.

## 6 · Scaling up and down

**Agreed by the owner on 1 December 2026 (FS-1253).** Work that computes grows
by adding copies; work that holds state has one owner and grows by a
bigger machine first (README §6). An institution's growth is its own
instance's; the business's growth is more instances and more clusters,
never one ever-larger system (FS-491, FS-1239).

| Part | Up | Down |
|---|---|---|
| Our services | More copies, automatically, on CPU and on requests a second, up to the namespace's quota | To their minimum, never below two for a tier-1 service |
| Fineract | Its own roles, kept apart: copies that serve reads, one that writes, and batch workers for the night's close. Readers and batch workers grow out; the writer grows up | Batch workers to none outside the close |
| Odoo | More workers in a copy first; a second copy once its files and sessions are in shared storage, not one machine's disk | — |
| Keycloak | More copies; it clusters by itself | Two |
| PostgreSQL | A bigger machine first; then a connection pooler (CloudNativePG's PgBouncer); then read copies for reports | Never by itself |
| The event bus | Partitions per topic, set ahead for the expected peak | Never by itself |
| Machines | Workers added by OpenTofu, with an alert at 70% of what the cluster has reserved; no managed autoscaler is assumed on Liquid's OpenStack | Workers removed after a quiet month, never on a slow day |

**What holds state needs storage that can move.** Each machine's own disk
(the trial's) ties a database or Odoo's files to that machine: nothing
stateful can fail over to another machine or spread out. Every site holds
them on network storage (Ceph through Rook, or the provider's own block
storage), decided with Liquid before anything real runs there.

**Production is never switched off.** Repayments arrive at every hour
(settings/fineract S07) and the night's close runs from 21:00; scaling
down means fewer copies of what computes, never fewer of what is needed
to answer at 03:00. The trial's working hours are the trial's alone.

**Sizes are measured, then set.** Each institution's namespace reports
its own use (quality, "sized and costed per institution"); small, medium
and large instances are drawn from what is measured, and each
deployment's §10 records its own.

**Institutions co-hosted together peak together.** Smaller lenders on one
cluster share month-ends and December, so a shared cluster is sized for
the sum of their peaks, not their average; each namespace's quota and a
priority class keep one's surge from starving another's. The pricing
floor carries that cost (FS-1212).

**Capacity is booked ahead.** How fast the provider adds machines, and
whether capacity can be taken for a season and given back, is asked of
Liquid; until it answers, an instance is sized for its peak month all
year.

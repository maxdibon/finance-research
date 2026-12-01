---
id: architecture-quality
name: Architecture — quality goals
kind: architecture
status: draft
released: 2026.10.15
owner: Solution architect
classification: Internal
review_ids: [FS-466, FS-588, FS-649, FS-653, FS-655, FS-660, FS-792, FS-1187, FS-1250]
last_reviewed: 2026-12-01
---

# Quality goals

What the architecture must achieve, measurably, and where each goal is
met (FS-649). A goal without a measure is a wish; each row says how it is
checked.

| Goal | Target | Where it is met | How it is measured |
|---|---|---|---|
| Availability | 99.9% a month for tier-1 services (Roan Capital, RC-35) | Replicas, a synchronous standby, rolling upgrades | Grafana SLOs (RO-17) |
| Recovery | For warm standby (the default; other models in [deployment](deployment.md) §2). Tier 1: no loss on a server's failure, at most 5 minutes on a site's; back in minutes for a server, automatically, or 4 hours for a site. Tier 2: 1 hour and 8. Tier 3: 24 and 72 | platform-security §3; SE-10, SE-20 to SE-25; [deployment](deployment.md) | A restore test each quarter; a ransomware drill twice a year |
| Money moves only as approved | No payout whose content differs from what was approved; no ledger change without an approved request | Content hash (rails RL-01, rails rule 3); one writer per kind of account, enforced by the core adapter (FS-1184); FS-588 | Nightly comparisons (approval-engine §9, access-keycloak §6); none unexplained |
| Every payment accounted for | Each rail event matched, in transit with a clear-by day, or in the exception queue; never silently dropped | RO-02, RO-04, RO-07 | Match rate and exception age (RO-17) |
| The night closes | By 03:00, or someone is phoned | [end-of-day-runner](../specs/end-of-day-runner.md) | Its own metrics and heartbeat |
| A repayment reaches the ledger | Within minutes of the rail's confirmation (5 minutes proposed) | [runtime](runtime.md) §2 | Time from rail event to posting, per payment |
| Callbacks answered | Within each rail's own timeout, set per rail at onboarding | rails | Callback latency per rail; the alert rules in observability-grafana §4 (FS-653) |
| Who acted is proven | Every act that moves money, approves or reveals a person re-authenticated at the act | AC-05, MD-10 | Every decision carries its step-up record |
| Evidence holds | Every state change a signed, hash-chained event | RO-23 to RO-25 | Chain verification |
| Data stays in Kenya | Except flows named in the module that sends them | [README](README.md) §9; [context](context.md) | The flows listed against the egress rules |
| Restricted data protected | Never in a log; encrypted field by field | SE-18, SE-27 | A test alert with an ID number is caught (observability G8) |
| Replaceable parts | Each component behind a versioned contract; upgrades without consumers changing | FS-584; [interfaces](interfaces.md) | A change tried in shadow before it takes over |
| Scale | Per instance: 25 million accounts; 10 million transactions a day, 2,000 a second at peak; the shadow ledger within 5 seconds of the master; the companion's close of every account within 2 hours (FS-791, FS-792) | [recon](../specs/recon.md) §12: Valkey for the shadow, partitioned stores, the close in parallel, files streamed, signing with short-lived keys | A load test before the claim (recon A9) |
| Ledgers agree | The master, the shadow and the companion agree on every account: the shadow at every checkpoint, the companion at every close; a balance grown without money behind it is a severity 1 | [recon](../specs/recon.md) §3 | Disagreements counted and alerted; none unexplained |
| Money held for others is whole | Each book held for others (customers' money in trust, a fund, a vostro) proved whole each day | Treasury TR-13; README §7 | The day's proof, by book; any difference a severity 2 |
| A float never runs out unseen | No payout fails for want of float without a level crossed first | Rails rule 14; treasury TR-02 | Each level's alert before the floor; payouts failed for float, by account |
| Every money event is one shape | No money event published that fails its schema | Transactions rules 1 and 10; the producer's check | Schema failures, per producer: none |
| Unknown is settled | Every unknown payment settled by a status query, Pull Transactions or the statement within its rail's window | Rails rule 5; RL-10, RL-20 | Unknowns older than their window: none |
| Peak days carried | A peak day carried at its expected multiple of the usual, with the margin load-tested before it | Rails rule 15; runbooks, peak and slow days | The load test before each peak; the day's rates against its multiple |
| Delightful to use | Nine in ten people complete each core task unaided on first try (proposed) | [Experience](../company/experience.md) | Usability tests and task measures |
| Nothing needs reading | Anything a person must confirm or be told, also by voice or as numbers | omni-channel; FS-637 | Each channel checked as it is drawn |
| Fast enough to feel instant (FS-1250, agreed 1 December 2026) | A staff screen in 2 seconds, a command answered in 1, at the 95th percentile, in each institution's working hours | staff-workspace §8; lending-service §9 | Each service's request durations in Prometheus, per institution; a recording rule per target |
| Sized and costed per institution (FS-1250, agreed 1 December 2026) | Every instance's use measured, so its size and its cost a month are known, not estimated | Each institution's namespace and quota (architecture README §9); each deployment's §10 | CPU, memory and storage per namespace, from the cluster's own metrics, monthly; the cost per institution beside the pricing floor (market review P6) |
| Usable by everyone (FS-1250, agreed 1 December 2026) | Staff screens and customer pages meet WCAG 2.2 AA | Experience; staff-workspace; omni-channel | An automated accessibility check on every page in the pipeline; a person with a screen reader on each new journey before release |
| In the customer's language (FS-1250, agreed 1 December 2026) | Every label and message in English and Swahili (OC-14) | staff-workspace rule 10; messaging | A test that fails on any label with no Swahili, in each service's and module's pipeline |
| Works on a poor connection (FS-1250, agreed 1 December 2026) | A field officer's page usable on a slow mobile connection, its first load under 1 MB; an application half-written survives the network dropping | staff-workspace; endpoints | Page weight measured in the pipeline; the drop tested in the browser on a throttled network |
| Kept current (FS-1250, agreed 1 December 2026) | Fineract, Odoo, Keycloak and the cluster within one minor release of their latest supported; a vulnerability fixed within platform-security §5's times; every licence and registration renewed before it lapses (Odoo's database by 26 December 2026 on the trial) | settings baselines; platform-security §5 | Each component's version against its latest, weekly; open vulnerabilities by age; a calendar alert 30 days before each renewal |
| Data kept only as long as its period (FS-1250, agreed 1 December 2026) | Each record deleted or archived when its period ends, as the privacy register and each specification's Data section say | privacy; vault §3; lending-service §8 | Each retention job's runs and what each removed, as metrics; an alert when a job has not run |
| Run round the clock (FS-1250, agreed 1 December 2026) | Production answers at every hour, every day; every alert has a runbook and someone to wake | observability-grafana §4, §5; the on-call rota (operating model) | Every alert rule carries its runbook label, checked in the pipeline; pages answered within the severity's time (incident management §1) |
| Rebuilt from code (FS-1250, agreed 1 December 2026) | An instance made again from code and its backups, at its site or another, within its recovery time; the same steps the exit plan and a move between providers use | deployment §1, §2; each deployment's §11 | Timed on every rehearsal, the first the move from public Azure to Liquid; twice a year after |
| Evidence of watching (FS-1250, agreed 1 December 2026) | Logs and monitoring as ISO 27001:2022 A.8.15 and A.8.16 expect: who did what and when, kept and exported, every alert's life recorded | observability-grafana §8; platform-security | Logs kept for their periods and exported; the alert and incident record, quarterly, with the GitHub specification's evidence (§12) |

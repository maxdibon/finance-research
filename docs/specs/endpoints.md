---
id: endpoints
name: Endpoints — devices, their protection, and a lost device
kind: spec
type: component
status: draft
law: LR-17
released: 2026.10.16
release: R1
implements: [platform-security]
depends_on: [access-keycloak, observability-grafana]
used_by: []
owner: Chief Technology and Innovation Officer
classification: Internal
review_ids: [FS-458, FS-459, FS-464, FS-708, FS-709, FS-710, FS-711, FS-712, FS-769, FS-777, FS-896, FS-1054, FS-1100, FS-1099, FS-1101, FS-1102, FS-1178, FS-1242, FS-1243]
last_reviewed: 2026-11-25
---

# Endpoints — devices, their protection, and a lost device

How the devices people work on are protected, watched and recovered,
for Dibon and for the institutions we serve (FS-708 to FS-712). Two
tiers: managed security through Liquid, Sophos with Microsoft Intune, by
default; our own, on Wazuh, for a client who prefers it or cannot pay for
Sophos. Nothing here is built or bought yet: every behaviour is
**designed**.

## 1 · Purpose and scope

What protects a device, what may be on it, and what happens when one is
lost.

| Id | Capability | In R1 |
|---|---|---|
| SE-14 | Endpoints: protection, disk encryption, device management | Yes, for Dibon's own devices (owner, 2026-10-12, FS-777); institutions' in R2 |
| SE-13 | Managed detection and response, round the clock | No: R2, bought through Liquid; our rota watches until then |
| SE-18 | Security events collected and kept | Yes |
| AC-16 | Two authenticators for staff and approvers | Yes |
| OC-19 | Field devices bound, wiped remotely | No: R4, with the field app |
| SE-28 | Access through a gateway that knows the person and the device | No: in v1 (phase 1), after R1; the cap raised for it (FS-1242) |
| SE-29 | A virtual desktop in Kenya | No: designed, its product open (FS-1242) |
| SE-30 | Access by what the device proves and what the work reaches | No: the owner's policy now; enforced with the gateway in v1 (phase 1), after R1 (FS-1242) |

**Out of R1:** field officers' phones (R4); our own security offering on
Wazuh, until a client asks for it (FS-712).

**Where it sits.**

```
  +--------------------------+      +--------------------------+      +--------------------------+
  | DEVICE MANAGEMENT        |      | DEVICE                   |      | ENDPOINT PROTECTION      |
  | sets and checks policy   |--1-> | a staff laptop or phone  |--2-> | blocks and reports       |
  | [intune_or_fleet]        |      | [endpoint]               |      | [sophos_or_wazuh]        |
  +--------------------------+      +--------------------------+      +--------------------------+
                                                  |                                 |
                                                  | 3                               | 4
                                                  v                                 v
  +--------------------------+      +--------------------------+      +--------------------------+
  | ACCESS                   |      | BASTION                  |      | MANAGED DETECTION        |
  | signs in, steps up       | <-5--| lets people in,          |      | watches, isolates        |
  | [keycloak]               |      | records them             |      | [sophos_mdr_or_wazuh]    |
  |                          |      | [warpgate]               |      |                          |
  +--------------------------+      +--------------------------+      +--------------------------+
                                                                                    |
                                                                                    | 6
                                                                                    v
                                                                      +--------------------------+
                                                                      | ON-CALL                  |
                                                                      | pages the rota           |
                                                                      | [goalert]                |
                                                                      +--------------------------+
```

| # | What crosses |
|---|---|
| 1 | Policy (encryption, updates, screen lock, no local administrators), and the device's compliance |
| 2 | Events and verdicts: a file blocked, a process stopped, a change to a watched file |
| 3 | A session to production, only from an enrolled, compliant device, with a hardware key |
| 4 | Events, for detection |
| 5 | Sign-in and step-up |
| 6 | A confirmed threat, and what was done: a machine isolated, a process stopped |

**Related:** implements [platform-security](../modules/platform-security.md);
depends on [access-keycloak](access-keycloak.md) and
[observability-grafana](observability-grafana.md); used by none yet;
technology register [Security](../architecture/technology.md); the
lost-laptop runbook in [the operating model](../company/operating-model.md).

## 2 · The rule: no customer data on a device

**No institution's customer data is kept on a laptop, a desktop or a
phone**, ours or theirs, except where a journey needs it for minutes and
says so (FS-710):

- Institutions' data stays in their own instance; staff work in the
  browser, engineers through the bastion on masked views (architecture
  §9), and Restricted fields are encrypted one by one (SE-27).
- Documents travel as links to our own pages, never as attachments
  (architecture §7); a bulk export goes to the institution through the
  portal or SFTP (identity ID-17), never to a laptop.
- **The two exceptions, both bounded:** a field officer's offline
  captures, encrypted in the app until they sync (OC-17); and the bank
  file on the institution's designated machine, deleted after upload
  (JN-13).
- **Real data never in testing or training:** test and training use the
  identity simulator and generated data (ID-20).
- **A third exception, bounded** (FS-1242): a presentation for a meeting
  may be kept on a managed device for when the connection fails. Dibon's
  own decks hold no customer data and are kept as any file is. One
  holding an institution's data, its portfolio's figures say, only in
  the device's encrypted work folder, removed after the meeting or
  within seven days, and never on an own device (level 1, §3).

A lost device is then a device to cut off, not data to recover.

## 3 · Devices, by class

| Class | Whose | Baseline | Watched by |
|---|---|---|---|
| Staff and engineers' laptops | Dibon | Enrolled in device management; disk encryption; updates within the times SE-11 sets; screen lock; no local administrators; endpoint protection; hardware keys for anything that reaches production (SE-26) | Managed detection; our rota until it starts |
| Servers and Kubernetes nodes | Dibon, or the institution on its premises | Endpoint protection beside Falco: Falco for containers, the endpoint agent for the host; hardened to the CIS Benchmarks (SE-04) | Managed detection |
| The key holders' offline laptop | Dibon | Never networked; kept in the safe; holds tools, never keys (deployment §4) | Its custody log |
| The designated bank-file machine | The institution | Bank work only; encryption, updates, protection; no email or browsing (JN-13) | The institution, with our minimum agreed at onboarding |
| Staff phones that reach the platform or hold an authenticator (FS-1099) | The institution's, or the staff member's own: each phone by who owns it, so one institution may have both (FS-1101) | Enrolled by us in device management and recorded in the device register with its holder and mode: fully managed if the institution issues it (and wiped whole if lost, so personal data stays off it); a work profile if it is the staff member's own, holding only the work apps (the authenticator, email, the browser for the platform), which we can wipe without touching the rest; a supported system with updates applied, a screen lock with a PIN or fingerprint, encrypted, never rooted or jailbroken. Lost: wiped remotely and its authenticator revoked at once, a new one registered after an identity check. A leaver's removed on their last day | Device management |
| Field officers' phones | The institution, enrolled by us | Android Enterprise; bound to the officer; wiped remotely (OC-19) | Device management |
| Personal laptops (FS-1101) | A temporary person's own | Only for a short stay with limited access: in the browser only, under the temporary-access rules (access-keycloak §6), its basics (a supported system with updates, disk encryption, antivirus) confirmed by the sponsor; a longer stay, or customer data day to day, gets one of our laptops, or a managed browser profile (Chrome, Edge or Firefox under our management) that blocks downloads, copying and screenshots of work pages. Staff never work on a personal laptop | The sponsor; the platform's own controls |
| The institution's other staff devices | The institution | Its own policy, with our minimum for any device that reaches the platform: a supported system, updated, encrypted, locked, protected | The institution |

**Access by level** (SE-30, FS-1242). What a session may reach is set by
what its device can prove and what the work needs, not by who owns the
device:

| Level | The device | What it may reach |
|---|---|---|
| 0 · Any device | Unknown | Public pages, one's own account page, training |
| 1 · Own device, registered | A person's own laptop or phone, recorded and checked at each sign-in: a supported system, updated, encrypted, locked, protected; not enrolled | Day-to-day web work through the gateway (SE-28): no download, print or copy of customer data, short sessions, a fresh sign-in for sensitive screens; or the virtual desktop (SE-29) |
| 2 · Managed device | Enrolled and compliant | Approvals and money (S36's registered phone), administration, a bulk export to the institution's channel |
| 3 · Privileged | Managed, with a hardware key | Production, through the bastion only, just in time (SE-26) |

**Every company-issued device is managed** (the owner, 24 November 2026):
Dibon's, and those Dibon supplies to an institution. An institution may
turn this off and manage its own; its devices then count by what they
can prove: level 2 where its device management tells us a device is
compliant, level 1 where it does not. Dibon's staff, and the
institutions that choose it, reach the platform through Dibon's own
access: a managed device and the gateway.

**Own devices, for consultants and home working:** level 1, or the
virtual desktop for work that needs more than a browser. Each consultant
has an account of their own, sponsored, with an end date (S35), opened
to named applications only. Checking an own device and wiping its work
space need the person told and agreeing: LQ-65.

**Devices by role:**

| Who | Device | Why |
|---|---|---|
| Staff, home and office | One managed laptop; at the office a docked screen or a thin client opens the same virtual desktop, so it is carried only to travel or visit | Work follows the person, not the device |
| On a visit to a customer or partner | A light managed laptop or tablet with a keyboard, on its own mobile data; notes in the company's notes, synced; decks kept offline as §2 allows; casting or a cable to present | Not dependent on the host's network |
| Field officers | The institution's managed rugged phone with the field app (OC-17, OC-19) | Out all day, often offline |
| Staff in the field now and then | Their phone, with the laptop or tablet above | Mostly connected |
| Tellers and branch staff | Shared desk devices, a quick change of user, nothing kept | Many people, one device |
| A call centre | Thin clients on the virtual desktop | Cheap, uniform, nothing local |
| Approvers and board members | Their registered phone (S36) | Approve from anywhere |
| Engineers | A managed laptop and a hardware key | Production through the bastion only |
| Auditors and the regulator | Read-only, for a set time; the virtual desktop where they need tools | Inspection without copies |
| Partners and agents | Their own, level 0 or 1, the partner portal | Not ours to manage |

**Any browser:** our applications are tested on the latest two versions
of Chrome, Edge, Firefox and Safari. A control that matters is kept on
the server, in the gateway or the application (no download, watermarks,
session limits), so it holds in every browser; where a control needs the
browser itself, the work goes through the virtual desktop instead (the
owner's preference, 24 November 2026).

**Homes and offices.** A home network is treated as untrusted: the
managed device and the gateway carry the security, so the network does
not have to. What we ask of a home: the router's own password changed
and its updates on, WPA3, a separate network for family and smart
devices, the work device not shared, a privacy screen; a travel router
or mobile data for those who work with sensitive material. What our
offices have, and what we recommend an institution's: staff, guests and
cameras on separate networks, company devices joined by certificate, a
managed firewall with filtered DNS and nothing open inward; doors
controlled, the network room locked, entrances and that room on camera,
visitors signed in, clean desks, a shredder, printing released at the
printer; two internet providers and a UPS (platform-security §10).

## 4 · Two tiers

| | Managed, through Liquid: the default | Our own: for a client who prefers it or cannot pay for Sophos |
|---|---|---|
| Endpoint protection | Sophos | Microsoft Defender Antivirus on Windows; ClamAV on Linux |
| Detection | Sophos MDR: people watching round the clock, able to isolate a machine on their own | Wazuh, one per institution's instance: file-change monitoring, vulnerability detection, configuration checks, log analysis, automatic blocking for well-understood attacks |
| Device management | Microsoft Intune | Fleet, to evaluate: its core is MIT; some features are in its paid edition |
| Who watches | Sophos's operations centre, then our rota | Our rota in business hours; a severity 1 pages on-call (flows §5) |
| Licence | Bought | Wazuh's core is GPL-2.0, run unmodified and separately, by decision (FS-712); Defender comes with Windows |

We start with the managed tier while the customer base grows, for Dibon's
own estate and as the default for institutions (FS-712). The own tier is
offered only when a client asks or cannot pay, and stated plainly:
outside business hours it depends on someone answering a page, not on
someone already watching.

**Device management is a Dibon service** (FS-1178), offered to
institutions and to other customers, through a partner such as Liquid or
run by Dibon itself: each customer its own tenant and its own managed
Google Play account, a financial institution's phones and data kept in
its own instance. This project uses it as a component, as it uses OLP:
an institution stays on the managed tier until the service meets this
spec's checks, and location tracking is never switched on for an
institution's staff phones.

## 5 · A lost, stolen or damaged laptop

1. **Reported within the hour,** to the service desk or on-call, without
   blame.
2. **Cut off:** the person signed out everywhere (AC-10); the device
   revoked in device management, locked and wiped; its GitHub tokens
   revoked; if its hardware key went with it, the key revoked and its
   registered backup used (SE-26).
3. **Assessed:** device management shows whether it was encrypted and
   locked. Encrypted and locked is not a breach. Unencrypted with personal
   data is: as a controller we tell the Data Commissioner within 72 hours;
   as a processor, the institution within 48 (Data Protection Act s.43;
   privacy.md).
4. **Replaced:** a new device enrolled before it is used; the person
   signs in, pulls the code, and restores any private folder from its
   backup (§10).
5. **Recorded:** the incident in the desk, the device in the asset
   register, the lesson in the review.

A damaged laptop follows steps 4 and 5. A leaver's devices go through
JN-20.

**Work goes on** (FS-1242): since the work lives in the virtual desktop
and the company's store, a replacement only needs the person to sign in.
A few spare devices are kept enrolled, to hand out the same day; a new
one sets itself up at its first sign-in. A phone holding an
authenticator or a passkey is replaced as SE-26 replaces a hardware key:
the registered backup used, or a recovery checked by the service desk in
person or on video.

## 6 · Data

| What | Class | Kept | Personal data |
|---|---|---|---|
| Device inventory and compliance state | Internal | While the device is in use, and a year after | Staff names, device owners |
| Endpoint and detection events | Confidential | 12 months (proposed) | Staff activity on their devices |
| The lost-device record | Internal | 7 years, with the incident | The person who reported it |

Staff are told what is monitored on their devices, and why (privacy
PR-13).

## 7 · Quality and metrics

- **Every device that reaches production is enrolled, encrypted and
  compliant:** 100%, shown on a dashboard.
- **Updates:** critical fixes within the times SE-11 sets.
- **A lost device cut off within an hour** of the report.
- **Alerts:** a device out of compliance (3); protection switched off or
  silent for a day (2); a confirmed threat (1) (observability-grafana §4).

## 8 · Threats

| Threat | For example | The answer |
|---|---|---|
| Spoofing | A stolen laptop used to reach production | Production only through the bastion, with a hardware key the laptop does not hold (§1, 3) |
| Tampering | Malware changes a bank file before upload | The designated machine; the line-by-line check before release (JN-13) |
| Repudiation | Who did what on a device is disputed | Device events kept; sessions recorded at the bastion |
| Information disclosure | A laptop lost with customer data on it | The rule in §2; disk encryption; remote wipe |
| Denial of service | Protection blocks work, so people turn it off | Exclusions reviewed and recorded; protection silenced raises an alert |
| Elevation of privilege | A user installs tools as administrator | No local administrators; software from a managed list |
| Linkability, identifiability (LINDDUN) | Monitoring reveals more about staff than security needs | Only security events collected; staff told; access to them logged |

## 9 · Checks before the build

| # | Check | Pass |
|---|---|---|
| E1 | A lost-laptop drill: report to wipe | Cut off within an hour; every step in the record |
| E2 | A device without encryption tries the bastion | Refused |
| E3 | With Liquid: Sophos isolates a test machine and calls us | Within the time agreed |
| E4 | Own tier: a Wazuh rule fires on a test attack | On-call paged at severity 1 |
| E5 | A replacement laptop restores a person's work | From GitHub and the private folders' backup, within a day |
| E6 | The monitoring notice is shown to staff | In the staff handbook, acknowledged |
| E7 | An own laptop, registered, opens an approval behind the gateway | Refused: approvals need a managed device (level 2) |
| E8 | An own laptop tries to download a customer list through the gateway | Refused, in every browser on the supported list |
| E9 | A deck holding an institution's data, kept offline, seven days on | Removed from the device |
| E10 | The gateway is down | The break-glass route lets the on-call engineer in with a hardware key; the institution's money still moves without us |

## 10 · Open questions

1. **For Liquid:** which machines Sophos covers, what it may do without
   asking, where its telemetry is processed, how fast it calls us, and
   the price per machine (docs/outreach/liquid-partner-request.md).
2. **For the owner:** where Dibon's own email and files live, and how
   they are recovered (FS-710).
3. **For the owner:** a backup for this repository's private folders,
   encrypted and in Kenya, never in git (FS-710).
4. Fleet's free edition: whether disk-encryption enforcement and the
   other policies we need are in it.
5. How the bastion learns that a device is enrolled and compliant: a
   device certificate issued by device management, checked at the
   bastion, is the design to test (E2).
6. **The gateway's product** (SE-28): self-hostable in Kenya, signing in
   with Keycloak and reading device compliance; Pomerium, OpenZiti and
   Teleport are the ones to try. "Where it sits" gains its box once one
   is chosen.
7. **The virtual desktop's product** (SE-29): with Liquid's Azure Stack
   decommissioned for OpenStack (FS-1243), Azure Virtual Desktop in Kenya
   through Liquid is no longer an option. The choices in Kenya are Kasm or
   Apache Guacamole, run by us on Liquid's OpenStack cloud, all of it in
   Kenya; Windows 365 only where its nearest region, South Africa, is
   acceptable. Liquid was asked for desktops of its own in the hosting
   brief (item 15), not yet answered.
8. **For counsel:** LQ-65, checking and wiping an own device.

## Regulations cited

*Generated from the instrument cards in docs/law/ by tools/citations.js: edit the cards, never this section.*

**[LR-17](../law/LR-17.md) The Data Protection Act (Cap. 411C).** Regulator: Office of the Data Protection Commissioner. Made under: An Act of Parliament. In force: Yes. Version read: as at 2022-12-31, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/2019/24/eng@2022-12-31).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 43 | s. 43 | A breach with a real risk of harm notified to the Data Commissioner within seventy-two hours, and to the person affected; a processor tells the controller within forty-eight hours where practicable (43(3)) |

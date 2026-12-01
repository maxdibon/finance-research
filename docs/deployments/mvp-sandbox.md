---
id: deployment-mvp-sandbox
name: The MVP sandbox — public Azure, made-up data only
kind: register
status: living
law: LR-17
released: unreleased
owner: Solution architect
classification: Internal
review_ids: [FS-1037, FS-1045, FS-1046, FS-1074, FS-1079, FS-1093, FS-1115, FS-1192, FS-1208, FS-1213, FS-1217, FS-1218, FS-1219, FS-1236, FS-1238, FS-1240, FS-1248, FS-1250]
last_reviewed: 2026-12-01
---

# The MVP sandbox

Where the team builds the MVP (FS-929, FS-932; the MVP day). Its code is
platform/azure-sandbox in the code's repository, finance-code (FS-1208);
what it makes is in that README. Applied on 16 November 2026 in a
subscription of its own, dibon-fin-sandbox, with the team lead alone to
begin with (FS-1213).

**The owner's own trial, for now** (his word, 17 November 2026): he is
testing the build himself before the rest of the team is included. What
is set here records that trial; it rewrites neither the MVP day's goals
nor anyone's role or work, and adds nothing to the technology register.

**Built on until production is in Kenya** (FS-1192): from 11 November
the team builds the MVP here, while hosting in Kenya with Liquid is
settled. Made-up data only still holds; a real customer's data waits for
a site in Kenya (LQ-46).

## 1 · The deployment

| | |
|---|---|
| Institution | None: Roan Capital's products configured with made-up data only |
| Environment | Sandbox |
| Sites | One: public Azure, South Africa North; Azure has no region in Kenya, so nothing real goes here |
| Who runs it | Dibon's platform workstream; each person their own group |
| Availability | None: rebuilt from code; personal and workstream groups removed at the end of the day |
| Release | The MVP day, Friday 6 November (FS-962, FS-1074, FS-1079); built on from 11 November until production is in Kenya (FS-1192); Roan Capital's build tested here, with made-up data, from 1 to 3 December, before the move to Liquid (FS-1248) |
| Go-live | Not applicable |

## 2 · Components

| Component | Deployed | Version | Namespace | Database (cluster) | Replicas | Spec or module |
|---|---|---|---|---|---|---|
| PROVIDER | No: public Azure's basic network protection only; made-up data | — | — | — | — | platform-security SE-03 |
| EDGE | No: the cluster's own ingress only | — | — | — | — | platform-security |
| KAPU CONSOLE | No: after the MVP | — | — | — | — | kapu-console |
| STAFF WORKSPACE | Designed, building: our Odoo module, for Roan Capital's go-live (FS-1250, §3) | ours | services | — | 1 | staff-workspace |
| CUSTOMER PAGES | No: the borrower signs in Odoo Sign | — | — | — | — | to write |
| LENDING SERVICE | Designed, building: its go-live part, for Roan Capital (FS-1250, §3) | ours | services | Services: lending | 1 | lending-service |
| DEPOSITS SERVICE | No | — | — | — | — | deposits-service |
| TREASURY | No: designed for R2 | — | — | — | — | treasury |
| CORE ADAPTER | Designed, building: inside the lending service for the go-live, Fineract only (§3) | ours | services | — | — | lending-service |
| BACK-OFFICE GATEWAY | No | — | — | — | — | back-office |
| VAULT | No | — | — | — | — | identity ID-15 |
| APPROVAL ENGINE | Designed, building: its decision rules inside the lending service for the go-live (§3) | ours | services | Services: lending | — | approval-engine |
| LENDER RULES | No | — | — | — | — | lender-rules |
| END-OF-DAY RUNNER | No | — | — | — | — | end-of-day-runner |
| RAILS | Yes, a stand-in: the bank payout instruction and M-Pesa's sandbox (FS-943) | MVP | services | — | 1 | rails |
| RECONCILIATION | No: a stretch | — | — | — | — | recon |
| FLOWZA | No | — | — | — | — | messaging §5 |
| MESSAGING | No | — | — | — | — | messaging |
| IDENTITY | No | — | — | — | — | identity |
| KAPU CORE | Yes, with Biashara configured (FS-941) | Apache Fineract 1.15.x | services | Ledger: fineract | 1 | kapu-core-fineract |
| ODOO | Yes: CRM, Sign, Helpdesk, Employees (FS-945, FS-946) | Enterprise | services | Back office: odoo | 1 | business-suite |
| ACCESS | Yes: the staff realm, Roan Capital's positions as roles (FS-942) | Keycloak 26.x | services | Access: keycloak | 1 | access-keycloak |
| EVENT BUS | No | — | — | — | — | event-bus-kafka |
| DATABASE | Yes: one each for Fineract, Keycloak and Odoo | PostgreSQL | data | Ledger, Access, Back office | 1 | architecture instance |
| OBJECT STORAGE | Yes, Azure Blob, for Odoo's files | Azure | data | — | 1 | identity ID-15 |
| OPENBAO | No: sandbox credentials in the cluster's own store | — | — | — | — | architecture README §6 |
| OBSERVABILITY | No | — | — | — | — | observability-grafana |

### How the components interact

FS-1045. Two diagrams, the second adding to the first: what is built
for the day, then the day's walk-through across it. Made-up data only.

**1 · What is built.** GitHub holds the code; Flux puts it on the
cluster; each component has its own database.

```
  GitHub: the platform repository --- Flux follows it ---> the cluster in rg-mvp
                                                                  |
          +---------------------------+---------------------------+
          v                           v                           v
  +----------------+          +----------------+          +----------------+
  | ACCESS         |          | KAPU CORE      |          | ODOO           |
  | staff realm,   |          | Fineract,      |          | CRM, Sign,     |
  | Roan Capital's |          | Biashara       |          | Helpdesk,      |
  | positions      |          | configured     |          | Employees      |
  +-------+--------+          +-------+--------+          +-------+--------+
          v                           v                           v
  DATABASE: keycloak          DATABASE: fineract          DATABASE: odoo, its files
                                                          in OBJECT STORAGE
```

**2 · The walk-through.** A made-up loan from lead to complaint, across
what is built; the RAILS stand-in plays the bank and M-Pesa's sandbox.

```
  a staff member signs in at ACCESS (two-factor) ---> ODOO and KAPU CORE alike
         |
         v
  ODOO CRM: a lead ---> keyed into KAPU CORE as a client and a Biashara loan
         |
         v
  ODOO Sign: the agreement and key facts, signed by a made-up borrower
         |
         v
  KAPU CORE: approved ---> RAILS stand-in: the payout instruction by bank
                                 |
         M-Pesa's sandbox -------+---> a repayment ---> KAPU CORE: posted
         |
         v
  ODOO Helpdesk: a complaint, its 30-day clock running
```

## 3 · Settings

FS-1046. What the sandbox sets; made-up data only, nothing secret here.

| Component | Setting | This deployment | Defined in | Decided by | Status |
|---|---|---|---|---|---|
| KAPU CORE | Tenant time zone | Africa/Nairobi | kapu-core-fineract §2 | The spec | Set |
| KAPU CORE | Biashara | Configured from its product document, with made-up values where Roan Capital has not answered | FS-941 | The core workstream | Set |
| ACCESS | Staff realm | Roan Capital's eight positions as roles; two-factor sign-in | FS-942; access-keycloak §5 | The core workstream | Set |
| ODOO | Edition and apps | Enterprise, through the partner account: CRM, Sign, Helpdesk, Employees. An Enterprise database not registered with a subscription stops after 30 days, and says so on its home screen: the trial's, made on 26 November 2026, by 26 December; registering it, or remaking it, is the owner's. `super.admin` holds Odoo's administrator role, which sets Odoo up but opens no app: the apps' own rights are given in Odoo by its administrator, as for each person | FS-945, FS-946 | The back-office workstream | Set |
| RAILS | Stand-in | A bank payout instruction; M-Pesa's sandbox for a repayment | FS-943 | The money workstream | Set |
| — | Azure | South Africa North only; a budget per group, alerts at 50%, 80% and 100% | platform/azure-sandbox, in finance-code | The platform workstream | Set |
| — | The cluster: kind | RKE2, at a pinned release, its CIS profile on; Cilium for the network | The technology register; platform-security SE-04, SE-05 | The architecture | Set, 17 November 2026 |
| — | The cluster: ingress | Traefik, which this RKE2 release brings as its own. The technology register names none, and this is not added to it for now (the owner, 17 November) | FS-1217 | The owner | Set here only |
| — | The cluster: network | One virtual network and one subnet in `rg-mvp`; let in, the web port and the Kubernetes port on the server, and a sign-in to the machines, each only from the addresses the settings file lists; nothing else | FS-1217 | The owner | Set, 17 November 2026 |
| — | The cluster: signing in to its machines | Through Entra, the platform workstream only. Azure wants a key at a machine's making: OpenTofu makes one, which stays in the state and is given to nobody | FS-1217 | The owner | Set, 17 November 2026 |
| — | The cluster: the workers' way out | A public address each, everything inbound closed; a NAT gateway is the tidier answer, not yet priced | FS-1217 | The owner | Set, 17 November 2026 |
| — | The cluster: hours | 08:00 to 18:00 Africa/Nairobi, Monday to Friday. Azure stops the machines at 18:00 every day; whoever needs them starts them, by one command | FS-1217 | The owner | Set, 17 November 2026 |
| — | The cluster: the join secret | Made by OpenTofu and held in its state, in the storage that has no keys and takes an Entra sign-in only. Enough for made-up data; production keeps it in OpenBao | FS-1217; architecture README §6 | The owner | Set, 17 November 2026 |
| — | The cluster: operating system | Ubuntu 24.04, a long-term release. The technology register names none, and this is not added to it for now (the owner, 17 November) | FS-1217 | The owner | Set here only |
| — | The cluster: code and state | platform/mvp-cluster in finance-code; its state in the sandbox's storage, beside the sandbox's own | FS-1208, FS-1217 | The owner | Set, 17 November 2026 |
| — | Flux | Release 2.10.0, kept by itself from platform/clusters/mvp in finance-code. It follows that folder on main, by a key that can read and nothing else: the private half made in the cluster and never out of it, the public half the owner's to add on GitHub | FS-1217; the GitHub spec §6 | The owner | Set, 17 November 2026: the owner added the key, and Flux reads the repository and has applied main |
| — | Storage | On each machine's own disk, by Rancher's local-path-provisioner at a pinned release: the owner's choice for the trial, of that or Azure's disks. No cost and no credential; a rebuilt machine loses what its databases held, which made-up data rebuilt from code can bear. Its namespace alone is allowed a machine's own folders, which the cluster's CIS profile refuses everywhere else | FS-1218 | The owner | Set, 17 November 2026 |
| — | The databases | PostgreSQL 17 at a pinned image, through CloudNativePG at a pinned release: one each for Keycloak, Fineract and Odoo, in the `data` namespace, one copy of each; each password made in the cluster and kept there. **The trial's shape, not the instance's:** production's are five clusters by tier, each a primary and a synchronous standby, on disks that outlive a machine (FS-1036; [Roan Capital's production](roan-capital-production.md)). Nothing here is that design, or a size to price from | FS-1218; architecture instance, "Stores and namespaces" | The owner | Set, 17 November 2026: three healthy, each answering with its own database and owner |
| — | Co-hosting, rehearsed: the institution's namespace | The trial rehearses co-hosting (FS-1239): Roan Capital's own namespace, `roan-capital`, holds its three databases, its own Keycloak with its staff realm, and later its own OpenBao, Fineract and Odoo, each labelled with the institution. What is shared keeps its own namespaces: Flux's, the storage provisioner's, CloudNativePG's operator and the ingress's. The `data` and `services` namespaces go. Keycloak's database password no longer crosses a namespace, so the job that copied it goes too. **What is shared and what is each institution's own** is FS-1239's test (architecture §9, proposed) | FS-1239; FS-1240 | The owner | Set, 24 November 2026 |
| — | Co-hosting, rehearsed: between institutions | Nothing reaches into `roan-capital` but from inside it, from the ingress, and from CloudNativePG's operator, which looks after its databases: one network policy denies the rest, enforced by Cilium. What leaves it is left open on the trial; production closes it too | FS-1239; platform-security SE-05; FS-1240 | The owner | Set, 24 November 2026 |
| — | Co-hosting, rehearsed: its share of the cluster | A quota on the namespace: at most 9 GB of memory asked and 12 GB used, and 40 pods, set from what is measured as each component lands (§10). On 24 November, with Keycloak and the three empty databases: 2.2 GB asked, 3.4 GB the most they may use, 5 pods | FS-1239; FS-1240 | The owner | Set, 24 November 2026 |
| — | Co-hosting, rehearsed: its own Keycloak | Keycloak's operator runs in the institution's namespace and watches only it (it adds a network policy of its own for Keycloak beside ours), since it holds that Keycloak's administrator; the operator's resource definitions are shared. Fineract's and Odoo's clients are tried first as the operator's own client resources, which are alpha in this release, so that adding them needs no new import of the realm; failing that, they go into the realm file | FS-1239; access-keycloak; FS-1240 | The owner | Set, 24 November 2026 |
| — | Co-hosting, rehearsed: the move | Keycloak, its realm and the three empty databases are removed and made again in `roan-capital` through Flux, made-up data only; the staff realm imported once more, with the passkeys (claude/emokaya/FS-1233-passkeys), so each made-up account is set up again. Then Fineract and Odoo land straight into it | FS-1239; FS-1240 | The owner | Done, 24 November 2026: merged on his word (finance-code f0fae43); Flux removed `data` and `services` and made everything again in `roan-capital` in about four minutes; the staff realm imported anew with the passkeys' levels and flows and every account's default roles |
| — | Co-hosting, rehearsed: not yet | OpenBao per institution, with the first secret that needs it; backups, which the trial has none of; logs and metrics labelled by institution, with no logging stack yet; and a second made-up institution, to prove that one cannot reach the other | FS-1239; FS-1240 | The owner | Later |
| ACCESS | How it runs | Keycloak 26.8.2 through Keycloak's own operator, as the access specification has it, each pinned to its exact build; one copy, in `services`, on the `keycloak` database. **The trial's shape:** the specification's two copies or more are production's. The cluster's CIS profile refuses a pod that does not say it runs without root or new privileges; upstream says it for neither the operator nor Keycloak, so our files do | access-keycloak §2; FS-1219 | The owner | Set, 17 November 2026: running at the pinned builds, on its database |
| ACCESS | How it is reached | By HTTPS only, at one name: `access`, then the server's public address spelled out, answered by a public naming service (sslip.io); the name itself is in finance-code. The certificate is one the cluster's ingress signs itself, so a browser warns the first time. The owner's choice for the trial, of that or a name under his own domain with an issued certificate: it asks nothing of him, and is not fit to show the team or a customer. Only the addresses the settings file lists reach it (the cluster's network, above). From the ingress to Keycloak, inside the cluster, plain HTTP, which production encrypts too. Neither the naming service nor a self-signed certificate is added to the technology register | FS-1219 | The owner | Set, 17 November 2026: answers by HTTPS at its name, from the owner's machine, with the ingress's own certificate; nothing is served there over plain HTTP |
| ACCESS | Its database's password | Made in the cluster beside the database, in `data`; copied once to `services` by a job inside the cluster, which is handed that one secret and can read no other. Never in a repository or outside the cluster. The trial's stand-in for OpenBao | FS-1219; architecture README §6 | The owner | Set, 17 November 2026: copied, the job finished |
| ACCESS | Its first administrator | A temporary one the operator makes at the first start, its password in the cluster only. The owner reads it himself, makes a named administrator and deletes the temporary one; Claude neither sees it nor signs in | FS-1219 | The owner | Made, 17 November 2026; for the owner to read and replace |
| ACCESS | The staff realm, on the trial | `staff`, put in by the operator's realm import, from finance-code: a role for each of Roan Capital's positions ([its page](../customers/roan-capital.md), "Its roles"), named after it, and a made-up account for each, with no password in any repository. Keycloak's baseline as it stands, where one setting says it: passwords (S14), sessions (S15), the first lock for wrong attempts (S17), tokens (S22), events kept in Keycloak (S27). **The trial's shape:** one role a position is the MVP day's simplification (FS-942); which roles each position holds is Roan Capital's to decide (S32). The import makes a realm once and never changes one that exists: a later change in git reaches Keycloak only once the realm is removed | FS-1219, FS-942; [settings/keycloak](../settings/keycloak.md) | The owner | On the cluster, 23 November 2026: two-factor sign-in proved by the owner as a made-up account; imported again from the fixed file, every account holding the realm's default roles |
| ACCESS | Two-factor sign-in, on the trial | Each made-up account sets a password and an authenticator app at its first sign-in (6 digits, 30 seconds, as S13), and is asked for a code at every sign-in after. The rule sits on each account, not on the realm: to name one sign-in step for the realm is to drop Keycloak's others (read in its code), so an account made by hand needs the step ticked. Not here: the levels and the step-up (S11, S12), a security key as the second authenticator (S13), and the clients (S24), which come with Fineract and Odoo | FS-1219; [settings/keycloak](../settings/keycloak.md) | The owner | Designed, 17 November 2026 |
| KAPU CORE | How it runs | Apache Fineract 1.15.0, as the specification pins it; one copy, in `services`, on the `fineract` database cluster, as our own Kubernetes files (Fineract has no operator). Running without root, as the cluster's CIS profile asks. **No 1.15.0 image is published:** Apache's own on Docker Hub stop at 1.12.1, the Mifos community's at 1.14.0, and 1.15.0 is source only (read 23 November 2026). **Proposed:** built by us from Apache's 1.15.0 release tag with Fineract's own image build, in finance-code's checks on GitHub, into finance-code's package registry, and pinned by its digest: the owner's choice, of that or the community's 1.14.0. **The trial's shape:** one copy, memory asked 1.5 GB and capped at 2, to be measured | kapu-core-fineract §2; FS-1236 | The owner | Running, 25 November 2026: `ghcr.io/eric-mokaya/finance-code/fineract:1.15.0-dibon.4`, digest `sha256:e36856e6b24734e5a59fae7899cb96538ec4243fba45d10f64b02fb5f78ba78b`: the 1.15.0 image built from Apache's release with our extension (finance-code services/fineract-extensions), which supplies what Keycloak alone needs in 1.15 (the spec's §2); Spring allowed to resolve the loop inside its OIDC federation; started in 80 seconds; its package public |
| KAPU CORE | Its databases | Two on the `fineract` cluster, as Fineract needs: the one made already, `fineract`, holding the list of tenants, and `fineract_default`, added beside it, holding the one tenant's books. One tenant, `default`, time zone Africa/Nairobi (spec §7). The key Fineract encrypts each tenant's database password with is made in the cluster and kept there, as the databases' own passwords are; never in a repository | kapu-core-fineract §2, §7; FS-1236 | The owner | Designed, 23 November 2026 |
| KAPU CORE | How it is reached | As ACCESS is: by HTTPS only, at `core`, the server's address spelled out (sslip.io), with the certificate the ingress signs itself; only the addresses the settings file lists. Fineract's interface at /fineract-provider; its screens, the Mifos web app, at the same name's root, so the browser calls Fineract on the same site; the realm's discovery document answered at the address the screens read it from. The screens are the community's development build of 25 November, pinned by digest: its 1.14 release signs in only with a password to Fineract's own OAuth server. With self-signed certificates, a browser must accept `access` before the screens can reach it in the background | kapu-core-fineract §2; FS-1236 | The owner | Designed, 23 November 2026 |
| KAPU CORE | How staff sign in | **Through the staff realm alone, as the specification has it:** Fineract's own sign-in schemes both off, its interface answering only the realm's tokens through its OIDC federation, the realm's keys read from Keycloak inside the namespace; our extension supplies what 1.15 lacks for it (the spec's §2). The edge still refuses any request carrying a password. Its screens sign in at the realm by PKCE (client fineract-web, public) and return at /callback. Each person's Fineract user is made in Fineract by its administrator, named as in Keycloak; the first, `super.admin`, was made by Fineract at its first sign-in on 25 November, and that creation is off again. `mifos` and `interopUser`, the Super users Apache seeds, can do nothing through the interface, which takes no password; they are to be deactivated by `super.admin` | kapu-core-fineract §2, §8; access AC-02; FS-1236 | The owner | Proved, 25 November 2026: the owner signed in as `super.admin` through Keycloak and reached Fineract's screens |
| KAPU CORE | Its settings | Fineract's baseline where one setting says it: maker-checker off (S06), the business date moved only by the end-of-day runner, which the trial does not yet have, so by hand and recorded (S09), every product progressive (S10, S11). **The trial's shape:** no lending service yet, so staff key clients and loans in its screens, as the MVP day's walk-through has it; the specification's single writer (S16, S17) comes with the lending service | [settings/fineract](../settings/fineract.md); FS-1236 | The owner | Designed, 23 November 2026 |
| KAPU CORE | Roan Capital's products | **Set from each product's version, never by hand** (S12; product-versions rule 5): the version kept as data beside the institution in finance-code, in the vocabulary's own form and checked against its schema; one mapping in finance-code (`services/fineract-products`) turns it into Fineract's loan product and charges, its tests holding the worked numbers; applied by a script an administrator runs under their own sign-in (below), which creates a product or brings it back in line, and reports any difference. On the trial the version is Biashara's as Roan Capital answered v0.9 (FS-1224), made-up only where it has not answered, marked so; the lender rules' service takes the job over with the version's approval (product-versions §3) | product-versions §3; settings/fineract S10 to S14; FS-1250 | The owner | Set and proved on the trial, 1 December 2026: Biashara and its ten charges read back as the version says; KES 10,000 over 14 and 30 days give the version's interest and instalments to the cent |
| KAPU CORE | How a product is mapped | Progressive, with advanced payment allocation in the order the lender regulations' reg 56 (LR-03) sets (S10, S11): past due, then due, then in advance, each principal, fees, penalties, interest, and the next instalment first (S15). Flat interest on the principal by days, given to Fineract as a yearly rate on a 365-day year (0.9% a day is 328.5% a year, so KES 10,000 over 30 days is KES 2,700, and KES 423.33 a day, the last KES 423.43). A term's allowed lengths as Fineract's range, 14 to 30 daily instalments; that only 14 or 30 is chosen is the lending service's to hold. No overdue penalty in Fineract (S14): default interest is the lender rules' to post. Non-performing at the version's default period (S13). Accounting off until Roan Capital's chart of accounts is set (S20, S21) | settings/fineract S10, S11, S13 to S15, S20, S21 | The owner | Designed, 26 November 2026 |
| KAPU CORE | Proving it (F1, F2) | On the cluster, once Biashara is set: a made-up client and a KES 10,000 loan over 30 days, its schedule read back and compared with the version's own figures; then 14 days; then an early repayment, which takes interest only to the day (A13) | kapu-core-fineract §12, F1 and F2; FS-1250 | The owner | Proved, 1 December 2026: KES 10,000 over 14 and 30 days, Fineract's schedule and the version's the same to the cent |
| ACCESS | The command line's sign-in | A public client, `kapu-cli`, for an administrator's scripts: Keycloak's device sign-in (the script shows a code, the person signs in with it in their own browser, with their own two factors), so the script holds no secret and acts as that person, whom Fineract knows by name. Nothing else: no password grant, no service account. In the staff realm's file, so it comes with the next import | access-keycloak; FS-1250 | The owner | Designed, 26 November 2026 |
| ODOO | How it runs | **Odoo 20, the owner's choice (24 November 2026)**, ahead of the back office's version (Odoo 18 today, 19 prepared, back-office §9), which is his to move. **Enterprise's apps** (Sign, Helpdesk) are Odoo's licensed code, not in its public image, and reach us only through Dibon's partner account. **The owner's choice:** an image of ours, kept **private**, as Odoo's licence asks. **Built 26 November 2026** (finance-code services/odoo): the way Odoo's own image is built (its recipe for 20.0), on Ubuntu 24.04 pinned by digest, with Odoo 20.0 Enterprise's Ubuntu package (release 20261124, his from the partner account) in place of Community's; on Ubuntu itself rather than on Odoo's image, which already holds Community, so Enterprise would have to be forced over it as an older version. The package is a private release asset of finance-code, its checksum written in the build, which refuses any other; so the build needs no token of his, and the cluster one, to pull the image. One copy, in `roan-capital`, on the `odoo` database cluster, running as Odoo's own user, not root. Not chosen: Odoo Community with OCA's apps for the trial (FS-967). **The trial's shape:** memory asked 1 GB, capped at 2, to be measured | back-office §9; FS-945, FS-946; FS-1238 | The owner | Running, 26 November 2026: `ghcr.io/eric-mokaya/finance-code/odoo:20.0-e.20261124-dibon.1`, digest `sha256:ddf009b9304c6ca1cf9b900c9c4a3c70ee4c11f87852daa515faa35c332eb43d`; its package private, refused to anyone without a token, pulled with the owner's read-only token; its setup job done: CRM, Sign, Helpdesk, Employees and auth_oidc installed |
| ODOO | Its database | The `odoo` database already made on its cluster, one Odoo database only: Odoo's database list and its database manager off, so no database is made, copied or dropped from its screens. Odoo reads its password from the secret the database's operator keeps in the same namespace (`roan-capital`, FS-1240); Odoo's own master password drawn in the cluster and kept there | back-office; FS-1238 | The owner | Designed, 23 November 2026 |
| ODOO | Its files | **Proposed for the trial:** on its machine's own disk, as the databases are; nothing real is stored, and it asks no key. Azure's blob storage, which §2 names, takes an access key or an identity and an extra module, and is left to a later step | FS-1238 | The owner | Proposed, 23 November 2026 |
| ODOO | How it is reached | As ACCESS is: by HTTPS only, at `office`, then the server's address spelled out (sslip.io), with the certificate the ingress signs itself; only the addresses the settings file lists. Odoo told it sits behind a proxy. It runs threaded, one process, so its live updates come on its one port; the database manager's addresses are refused at the edge as well | FS-1238 | The owner | Designed, 23 November 2026 |
| ODOO | How staff sign in | Through the staff realm, as the back office has it (FS-646): OCA's auth_oidc, by the authorization code flow with PKCE, so Keycloak's client for Odoo (`odoo`) is a public one and holds no secret. Not ported by us after all: OCA's own migration to 20.0 was found open and passing its tests (OCA/server-auth#1036), its one real change a single line, so it is taken unchanged at its commit, and replaced by OCA's release when merged. Odoo reads the realm's sign-in page in the browser, its tokens and keys from Keycloak inside the namespace, as Fineract does. A person is matched by their Keycloak name, so each person's Odoo user is made by its administrator with their Keycloak name as its OAuth user id, holding the Odoo groups of their position; the first, `super.admin`, made by the setup job, as Fineract's first was. Odoo's own administrator kept, its first password drawn in the cluster, for the trial's break-glass; the owner changes it. The client goes into the realm file with Fineract's, so it reaches Keycloak once the realm is imported again | back-office; access AC-02; FS-646; FS-1238 | The owner | Proved, 26 November 2026: the owner signed in as `super.admin` through Keycloak and reached Odoo's apps |
| ODOO | Its apps and settings | CRM, Sign, Helpdesk and Employees, as the MVP day has them (FS-945, FS-946); Roan Capital as a made-up company in Kenya, in shillings, on Nairobi time; a Helpdesk team for complaints with its 30-day clock. Contacts open only to the trial's people (FS-903) | FS-945, FS-946; FS-1238 | The owner | Designed, 23 November 2026 |
| LENDING SERVICE | What it does for the go-live | The lending service's own part of Roan Capital's contracted first phase (FS-735), as the specification has it: clients and their KYC, applications with the fields moved to the application on 24 November (FS-1247), guarantors, collateral items and their evidence, the credit committee's decisions, and the payout recorded once the money has left Roan Capital's bank by hand. Its records are its own; the loan, its schedule and its balances are Fineract's, and it keeps no copy of them (lending-service §8) | lending-service §3, §4, §8; FS-1250 | The owner | Designed, 26 November 2026 |
| LENDING SERVICE | How it is reached | By the staff workspace only, over HTTPS inside the cluster, with the signed-in person's own token: Odoo's client gets an audience for the lending service in its tokens, and the service checks the issuer, the audience, the signature against the realm's keys, and the person's roles. Every act is recorded against that person (rule 5) | lending-service rule 5; staff-workspace rule 4; FS-1250 | The owner | Designed, 26 November 2026 |
| LENDING SERVICE | Its commands | Create a client; update a client's details; reveal a masked field, with a reason; draft, change and submit an application; record a guarantor and a collateral item with its evidence; record the signed documents; decide an open step (approve, decline, return); record a payout made. Each is accepted, refused with its reason, or sent for a decision. Reads: a client, an application, a loan read live from Fineract, my tasks | lending-service §6; FS-1250 | The owner | Designed, 26 November 2026 |
| LENDING SERVICE | Masked fields | ID and phone numbers are masked in every read; a reveal is a command with its reason, recorded with who, when and which field, and answers that one field once (RO-19; FS-1247). The workspace never stores what it is shown | recon-observability RO-19; FS-1247 | The owner | Designed, 26 November 2026 |
| APPROVAL ENGINE | Its decision rules, for the go-live | The credit committee's step: two approvals, from its members or their stand-ins, never the loan officer who drafted the application and never one person twice, checked by the approvals contract's own rules (finance-code contracts/approvals) before a decision is recorded. Inside the lending service for the go-live, in a module of its own with its own tables, so it moves out to the approval engine unchanged. A step that moves money waits for step-up, which the go-live does not need: the payout is made by hand at the bank | approval-engine §4; FS-1233; FS-1250 | The owner | Designed, 26 November 2026 |
| CORE ADAPTER | For the go-live | Inside the lending service, Fineract only: on the committee's second approval it makes the client in Fineract if new, submits the loan on Biashara with the approved terms and the charges that apply, and approves it; on a payout recorded, it disburses it. As the lending service's own account, `kapu-lending`, a confidential client of the staff realm whose service account is a Fineract user of that name, the one writer (S16, S17). Its secret made in the cluster, never in git, until OpenBao | kapu-core-fineract §8; settings/fineract S16, S17; FS-1250 | The owner | Designed, 26 November 2026 |
| LENDING SERVICE | Its database and code | Its own PostgreSQL database, `lending`, on the Services cluster (the instance page), in Roan Capital's namespace as its other databases are (co-hosting, rehearsed); in finance-code under services/lending, its image built by a workflow and pinned by digest; the contracts (lender rules, approvals, transactions) used as they are | architecture instance; FS-1250 | The owner | Building, 1 December 2026: on the service skeleton (tools/new-service), its approval rules proved against AE1 to AE21; its database, commands and Fineract writer next |
| STAFF WORKSPACE | Its screens, for the go-live | Our Odoo module: New application (convert a lead, capture the application, attach documents, submit), Client, My tasks (the committee's decisions), Payouts (record a payout made at the bank). Reads are live from the lending service, shown with when they were fetched; every write is a command to it (staff-workspace rules 1, 2). It holds only the lending service's references | staff-workspace §3, §4; FS-1250 | The owner | Designed, 26 November 2026 |
| STAFF WORKSPACE | The three documents | The chattels mortgage, the loan agreement and the application form, made together from the application's approved terms as the lending service gives them, with the repayment schedule Fineract computes, and sent to Odoo Sign as one request: the borrower, the guarantor, Roan Capital's officer as witness. The signed copy's reference and fingerprint go back to the lending service. Whether an electronic signature holds for each: LQ-67 | staff-workspace; LQ-67; FS-1247 | The owner | Designed, 26 November 2026 |
| OBSERVABILITY | For the go-live | Prometheus, Grafana and Loki on the cluster, in their own namespace, as observability-grafana has them, at trial size; every series and line labelled with its institution. Tempo for traces, and GoAlert's calls through Twilio, follow the go-live; until then the first alerts go by email and SMS | observability-grafana §1 to §4; FS-1250 | The owner | Designed, 27 November 2026 |
| OBSERVABILITY | What each component gives | Our services: OpenTelemetry from the skeleton, the rate, errors and duration of every command and read, traces to Fineract, logs carrying the trace's id (engineering-go G20). Fineract: its metrics in Prometheus's form, if its 1.15 image carries Micrometer's registry, otherwise added by our extension image; its business date and night's close read through its interface. Odoo: its logs into Loki, a probe on its sign-in and health, its scheduled jobs' lag from its database. Keycloak: its own metrics and event metrics, switched on. PostgreSQL: CloudNativePG's metrics. The cluster: RKE2, Traefik, Flux and the nodes | observability-grafana §4; FS-1250 | The owner | Designed, 27 November 2026 |
| OBSERVABILITY | Probes from outside | Every minute, a sign-in at `access` and an answer from `core` and `office`; availability (99.9%, RC-35) is measured from these, not from inside | quality, availability; FS-1250 | The owner | Designed, 27 November 2026 |
| OBSERVABILITY | The go-live's first alerts | The watchdog; a probe failing; a backup failed; replication behind; disk; a certificate near expiry; sign-in failures; a lending command failing above 2% in fifteen minutes. Each with its runbook | observability-grafana §4; FS-1250 | The owner | Designed, 27 November 2026 |
| OBSERVABILITY | Dashboards | The platform; each component; and Roan Capital's day: applications by stage and how long each waits, against the turnaround times it is to give (FS-1247); decisions waiting; help desk tickets against the response times agreed (FS-1249) | observability-grafana §1; FS-1250 | The owner | Designed, 27 November 2026 |

## 4 · Diagrams

The MVP day's own (docs/delivery/mvp-day.md): GitHub, then the sandbox and its
cluster, Flux, Kapu Core and Biashara, the payout by bank, the
walk-through, with Keycloak and Odoo beside.

## 5 · Integrations

| Integration | What for | Whose agreement | Credentials | Status |
|---|---|---|---|---|
| M-Pesa, Daraja sandbox | The repayment in the walk-through | Dibon's developer account | Sandbox only, in the cluster | To set up on the day |
| GitHub | The code, and Flux following the platform repository | Dibon's organisation (FS-952) | Dibon's | Before the day |

## 6 · Continuity

| | |
|---|---|
| Recovery objectives | None: rebuilt from code |
| Backups | None; the OpenTofu state is versioned (rg-tfstate) |
| Restore tested | Not applicable |
| Failover tested | Not applicable |
| Runbooks | None; the sandbox README |
| The institution's fallback | Not applicable |
| Who is called | The platform workstream |

## 7 · Access

Every member reads every group; each changes their own; the platform
workstream changes the MVP environment (the sandbox README). Sign-in
through Entra, to Azure and to the cluster's machines alike (§3); Claude
never signs in for anyone.

## 8 · Data

Made-up data only: no customer, borrower or staff data (rules, Dibon 1;
privacy, "In Kenya"). Nothing in the privacy register applies.

## 9 · Licences and suppliers

| Licence or supplier | What for | Count or terms | Whose | Status |
|---|---|---|---|---|
| Azure | The sandbox | A budget per group, alerting at 50%, 80% and 100% | A subscription of its own, dibon-fin-sandbox, under the team lead's account for now (FS-938, FS-1213) | Set up, 16 November 2026 |
| Odoo Enterprise | Sign, Helpdesk, Employees in the walk-through | Through the partner account | Dibon's | Before the day |

## 10 · Size

One small cluster in `rg-mvp` (FS-1217, the owner's word, 17 November
2026): RKE2, as the technology register has it, on one server and two
workers.

| | |
|---|---|
| Machines | Three: one server, two workers |
| Each | 2 cores and 8 GB of memory (Azure's B2as_v2), with a 64 GB standard SSD |
| In all | 6 cores, 24 GB |
| Public addresses | Three, one a machine: the server's carries the web and Kubernetes ports; the workers' are their way out only (§3) |
| Hours | 08:00 to 18:00 Africa/Nairobi, Monday to Friday; shut down outside them (§3) |
| Cost | About 96 US dollars a month at ten hours a day, twenty-two days a month, of the 200 agreed for the group; always on it would be about 246 |
| Prices | Microsoft's public list for South Africa North, pay as you go, read on 17 November 2026 |
| Before any machine | A quota request: the subscription starts with no allowance for the sizes offered to it in the region. Made on 17 November, for ten cores; the cluster takes six |

**What it must carry** is an estimate, not a measurement: 9 to 12 GB of
memory for one copy each of Fineract, Keycloak, Odoo, their databases,
the rails stand-in, Flux and RKE2 itself. Not in the cost: data sent
out, and how the workers reach the internet.

**Measured use** is recorded here, memory and processor: it replaces
the estimate of an instance's size that the cost review rests on (the
architecture review's A7).

*At rest, 17 November 2026: the cluster alone, a few minutes after its
first start, nothing of the MVP's yet running on it.*

| Machine | Processor | Memory |
|---|---|---|
| The server | 0.145 of a core, 7% of its two | 1,458 MB, 18% of its 8 GB |
| Worker 1 | 0.023 of a core, 1% | 634 MB, 7% |
| Worker 2 | 0.020 of a core, 1% | 646 MB, 8% |

The largest parts: Kubernetes' own interface on the server, 513 MB;
Cilium, about 160 MB on each machine; the cluster's own store, 79 MB.
The server's disk holds 5.9 GB of its 61. So the cluster itself takes
about 2.7 GB of the 24, and the two workers have about 14 GB between
them for the MVP's components, against the 9 to 12 estimated.

*Flux, the same day: its seven controllers together take about 120 MB
and a hundredth of a core at rest.*

*With storage, the PostgreSQL operator and the three databases, each
empty, the same day:*

| Machine | Processor | Memory |
|---|---|---|
| The server | 0.201 of a core, 10% | 1,578 MB, 19% |
| Worker 1 | 0.051 of a core, 2% | 853 MB, 10% |
| Worker 2 | 0.055 of a core, 2% | 891 MB, 11% |

| Layer | Memory | Processor |
|---|---|---|
| Each database, empty | About 41 MB | Under a hundredth of a core |
| The three together | 124 MB | 0.020 of a core |
| The PostgreSQL operator | 35 MB | 0.004 of a core |
| Storage | 10 MB | 0.001 of a core |
| Flux | 169 MB | 0.007 of a core |

Each database's folder takes 63 MB on its machine's disk. In all the
cluster now takes about 3.2 GB of its 24, and the workers have about
13.8 GB left. **An empty database says little:** what a database takes
with an institution's data in it is not measured here, and is not to be
read from these figures.

*With Keycloak and its operator, the same day: Keycloak at rest, its
`master` realm only, nobody signed in.*

| Machine | Processor | Memory |
|---|---|---|
| The server | 0.217 of a core, 10% | 1,677 MB, 21% |
| Worker 1 | 0.055 of a core, 2% | 1,057 MB, 13% |
| Worker 2 | 0.057 of a core, 2% | 1,365 MB, 17% |

| Layer | Memory | Processor |
|---|---|---|
| Keycloak | 479 MB, of the 1,024 it asks for and the 1,536 it may take | 0.004 of a core |
| Keycloak's operator | 201 MB, of the 450 it asks for | 0.005 of a core |
| Keycloak's database | 64 MB, from 41 when empty | 0.007 of a core |
| Fineract, 24 November 2026 | 1,186 MB at rest after its first start, of the 1,536 it asks for and the 2,048 it may take | 0.13 of a core |
| Fineract's database, both its databases on one cluster | 102 MB | 0.008 of a core |

Keycloak was ready 43 seconds after its pod was made. Its database
holds 13 MB, and that database's folder takes 117 MB on its machine's
disk, from 63 when empty. In all the cluster now takes about 4.1 GB of
its 24, and the workers have about 13.1 GB left. **Keycloak idle says
little:** what it takes with a realm's staff signing in, their sessions
held and its caches warm is not measured here, and is not to be read
from these figures.

*Each further component's use, once it runs here: to record, by
component.*

## 11 · Exit: when the service ends

Nothing to return: `tofu destroy` removes everything.

## 12 · Changes

| Date | What changed | Row |
|---|---|---|
| 2026-10-27 | The page written from the design | FS-1037 |
| 2026-10-28 | How the components interact, in two diagrams (§2) | FS-1045 |
| 2026-10-28 | Its settings (§3) | FS-1046 |
| 2026-11-11 | Built on from 11 November, until production is in Kenya | FS-1192 |
| 2026-11-16 | Applied, in a subscription of its own; its state moved into its own storage the next day | FS-1213 |
| 2026-11-17 | Its code moved to the code's repository, finance-code | FS-1208 |
| 2026-11-17 | The cluster's size and cost (§10) | FS-1217 |
| 2026-11-17 | The cluster's design, in its settings (§3): network, sign-in, hours, the join secret | FS-1217 |
| 2026-11-17 | The cluster built: three machines, all joined; what it uses at rest (§10) | FS-1217 |
| 2026-11-17 | The owner's own trial, for now; the operating system and the ingress set here only | FS-1217 |
| 2026-11-17 | Flux installed, waiting for its key and for main on GitHub | FS-1217 |
| 2026-11-17 | Flux following finance-code's main: what is merged there reaches the cluster | FS-1217 |
| 2026-11-17 | Storage and the databases, in the settings (§3): the trial's shape, not the instance's | FS-1218 |
| 2026-11-17 | Keycloak, in the settings (§3): how it runs and how it is reached, designed before its code | FS-1219 |
| 2026-11-17 | Keycloak running and reached at its name; what it uses at rest (§10) | FS-1219 |
| 2026-11-17 | The staff realm and two-factor sign-in on the trial, in the settings (§3), designed before their code | FS-1219 |
| 2026-11-17 | Storage, the operator and the three databases deployed through Flux; what they use, empty (§10) | FS-1218 |
| 2026-11-23 | The machines started again on the owner's word; Flux applied main, and the staff realm was imported | FS-1219 |
| 2026-11-23 | The address let in replaced with the owner's new one, his provider having changed it; the realm then answered from outside | FS-1219 |
| 2026-11-23 | Two-factor sign-in proved by the owner; each account's default roles, missed by the import, given by hand and added to the file | FS-1219 |
| 2026-11-23 | Fineract on the trial, in the settings (§3): how it runs, its databases, how it is reached and how staff sign in, designed before its code; the owner chose the image built by us and sign-in through Keycloak | FS-1236 |
| 2026-11-23 | The staff realm removed by the owner and imported again from finance-code's main, with each account's default roles | FS-1219 |
| 2026-11-23 | Odoo on the trial, in the settings (§3): how it runs, its database and files, how it is reached and how staff sign in, designed before its code; the owner chose Enterprise, in a private image | FS-1238 |
| 2026-11-23 | Fineract 1.15.0 built from Apache's release into finance-code's registry, pinned by digest | FS-1236 |
| 2026-11-23 | Co-hosting rehearsed on the trial, designed: Roan Capital's own namespace, a network policy and a quota, its own Keycloak; the move waits on the owner's word | FS-1240 |
| 2026-11-24 | The machines started on the owner's word; his address had changed again, and was replaced | FS-1219 |
| 2026-11-24 | Co-hosting rehearsed: Roan Capital moved into `roan-capital`, the old namespaces removed, the realm imported anew | FS-1240 |
| 2026-11-24 | Fineract running in `roan-capital`: our extension and one Spring setting so 1.15 starts; its password sign-in on, refused at the edge, as the owner chose | FS-1236 |
| 2026-11-24 | Odoo moved to 20, the owner's choice, with OCA's auth_oidc ported by us | FS-1238 |
| 2026-11-25 | Fineract signs staff in through Keycloak alone, proved by the owner as `super.admin`: our extension fills four gaps in 1.15's OIDC federation; its screens from the web app's development build, at `core` | FS-1236 |
| 2026-11-26 | Odoo 20.0 Enterprise running at `office`, from our private image, signing staff in through the staff realm alone (OCA's auth_oidc), proved by the owner as `super.admin` | FS-1238 |

## Regulations cited

*Generated from the instrument cards in docs/law/ by tools/citations.js: edit the cards, never this section.*

**[LR-03](../law/LR-03.md) The Central Bank of Kenya (Non-Deposit Taking Credit Providers) Regulations, 2026, Legal Notice No. 191 of 2026.** Regulator: Central Bank of Kenya. Made under: The Central Bank of Kenya Act (Cap. 491), sections 33R, 57(3)(a), (aa) and 57(4); made by the Central Bank of Kenya on 4 September 2026. In force: Yes. A lender already in business applies for a licence or registration within six months of publication (reg 96). Version read: as at 2026-09-29, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/ln/2026/191/eng@2026-09-29).

| Provision | Cited here as | What it requires |
|---|---|---|
| reg 56 | reg 56 | A repayment credited on the day it is paid, applied to due principal, then fees and charges, then interest; early repayment, in whole or part, without notice or penalty (56(3)), and no interest for the remaining term on full early repayment (56(4)) |

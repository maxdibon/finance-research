---
id: liquid-partner-request
name: Partner enquiry to Liquid
kind: outreach
status: draft
law: LR-03
released: 2026.10.16
version: 0.2.0
owner: Commercial lead
classification: Internal
review_ids: [FS-457, FS-464, FS-481, FS-821, FS-822, FS-1237, FS-1243, FS-1256]
last_reviewed: 2026-11-30
---

# Partner enquiry to Liquid

To Liquid Intelligent Technologies (partners PT-01), through its partner
enquiry form or account team (FS-457, FS-464). It asks what its Nairobi
Azure Stack offers today, since the design uses only compute and Blob
storage there (platform-security §9), and about Sophos managed detection
for our own estate (SE-13, SE-14). Send from your own address; the name of
the person you write to stays out of this file.

## What to confirm with Liquid

One list, from everything that waits on Liquid (FS-481). The email below
opens the conversation; the meeting closes these.

| # | To confirm | Why it matters to us |
|---|---|---|
| 1 | Its Nairobi Azure Stack is current: services offered (virtual machine sizes, Blob storage, Key Vault), update cadence, who operates it and from where | The design uses only compute and Blob storage (platform-security §9, FS-461) |
| 2 | A second Kenyan site, and write-once (immutable) storage | Backups in two places, one immutable (SE-10, SE-20); the detail is "Storage, in detail" below |
| 3 | Protection from denial-of-service attacks, firewalls, private networking | SE-03 depends on Liquid |
| 4 | Availability commitments and support response times | Our tier objectives sit on top of theirs (platform-security §3) |
| 5 | Every copy of customer data stays in Kenya; Liquid's own subcontractors | Customers' regulators and data protection |
| 6 | That CBK and SASRA may audit and inspect Liquid as our subcontractor, and that it will sign that clause | Lenders' regulations (reg 31(5)) and banks' outsourcing rules flow down to it (approval pack item 11) |
| 7 | Its certifications (ISO 27001 and others) and audit reports for the data centre | Evidence for our approval pack |
| 8 | Exit: data returned and purged, and help to move | Approval pack item 14 |
| 9 | Sophos managed detection and response: machines covered (servers, laptops, Kubernetes nodes), what it may do without asking, how fast it calls us, where telemetry is processed, price per machine, whether we may resell it | SE-13, SE-14; the incident commitments (FS-466, FS-471) |
| 10 | Partner terms: hosting as an independent software vendor, reselling to financial institutions, in-country billing in shillings, any start-up credits | Runway before the first contract (docs/company/operating-model.md) |
| 11 | Its Azure Stack in Uganda, Tanzania, Rwanda, Zambia, Zimbabwe and Nigeria | The ready markets (FS-105, FS-371) |
| 12 | GPU capacity in Kenya | Self-hosted models (insights IN-08) |
| 13 | Whether consumption on Liquid's Stack counts towards Microsoft's partner programme | Microsoft partner designations (PT-52); unverified |
| 14 | Sophos scanning of files uploaded to our document vault, priced per institution, so customers who want a commercial engine can buy it through Liquid | Identity verification ID-15; ClamAV is the default (FS-525) |

## For the meeting (FS-1237)

The owner meets Liquid; the date is his to confirm. This section is ours and
is not shared; the enquiry above, never sent, is overtaken by the meeting and
by the brief that goes before it.

**What we share, and only once each is ready to leave** (design-system §7):

| What | Number | Ready when |
|---|---|---|
| Our overview, a named copy for Liquid | DC-FS-PF-OVR-002 v1.3 | Reviewed (the owner, 23 November); built from main on 24 November and kept |
| The hosting brief | DC-FS-LT-HST-002 v1.1 | v1.0, issued and read by Allan, Jimmy, Lillian and the owner, was never sent: v1.1 adds a virtual desktop in Kenya, a zero-trust gateway and Intune for our own devices (FS-1242); issued 25 November on the owner's word |

**What we do not share:** any customer's name or data (a licensed lender, a
remittance operator, never by name); our pricing assumptions, the floor's
"public Azure plus 25%" (FS-1212) above all; our security design beyond the
outline in the brief, until a mutual NDA is signed; our legal questions.

**What we want from the meeting, most pressing first:**

1. **Hosting in Kenya for the lender going live.** Liquid's answer to
   sections 2 and 3 of the brief decides whether its production can move to
   Kenya, which would settle LQ-46 (its data on public Azure in South
   Africa), and gives the remittance operator's files a home in Kenya
   (LQ-52).
2. **Prices** by virtual machine size, disk class and storage, which replace
   the floor's assumption (FS-1212): priced both ways, machines of its own
   for one larger institution's instance, and machines shared beneath three
   to five smaller ones' instances, the co-hosting FS-1239 decided (the
   brief says so, without the numbers).
3. **The audit clause** for CBK and SASRA (brief, item 6), and its
   certifications.
4. **A second site and write-once storage** (items 2 and S1 to S10).
5. **Partner terms and Microsoft 365:** reselling, billing in shillings, and
   Microsoft 365 for the institutions we serve, with Intune and Defender.
   Microsoft 365 holds their mail and files outside Kenya today, so it is
   not offered until LQ-63 is answered.

**Afterwards:** what Liquid says goes into partners PT-01 and here, and the
prices into the floor (FS-1212).

### Liquid's reply of 25 November

From its C2 product manager for cloud platforms, at 10:44, kept as an
original in partners/liquid/originals/. **Microsoft 365** stays global,
served from Microsoft's data centres, and Liquid can resell it: LQ-63
stands, and it is not offered until answered. **Hosting:** Azure Stack Hub
is decommissioned; Liquid runs OpenStack on KVM, with Virtuozzo as its
technology partner, and offers virtual machines, Kubernetes as a service,
S3-compatible object storage and block storage, with databases as a
service to come. Our design changes little: we run our own services on
its machines (platform-security §9, FS-1243). The rest of the brief is
not yet answered.

**Now to ask, at the meeting or before it:**

1. **Where:** the OpenStack cloud's sites in Kenya, how many, and how far
   apart; whether every copy, and the platform's own operation, stays in
   Kenya.
2. **Object storage:** S3 Object Lock, by retention set per object and
   holding against Liquid as the operator too; versioning; replication to
   a second Kenyan site; prices per gigabyte a month (the vault's
   question, FS-048, and our S1 to S10, asked again of its S3).
3. **Its managed Kubernetes:** K1 to K9 in platform-security §9, so that
   we can choose between our own Kubernetes on its machines and its
   service.
4. **Databases as a service:** when, which engines, and whether it runs
   in Kenya; until then we run PostgreSQL ourselves.
5. **The brief's open items:** a second site, the audit clause for CBK
   and SASRA, availability and support, certifications, exit, Sophos,
   virtual desktops and a zero-trust gateway in Kenya, partner terms and
   billing in shillings, and Intune and Defender for our own devices.

### The covering email

Sent by the owner with the two kept copies attached (the brief, and the
overview named for Liquid), once the commercial lead has read the brief,
it is issued as v1.0 and its copy for Liquid is built from main. Replace the
bracketed dates.

**Subject:** Hosting our financial platform in Kenya with Liquid: a brief
before we meet

> Dear Liquid partner team,
>
> Dibon Consulting builds software for banks, Saccos, microfinance
> institutions and lenders in Kenya, and we would like Liquid to host our
> customers' platforms in Kenya, and to offer them Microsoft 365 through
> you.
>
> Attached are a short brief on what we would run on your Azure Stack in
> Nairobi and what we would like to confirm with you, and our overview.
> Could we meet on [date], [date] or [date]? A mutual non-disclosure
> agreement before then would let us go into our architecture in detail.
>
> With thanks,
>
> Eric Mokaya\
> Technology Lead, Dibon Consulting\
> +254721214848 · emokaya@dibon.co.ke

### The follow-up email

Drafted on 25 November after Liquid's reply, and sent by the owner at
11:38 to the same people; "[name]" is its product manager for cloud
platforms.

**Subject:** Re: Hosting our financial platform in Kenya with Liquid

> Dear [name],
>
> Thank you for the quick and clear reply. OpenStack suits us well: we run
> our own platform services on virtual machines and Kubernetes, and use
> S3-compatible object storage and block storage, so the move from Azure
> Stack changes little in our design. Reselling Microsoft 365 through
> Liquid is helpful too.
>
> So that our meeting can settle as much as possible, could you or your
> team let us know, or bring to the meeting:
>
> 1. **Where:** the OpenStack cloud's sites in Kenya, how many and how far
>    apart, and whether all copies of our customers' data, and the
>    platform's own operation, stay in Kenya.
> 2. **Object storage:** whether it supports S3 Object Lock, with a
>    retention period per object that holds against everyone, including
>    Liquid as the operator; versioning; replication to a second Kenyan
>    site; and the price per gigabyte a month.
> 3. **Kubernetes as a service:** where its control plane runs and who
>    operates it; its versions and how upgrades are decided; whether we
>    may apply our own hardening and install our own operators; network
>    policies between namespaces and a private API endpoint; access to the
>    control plane's audit logs, kept in Kenya; node pools, and how a
>    cluster's own state is backed up; its availability commitment,
>    support times and price; and whether it is CNCF-conformant.
> 4. **Databases as a service:** when you expect it, which engines, and
>    whether it will run in Kenya.
> 5. **From our brief:** a second Kenyan site; the audit and inspection
>    clause for the Central Bank of Kenya and SASRA; availability and
>    support commitments; certifications; exit terms; Sophos managed
>    detection and response; virtual desktops and a zero-trust access
>    gateway hosted in Kenya; partner terms and billing in shillings; and
>    Intune and Defender for our own devices.
> 6. **Other countries:** which other countries the OpenStack cloud runs
>    in today, or will soon, and whether the same services are offered in
>    each. We are preparing for Uganda, Tanzania, Rwanda, Zambia, Zimbabwe
>    and Nigeria, and in each our customers will need their data held in
>    that country.
>
> Could we meet on [date], [date] or [date]? A mutual non-disclosure
> agreement before then would let us go into our architecture in detail.
>
> With thanks,
>
> Eric Mokaya\
> Technology Lead, Dibon Consulting\
> +254721214848 · emokaya@dibon.co.ke

### Liquid's answers of 25 November

From the same product manager, at 13:14, written into our follow-up and
kept as an original in partners/liquid/originals/ (DR-093). Taken item by
item against what we asked; prices in US dollars a month, as quoted.

**What it settles:**

- **Two sites in Kenya, over 400 km apart.** The primary is in Africa
  Data Centres' facility at Sameer Business Park, Nairobi; the second is
  being brought up in Raxio's data centre in Mombasa, its date not given.
  Primary and recovery would use the two. This is our site A and site B
  (deployment §1), once Mombasa is live.
- **Our own controls on its Kubernetes** (K3, K4 in part). We may harden
  our tenant and install our own operators, and set our own network rules
  in it.
- **Any security product of our choosing** in our tenant: it names
  Sophos, Fortinet, Acronis Cyber Protect, Cloudflare, Microsoft Defender
  for Cloud and Intune. That answers whether we may install them, not
  which managed services Liquid itself runs or resells. Sophos, named in
  FS-712 because it was the one we knew Liquid sold, may not be the only
  one: the next reply asks what it offers for detection and response,
  endpoints, firewalls, backup and file scanning, and with which products
  (item 9). FS-712 stands until it answers.
- **Prices,** on reserved machines: USD 23 a core and 5.75 a GB of memory,
  disks 0.15 a GB, object storage 0.25 a GB, a public address 4, a load
  balancer 2, a VPN 15.
- **Databases as a service** from June or July 2027. Until then we run
  PostgreSQL ourselves, as the design already does.
- **Its other countries:** Kenya, Uganda, Tanzania, Rwanda, Zambia and
  Zimbabwe today, with the same services, and Nigeria from April 2027:
  every ready market (FS-105).

**Its prices against the floor's assumption** (public Azure in South
Africa North plus 25%, FS-1212), servers only, at the floor's shapes:

| Server | Liquid | Azure's list | The floor assumed |
|---|---|---|---|
| 2 cores, 8 GB | 92 | 93 | 116 |
| 8 cores, 32 GB | 368 | 371 | 464 |
| 8 cores, 64 GB | 552 | 491 | 613 |
| A lender on its own, warm standby: 6 control servers, 6 workers | 2,760 | 2,781 | 3,477 |

The comparison assumes one class of machine, and that Liquid's "core" is
a virtual CPU, one hyperthread, as Azure's is. If it is a physical core
with both its threads, Liquid costs about half as much as shown; if its
cores are shared at a high overcommit, less is bought than on Azure.
Both are asked in the next reply, with its machine and disk classes.

Liquid's servers cost about what Azure lists in South Africa, a fifth
below the floor's assumption. Liquid calls them reserved prices, but not
for what term: if it offers annual or longer terms at lower rates, the
floor's "servers reserved a year" column, 38% off, may not be lower than
Liquid. The second reply asks. Its disks (0.15 a GB) and its VPN (15 against Azure's 139) are
cheaper. **Object storage is the exception:** 0.25 a GB is about eleven
times Azure's hot tier (0.022). At S10's 6 TB a site for a large
institution, that is USD 1,500 a site a month, about KES 190,000, where
the floor assumed under USD 170. Either the figure is to be confirmed (0.025
would sit near Azure's), or our older records go on our own object storage on
its disks (S5's alternative) or on a cheaper tier, if it has one.

**The owner's working assumption** (26 November): the figure is a
misquote, and the floor keeps its own assumption, Azure's list plus 25%,
until Liquid answers the second reply (FS-1212).

**What it does not yet answer** (to ask at the meeting):

1. **Object Lock** (S2, S3). "Yes", with versioning, replication and
   retention not taken one by one. Its explanation is about access, that
   once we change the tenant's password Liquid is locked out. A retention
   lock is a different thing: no one, our own administrator included, may
   delete or shorten it until it ends. We need S3 Object Lock in
   compliance mode, and whether Liquid, as the operator, can remove it
   beneath the tenant.
2. **Who operates the Kubernetes control plane, and from where** (K1).
   The portal answers how we manage our tenant, not who runs the control
   plane.
3. **Upgrades** (K2). It upgrades "whenever there's an update available".
   Our releases are tested on pinned versions: we need to choose when our
   clusters are upgraded, or this decides for our own RKE2.
4. **The private API endpoint** (K4), **the control plane's audit logs**
   (K5): kept in Kenya, and for how long. **Node pools** (K6): its five
   nodes a cluster read as its own shape or as a proposal for us; their
   sizes; one pool per institution. **Backups of the cluster's state**
   (K7). **CNCF conformance and how we leave** (K9).
5. **Whether the managed Kubernetes costs more** than the machines
   beneath it, and the reservation's term.
6. **Availability and support commitments** (item 4, K8).
7. **The audit clause for CBK and SASRA** (item 6). Mombasa is in Raxio's
   data centre and Nairobi in Africa Data Centres': each is Liquid's own
   subcontractor (item 5), and the clause reaches them too.
8. **Certifications** (item 7), **exit terms** (item 8), **virtual
   desktops and a zero-trust gateway** hosted in Kenya, **partner terms
   and billing in shillings** (item 10).
9. **Every copy, and the platform's own operation, in Kenya** (item 5):
   implied by the two sites, not said.
10. **Mombasa's date**, and until then whether a second site exists for
    the lender going live.
11. **Databases as a service:** which engines, and in Kenya.
12. **A firewall,** not priced; and its other countries' prices.

**The meeting and the NDA:** neither date nor NDA is answered yet.

**Where this leaves the choice of Kubernetes** (platform-security §9).
Its answers so far meet K3 and part of K4. K2 leans towards our own
RKE2 on its machines, unless we may choose the timing of upgrades; K1,
K5, K7 and K9 decide it.

### Our second reply

Sent by the owner at 17:52 on 25 November, to the same people, after
Liquid's answers; "[name]" is its product manager for cloud platforms.
Its questions are grouped by who at Liquid answers them: technical,
service levels and support, security and assurance, commercial, and
legal and regulatory, so that those beyond the product team can be
passed on. It asks openly which managed security services Liquid runs
or resells, Sophos among others (FS-712 stands until it answers); what
a core is, and its machine and disk classes; its terms and discounts,
annual and longer; and the contract terms LQ-66 turns on. **The meeting
is not asked for a third time:** it was asked in the brief's email and
in the follow-up, and whether to ask again waits on Liquid's answer. The
text as drafted, which the owner sent without its closing request for
dates:

**Subject:** Re: Hosting our financial platform in Kenya with Liquid

> Dear [name],
>
> Thank you for such full answers. The two sites, the freedom to harden
> our own tenant and the prices move us a long way. To turn them into a
> design, and into a price for the institutions we serve, we need some
> points in more detail.
>
> We have grouped them by who at Liquid is best placed to answer: the
> technical questions for you and your team, and the others for whoever
> handles service levels, security and compliance, commercial terms and
> contracts. Please pass on any that sit with colleagues, and bring them
> to the meeting if they can join. A short written answer to any of them
> before we meet would help us prepare.
>
> A. TECHNICAL
>
> A1. Sites
>
> a. When the Mombasa site goes live, and whether virtual machines,
>    block storage, object storage and Kubernetes are all offered there
>    from the start.
>
> b. The link between Nairobi and Mombasa: the bandwidth and latency a
>    tenant can expect.
>
> A2. Object storage
>
> a. Which platform and version it runs on (Virtuozzo Infrastructure,
>    and which release).
>
> b. Object Lock: whether both governance and compliance modes are
>    offered, with a default retention per bucket and legal holds; and
>    whether any administrative tool can remove or shorten a
>    compliance-mode lock, or delete a locked object, its bucket or the
>    tenant, before the retention ends.
>
> c. Storage classes, like Azure's hot, cool, cold and archive tiers:
>    which classes you offer, and for each the disk type and how many
>    copies are kept, across what failure domains.
>
> d. Whether lifecycle rules can move objects to a cheaper class after a
>    time, or only delete them when they expire.
>
> e. Replication to Mombasa: whether a bucket can be replicated
>    automatically to one at the second site, and whether the replica
>    keeps the original's lock and retention.
>
> f. Encryption at rest: whether it is on by default, and who holds the
>    keys.
>
> g. Whether our storage endpoint can be reached only from our own
>    private network, with no access from the internet.
>
> h. A last offline copy: whether you offer tape or an offline vault in
>    Kenya.
>
> A3. Kubernetes as a service
>
> a. Where the control plane (master nodes) runs, in our project or in
>    Liquid's, and whether it can run as three masters for high
>    availability.
>
> b. Upgrades: which Kubernetes versions you offer today, and how soon a
>    new release follows upstream. Above all, do we decide when each of
>    our clusters is upgraded, or does Liquid upgrade them? We test each
>    of our releases on a fixed Kubernetes version, so we need to choose
>    the timing ourselves.
>
> c. The network plugin: whether it is Cilium or another that enforces
>    network policies between namespaces; and whether the Kubernetes API
>    can have a private endpoint with no public address.
>
> d. Audit logs of the Kubernetes API: whether they are switched on,
>    whether we can read and export them, and how long they are kept.
>
> e. Node groups: whether we choose the size of each, and may have a
>    group for each institution we serve; the nodes' operating system;
>    and whether we may reach a node directly.
>
> f. Cluster backups: how the cluster's own state (etcd) is backed up,
>    how often, by whom, and how a cluster is restored.
>
> g. Whether it is CNCF-certified Kubernetes, so that what we build on
>    it runs the same elsewhere.
>
> A4. Machines, disks and network
>
> a. Machine classes: whether you offer more than one, such as
>    general-purpose, compute-optimised and memory-optimised machines;
>    the processor model and generation behind each; and the ratio of
>    memory to cores you allow.
>
> b. What a core is: a virtual CPU (one hyperthread) or a physical core
>    with both its threads; whether cores and memory are shared with
>    other tenants and, if so, at what overcommit ratio; and whether
>    dedicated cores, or a dedicated host for one institution, are
>    offered.
>
> c. Disk classes: whether the USD 0.15 per GB is for SSD or hard disk,
>    and the classes offered with their performance (IOPS and
>    throughput).
>
> d. Firewall, web application firewall and protection from
>    denial-of-service attacks: what each does and where it sits.
>
> e. GPU machines in Kenya, if you offer them.
>
> A5. Databases as a service
>
> Which engines (PostgreSQL in particular), and whether backups with
> point-in-time recovery are included.
>
> A6. Other countries
>
> Whether object storage and Kubernetes are offered in each country
> today, as in Kenya.
>
> B. SERVICE LEVELS AND SUPPORT
>
> a. The availability commitment for machines, block storage, object
>    storage, the network and the Kubernetes API, and the service
>    credits when it is missed.
>
> b. Support hours, how we raise a case, and response times by severity.
>
> c. Planned maintenance: how much notice we receive, and whether it can
>    be agreed with us.
>
> d. How soon Liquid tells us of an outage affecting our tenant.
>
> C. SECURITY AND ASSURANCE
>
> a. Who can reach our tenant: which of Liquid's people can reach our
>    machines, storage or clusters, from which countries, how that
>    access is approved, and whether it is logged and the logs shown to
>    us.
>
> b. Certifications for the cloud and for each data centre: ISO 27001
>    and any others you hold (PCI DSS, SOC 2, the data centres' Uptime
>    tier), with copies of the certificates and the latest audit
>    reports, under NDA.
>
> c. How soon Liquid tells us of a security incident affecting our
>    tenant.
>
> d. Managed security services: beyond what we may install ourselves,
>    which services Liquid itself runs or resells. You mention Sophos,
>    Fortinet, Acronis Cyber Protect, Cloudflare and Microsoft Defender;
>    we are interested in managed detection and response with a security
>    operations centre watching round the clock, endpoint protection,
>    managed firewalls, backup, and scanning of the files our customers
>    upload. For each: the products behind it, whether it is run from
>    Kenya, where its telemetry is processed, what it may do without
>    asking us (isolating a machine, for example), and how quickly it
>    calls us.
>
> D. COMMERCIAL
>
> a. Object storage: the price per GB a month for each storage class,
>    with any minimum storage period, retrieval charge or request
>    charge. We would also like to confirm the USD 0.25 per GB: which
>    class it is for, and whether it covers the redundant copies. It is
>    about ten times what we see elsewhere for standard storage, so we
>    would like to be sure of it before we build our prices on it.
>
> b. Replication to Mombasa and traffic between the sites; data leaving
>    the cloud.
>
> c. Machines: whether USD 23 a core and USD 5.75 a GB of memory apply
>    to every machine class, and the prices of dedicated cores,
>    dedicated hosts and each disk class.
>
> d. Kubernetes: whether a managed cluster costs more than its machines
>    at the rates you gave, master nodes included.
>
> e. Terms and discounts: what commitment the rates you gave assume
>    (month to month, or a reserved term, and how long); whether you
>    offer annual pricing, and terms of two or three years, at lower
>    rates, paid monthly or in advance, and those rates; discounts for
>    committed spend or volume; whether prices are fixed for the term;
>    and the rates with no commitment.
>
> f. Snapshots; firewall, web application firewall and protection from
>    denial-of-service attacks; GPU machines.
>
> g. Currency: billing in US dollars or shillings, and at what exchange
>    rate.
>
> h. Partner terms: hosting as an independent software vendor, reselling
>    to financial institutions, and any start-up credits; the terms for
>    reselling Microsoft 365; and the managed security services in C(d),
>    priced per machine or per institution, and whether we may resell
>    them to the institutions we serve.
>
> i. Virtual desktops and a zero-trust access gateway hosted in Kenya,
>    and their prices.
>
> j. Whether prices are the same in your other countries.
>
> E. LEGAL AND REGULATORY
>
> Our customers are lenders, banks and SACCOs, so their regulators'
> rules reach their suppliers, and through us, Liquid. These we would
> like to see in the contract:
>
> a. Data in Kenya: that every copy of our data stays in Kenya, backups,
>    snapshots and replicas included; and, in each of your other
>    countries, in that country.
>
> b. Access from outside Kenya: whether support or operations staff
>    outside Kenya (your support line is in South Africa) can reach our
>    tenant, and if they can, whether the contract can rule it out or
>    name it.
>
> c. Audit and inspection: a clause allowing the Central Bank of Kenya,
>    SASRA and each institution to audit and inspect Liquid as our
>    subcontractor, including the data centres in Nairobi and Mombasa.
>
> d. Subcontractors: the list of those who hold or can reach our data,
>    the data centres' operators among them, and notice before it
>    changes.
>
> e. Data protection: a data processing agreement under Kenya's Data
>    Protection Act, with Liquid as our sub-processor, and notice of any
>    breach within an agreed time.
>
> f. Locked records: that Liquid will not delete records still under a
>    retention lock, even when the contract ends or a bill is disputed.
>
> g. Requests from authorities: that Liquid tells us of any request for
>    our data, where the law allows.
>
> h. Exit: our data returned in standard formats, its deletion
>    certified, the notice period, and help to move.
>
> i. A mutual non-disclosure agreement before the meeting, so that we
>    can share our architecture, and you your audit reports.
>
> With thanks,
>
> Eric Mokaya\
> Technology Lead, Dibon Consulting\
> +254721214848 · emokaya@dibon.co.ke

## Storage, in detail (FS-821, FS-822)

Written for Azure Stack Hub, which Liquid has since decommissioned
(25 November, FS-1243): the questions stand, asked again of its
S3-compatible storage (For the meeting, item 2).

Records of money are kept seven years, twelve for some loans, so storage
is most of an instance's long-run cost. Microsoft's documentation for
Azure Stack Hub (read 2026-10-14) gives its Blob storage general-purpose
v1 accounts, locally redundant, with immutable blobs through the API from
release 2008, and access tiers and soft delete not yet supported; Azure
proper has tiers, lifecycle rules and locked retention. So we plan the
tiers ourselves (recon §11): what Liquid offers decides how. Ask these at
the meeting, or send them as a list once it is booked.

| # | To confirm | Why it matters to us |
|---|---|---|
| S1 | The Azure Stack Hub release in Nairobi, and how often it is updated | Immutable blobs need release 2008 or later; features follow the release |
| S2 | Immutable blobs offered to tenants: a time-based retention policy that can be locked, legal holds, and protection per version | Records that no one may change or delete before their retention ends (SE-20; recon §10) |
| S3 | Whether Liquid, as the operator, can remove or shorten a locked retention policy, and under what procedure | A lock that holds against everyone, the host included, is what regulators expect of such records |
| S4 | Storage tiers or lifecycle rules: on the roadmap, or in another Liquid storage service hosted in Kenya (S3-compatible or otherwise) | Older records moved to cheaper storage automatically |
| S5 | Prices: Blob storage per GB a month; virtual disks by class (standard hard disk, premium SSD); transactions; traffic between Kenyan sites | Whether we use Blob storage for older records, or run our own object storage (Ceph) on Liquid's disks |
| S6 | Durability: how many copies local redundancy keeps, across how many failure domains; replication to a second Kenyan site | Our site B (deployment §1) |
| S7 | An offline or tape service for a last copy | SE-20's offline copy |
| S8 | How storage endpoints are kept off the internet, since the Stack's storage has no firewall or virtual-network rules | Storage reachable only from an institution's own instance (SE-05) |
| S9 | Encryption at rest, and whether we may hold the keys | Data encrypted under keys we control, as our backups are before they leave (SE-20); Restricted fields are already encrypted by us (SE-27) |
| S10 | Dense hard-disk capacity for our own object storage: about 6 TB per site for each large institution at our scale target, more for the largest | The scale target (quality.md) |

**Subject:** Partnership: Azure Stack hosting and Sophos MDR for a Kenyan
financial-software company

> Dear Liquid partner team,
>
> Dibon Consulting builds software for banks, Saccos, microfinance
> institutions and payment providers in Kenya: collections, a payments
> gateway, lending and Sacco systems, core banking, reconciliation and
> messaging. Our customers need their data held in Kenya, and we would
> like Liquid to host our platform and to work with us as a partner.
>
> Could you tell us:
>
> 1. **Azure Stack in Nairobi today:** the services available (virtual
>    machine sizes, Blob storage, Key Vault, and anything else), a second
>    Kenyan site for backups and recovery, availability commitments, and
>    protection from denial-of-service attacks.
> 2. **Storage for records kept seven years or more:** immutable
>    (write-once) storage, storage tiers, and prices by class. We have a
>    short list of questions to bring to the meeting.
> 3. **The partner programme:** the terms for an independent software
>    vendor hosting on Liquid and reselling to financial institutions,
>    and in-country billing.
> 4. **Sophos managed detection and response,** and Sophos endpoint
>    protection, for our own servers and staff laptops: what is included,
>    where the telemetry is processed, and whether we may offer it to our
>    customers, including Sophos scanning of the files our customers upload.
> 5. **GPU capacity** in Kenya, for models we would run ourselves.
> 6. **Regulators' access:** our customers' regulators require audit and
>    inspection rights over us and our subcontractors. Would Liquid accept
>    such a clause, and can you share your certifications and audit
>    reports?
>
> Could we meet in the next two weeks? I'm flexible Tuesday to Thursday,
> between 10am and 6pm.
>
> With thanks,
>
> [Your name]\
> Technology Lead, Dibon Consulting\
> +254 792 745 509 · [your email]

## Regulations cited

*Generated from the instrument cards in docs/law/ by tools/citations.js: edit the cards, never this section.*

**[LR-03](../law/LR-03.md) The Central Bank of Kenya (Non-Deposit Taking Credit Providers) Regulations, 2026, Legal Notice No. 191 of 2026.** Regulator: Central Bank of Kenya. Made under: The Central Bank of Kenya Act (Cap. 491), sections 33R, 57(3)(a), (aa) and 57(4); made by the Central Bank of Kenya on 4 September 2026. In force: Yes. A lender already in business applies for a licence or registration within six months of publication (reg 96). Version read: as at 2026-09-29, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/ln/2026/191/eng@2026-09-29).

| Provision | Cited here as | What it requires |
|---|---|---|
| reg 31 | reg 31(5) | Material services may be outsourced, but never the final decision to lend, management and control, the board's decisions, determining compliance with the law (31(1)(d)), or managing the loan book; the lender stays liable for its provider; the Central Bank told thirty days before, with the provider's background, owners and directors (31(3)); the contract gives the Central Bank oversight of, and access to, the provider's premises, books, records, systems and staff (31(5)) |

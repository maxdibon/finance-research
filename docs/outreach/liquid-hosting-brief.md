---
id: liquid-hosting-brief
name: Hosting brief for Liquid — the words of the brief we share before the meeting
kind: outreach
status: draft
released: unreleased
owner: Commercial lead
classification: Internal
review_ids: [FS-1237, FS-457, FS-464, FS-481, FS-821, FS-822]
last_reviewed: 2026-11-24
---

# Hosting brief for Liquid

The brief we share with Liquid Intelligent Technologies (partners PT-01)
before the owner's meeting with it: what we would run on its Azure Stack in
Nairobi, what we need it to confirm, Microsoft 365 for our customers through
it, and how we would like to work together (FS-1237). Our own preparation,
which is not shared, is in liquid-partner-request.md, "For the meeting".

**Number:** DC-FS-LT-HST-002

Built by `node design/system/brief.js docs/outreach/liquid-hosting-brief.md`;
a copy for Liquid, once reviewed and issued, with
`--for "Liquid Intelligent Technologies" --client liquid`. What is shared:
no customer's name or data, none of our pricing assumptions, and our
security design in outline only, until a mutual NDA is signed. Everything
between the two markers below is printed; nothing else is.

<!-- document -->
**Kicker:** A brief for Liquid Intelligent Technologies
# Hosting Dibon's financial platform in Kenya, with Liquid
**Lead:** We would like Liquid to host our customers' platforms in Kenya,
and to offer them Microsoft 365 through Liquid. This brief says what we
would run, what we need to confirm with you, and how we would like to work
together, so our meeting can settle as much as it can.

## 1 · Who we are

Dibon Consulting builds software for banks, Saccos, microfinance
institutions, lenders and payment providers in Kenya: collections, a
payments gateway, lending and Sacco systems, core banking, reconciliation
and messaging, and the back office around them on Odoo and Zoho. Our
overview, enclosed, says more. Our customers are regulated by the Central
Bank of Kenya and by SASRA, and they need their data held in Kenya.

## 2 · What we would run on Liquid's Azure Stack

- **One isolated instance for each institution,** as our overview says:
  its own databases, keys, sign-in and backups, and no institution's data
  reachable from another's. A larger institution's instance runs on
  machines of its own; smaller institutions of one kind share the machines
  beneath their instances, a few to each, to keep their cost down. It is
  the same build we run on an institution's own premises.
- **Virtual machines and Blob storage only.** We run Kubernetes,
  PostgreSQL, our key store and our monitoring ourselves, so that every
  service, and the data it records about itself, stays in Kenya.
- **Records kept for years:** records of money are kept seven years, some
  loans twelve, so storage is most of an instance's long-run cost. We
  keep backups in two places, one of them write-once.
- **Two sites in Kenya** for each institution that needs warm standby.
- **Size:** each set of machines is small: a few virtual machines and
  their disks, and object storage that grows with its institutions'
  records. We will size the first ones with you against our first
  production instances; until then, we would like your prices by virtual
  machine size, by disk class and per terabyte of storage a month.
- **Who is coming:** a lender going live this month, its licence in
  progress, and further lenders, Saccos, a bank channel for small
  businesses and a remittance operator in conversation.

## 3 · What we need to confirm with you

| # | To confirm | Why it matters to us |
|---|---|---|
| 1 | The services on your Nairobi Azure Stack today: virtual machine sizes, Blob storage, Key Vault; its release and how often it is updated; who operates it, and from where | We plan on compute and Blob storage only |
| 2 | A second Kenyan site, and write-once (immutable) storage | Backups in two places, one that no one can change |
| 3 | Protection from denial-of-service attacks; firewalls; private networking | Each institution's instance reachable only as it should be |
| 4 | Availability commitments and support response times | Our own commitments to institutions sit on yours |
| 5 | That every copy of customer data stays in Kenya, and who your own subcontractors are | Our customers' regulators and the Data Protection Act |
| 6 | That the Central Bank of Kenya and SASRA may audit and inspect Liquid as our subcontractor, and that you will sign that clause | Regulated institutions' outsourcing rules flow down to us, and to you |
| 7 | Your certifications (ISO 27001 and others) and the data centre's audit reports | Evidence each institution gives its regulator |
| 8 | At exit: data returned and purged, and help to move | What each institution's contract promises |
| 9 | Sophos managed detection and response: what it covers (servers, laptops, Kubernetes nodes), what it may do without asking, how fast it calls us, where its data is processed, its price per machine, and whether we may resell it | For our own estate, and to offer our customers |
| 10 | Partner terms: hosting as a software vendor, reselling to financial institutions, billing in Kenyan shillings, and any start-up credits | How we price our customers' hosting |
| 11 | Your Azure Stack in Uganda, Tanzania, Rwanda, Zambia, Zimbabwe and Nigeria | The markets we can enter next |
| 12 | GPU capacity in Kenya | Models we would run ourselves, in Kenya |
| 13 | Whether use of your Azure Stack counts towards Microsoft's partner programme | Our standing as a Microsoft partner |
| 14 | Sophos scanning of the files our customers upload, priced for each institution | A commercial scanner for the institutions that want one |
| 15 | Virtual desktops hosted in Kenya, on your Azure Stack or another service of yours, for our staff and consultants who work with customers' data; and their price | Customers' data worked on in Kenya, never on the laptop in front of us |
| 16 | A zero-trust access gateway with its point of presence in Kenya, that checks the device and the person before any work is reached: a service of yours, or your machines for our own | Our team's and institutions' connections only through a known and managed device |

### Storage, in detail

| # | To confirm | Why it matters to us |
|---|---|---|
| S1 | The Azure Stack Hub release in Nairobi, and its update cadence | Write-once blobs need a recent release |
| S2 | Write-once blobs for tenants: a retention policy that can be locked, legal holds, protection by version | Records no one may change or delete before their time |
| S3 | Whether Liquid, as the operator, can remove or shorten a locked retention policy, and by what procedure | A lock that holds against everyone, the host included |
| S4 | Storage tiers or lifecycle rules, on your roadmap or in another storage service you host in Kenya | Older records moved to cheaper storage by themselves |
| S5 | Prices: Blob storage per gigabyte a month; disks by class; transactions; traffic between Kenyan sites | Whether we keep older records in Blob storage or in our own object storage on your disks |
| S6 | How many copies local redundancy keeps, across how many failure domains; replication to a second Kenyan site | The second site |
| S7 | An offline or tape service for a last copy | One copy out of reach of any attack |
| S8 | How storage endpoints are kept off the internet | Storage reachable only from an institution's own instance |
| S9 | Encryption at rest, and whether we may hold the keys | Data encrypted under keys we control |
| S10 | Dense disk capacity for our own object storage: about 6 TB a site for each large institution, more for the largest | Room to grow |

## 4 · Microsoft 365 for our customers

We would like to offer the institutions we serve Microsoft 365, with
Intune and Defender for their devices, bought through Liquid as a Microsoft
cloud partner, with Dibon setting it up and supporting it day to day. We
would like to know:

1. Your terms for Microsoft 365 as a Microsoft cloud partner, and whether
   Dibon would resell under you or refer institutions to you.
2. Where Microsoft 365 data for a Kenyan institution is kept today, whether
   Microsoft's planned region in Kenya is open or when it will be, and
   whether a tenant's data can be held in Kenya.
3. Who supports each institution's tenant first: Liquid, or Dibon with
   Liquid behind it.
4. Whether Intune, Defender and Sophos can be bundled for an institution.
5. What you provide for a regulated institution's outsourcing notice to
   its regulator: where its data is held, and the regulator's rights of
   audit.
6. Intune and Defender for Dibon's own devices too, priced per device:
   every device we issue to our team is managed.

## 5 · How we would like to work together

- A technical session with your Azure Stack team on sections 2 and 3.
- Your price list for the services in section 2, and for Microsoft 365.
- A draft partner agreement.
- A mutual non-disclosure agreement before we share our architecture in
  detail.

> We would like to have our first institution's instance in Kenya on
> Liquid as early as you can confirm sections 2 and 3: tell us what you
> need from us to start.

**Our contact:** Eric Mokaya, Technology Lead, Dibon Consulting ·
+254721214848 · emokaya@dibon.co.ke
<!-- end -->

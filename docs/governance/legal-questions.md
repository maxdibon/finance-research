---
id: legal-questions
name: Legal questions — what we need counsel to answer, and what each answer changes
kind: register
status: living
law: LR-03
released: 2026.10.16
owner: Compliance and risk officer
classification: Internal
review_ids: [FS-400, FS-624, FS-673, FS-740, FS-742, FS-744, FS-762, FS-807, FS-814, FS-830, FS-899, FS-989, FS-1004, FS-1010, FS-1023, FS-1029, FS-1035, FS-1033, FS-1042, FS-1052, FS-1058, FS-1061, FS-1066, FS-1077, FS-1078, FS-1081, FS-1095, FS-1098, FS-1134, FS-1140, FS-1178, FS-1183, FS-1185, FS-1192, FS-1200, FS-1202, FS-1212, FS-1221, FS-1222, FS-1224, FS-1227, FS-1228, FS-1230, FS-1233, FS-1235, FS-1237, FS-1239, FS-1242]
last_reviewed: 2026-11-24
---

# Legal questions

**What this tracks:** every question we need a lawyer to answer, where it
came from, whose it is, and, once answered, what the answer changed in the
design (FS-742). A document that raises a question cites its LQ id here
instead of holding the question itself, so nothing is asked twice or
lost.

**Rules for this file:**

1. **Whose question it is** decides who pays for the answer: *Dibon* for
   our own position and our design; *Institutions* where the answer
   binds every lender we serve, which Dibon asks once and shares; *an
   institution* by name only where it is that institution's alone, and
   then it goes to its own counsel through its delivery map.
2. **Questions for an institution, not a lawyer,** stay in its delivery
   map's open answers (docs/customers/).
3. **Status:** *Open* (not yet asked), *With counsel* (asked, with the
   date), *Answered* (with the date and the answer's source).
4. **An answer is applied before the row closes:** the design changed,
   or confirmed, with the register row that did it.

**Counsel:** none engaged yet. Bowmans Kenya is the first choice
(partners PT-43, decision SD-12); the approach is drafted
(outreach/legal-partner-request.md).

## The register

| Id | Question | Raised in | Whose | Law | Status | Designed meanwhile | Refs |
|---|---|---|---|---|---|---|---|
| LQ-01 | Do fees and penalties count within the cap on interest owed on a non-performing loan, and does "outstanding principal amount" mean principal when the loan became non-performing, or principal now? | lender-rules §9 | Institutions | CBK lender regulations reg 29 (LR-03) | Open | Yes, they count; principal at non-performance | FS-400 |
| LQ-02 | On a rollover or restructure of a non-performing loan, does the cap carry over? | lender-rules §9 | Institutions | Reg 29 (LR-03) | Open | Yes, it carries over | FS-400 |
| LQ-03 | Is the effective annual rate acceptable to CBK as the APR, and is mandatory insurance a third-party cost? | lender-rules §9 | Institutions | Reg 59 (LR-03) | Open | The effective annual rate; insurance as a third-party cost | FS-400 |
| LQ-04 | Is a loan non-performing "after thirty days" counted from the due date? | lender-rules §9 | Institutions | Reg 57 (LR-03) | Open | Counted from the due date | FS-400 |
| LQ-05 | Are 08:00 to 18:00, Monday to Saturday, the "working hours" within which a borrower may be contacted about collection? | lender-rules §9 | Institutions | Reg 30 (LR-03) | Open | Those hours, held by quiet hours (MS-15) | FS-400 |
| LQ-06 | Does reg 54(7)'s thirty days' notice apply when the borrower asks for the restructure, delaying relief to a borrower in distress? And is the restructure itself governed by reg 28(3), which allows it on the borrower's request or with prior notice, rather than by reg 54(7), which governs any variation of a loan agreement? | JN-06 §4; lender-rules (FS-869) | Institutions | Regs 28(3), 54(7) (LR-03) | Open | The design waits the thirty days; Roan Capital told the reading is being confirmed, its counsel's view invited (FS-876) | FS-624, FS-869, FS-876 |
| LQ-07 | Must a guarantor consent to a restructure that raises or extends their exposure, and what happens to the guarantee if they will not? | JN-06 §4 | Institutions | Reg 42 (LR-03); the law of guarantees | Open | Consent asked; the restructure held without it | FS-624 |
| LQ-08 | Is an unplaced payment that cannot be returned held "in a fiduciary capacity" (abandoned after two years) or as a "credit memo" (five years)? Do the Act's regulations add anything? | JN-16 §5 | Institutions | Unclaimed Financial Assets Act ss.13, 14 (LR-38) | Open | Kept in suspense, reported in the morning report; the payer written to before any report | FS-673 |
| LQ-09 | Which of Dibon's services need CBK authorisation as a payment service provider today, and which would under the 2026 Bill? | compliance LC-06 | Dibon | National Payment System Act s.2; the NPS Bill, 2026 | Open | Money never passes through Dibon; we apply for our own authorisation (FS-031) | FS-031, FS-376 |
| LQ-10 | May a lender send borrowers reminders and offers on WhatsApp, under Meta's commerce rules for financial services and the lender regulations' contact rules? | FS-165 | Institutions | Reg 30 (LR-03); Meta's business policy | Open | WhatsApp left out of R1 until answered (FS-674); notices and links only | FS-165, FS-737 |
| LQ-11 | In the NDA with an institution: should the indemnity be capped, and should disputes go to arbitration rather than the courts? | The NDA's internal note (clients/, out of git) | Dibon | Contract | Open | Uncapped; the courts of Kenya | FS-740 |
| LQ-12 | May an identity vendor supply credit-bureau reports, under its own bureau subscription, to a lender through our platform; and may it resell national-register lookups under its own access agreement? | partners PT-53 (FS-762) | Institutions | CRB Regulations 2020 reg 2 (LR-06); the register's access terms; Data Protection Act s.25 | Open | Bureau reports only through the institution's own subscription (crb CR-01); register lookups through our own connection (PT-29), or a vendor that shows its access agreement (FS-202) | FS-202, FS-447, FS-762 |
| LQ-13 | May a lender charge a minimum number of days' interest when a loan is repaid early (the prototype's 14 days), given reg 56(3) and (4): early repayment without penalty, and no interest for the remaining term? | FS-807 | Institutions | CBK lender regulations reg 56 (LR-03) | Open | No: the vocabulary cannot express it, and interest is charged only to the repayment date | FS-807 |
| LQ-14 | Do a non-deposit-taking lender's fees attract excise duty at 20%, as fees of a digital lender or of a financial institution under the Excise Duty Act; and must the duty be shown on top of each fee in the key information document? | product-versions (FS-814) | Institutions | Excise Duty Act, First Schedule, Part II, paragraphs 4 and 6 | Open | Yes: 20% on every fee, never on interest or insurance premiums, shown with each fee and in the total cost of credit | FS-814 |
| LQ-15 | What is the "cooling off period" a credit policy must state (reg 25(2)(f)): a time after signing in which a borrower may withdraw without charge, a wait before a new loan, or either as the lender defines it; and does the Consumer Protection Act, which reg 25(1) names, set one? | product-versions (FS-830) | Institutions | CBK NDTCP Regulations 2026 reg 25(2)(f) (LR-03); Consumer Protection Act (not yet in the law register) | Open | The lender defines it in its credit policy; we ask each institution which it means and how long | FS-830 |
| LQ-16 | Which regulation sets how often a guarantor receives statements: reg 47(2), as Roan Capital's product document cites, when reg 47 has no paragraph (2); or reg 39(3), which requires a guarantor to be kept informed through periodic statements, without saying how often? | Roan Capital's product (FS-869) | Institutions | Regs 39(3), 47 (LR-03) | Open | Periodic statements to each guarantor, at the frequency the product states; Roan Capital told the reading is being confirmed, its counsel's view invited (FS-876) | FS-869, FS-876 |
| LQ-17 | Reg 30(4)'s "notice of thirty days" before selling movable security: calendar or working days, counted from the notice's delivery; and does it replace the Act's five working days (MPSR Act s.73) or come on top of the default notice's time to pay (MPSR Act s.67)? | lender-rules §2.11 | Institutions | Reg 30(4) (LR-03); MPSR Act s.67, s.73 (LR-23) | Open | Thirty calendar days from delivery of the sale notice, given only after the default notice's time to pay has run | FS-899 |
| LQ-18 | When a lender repossesses a vehicle under the MPSR Act, do the Auctioneers Rules' steps apply (their r.5 yields where another law provides otherwise), and must a licensed auctioneer act? If they apply, how do they sit with reg 30(4) (LR-03): may its thirty days run alongside the Rules' seven-day redemption notice, given a sale must fall seven to fourteen days after the advertisement (Auctioneers Rules r.12(1)(f))? | lender-rules §2.11 | Institutions | Reg 30(1)(l), 30(4) (LR-03); Auctioneers Act s.9, s.23 (LR-41); Auctioneers Rules r.5, r.12 (LR-43); MPSR Act s.72 (LR-23) | Open | A licensed auctioneer acts and follows the Rules; the sale date is set first, at least thirty days after the sale notice, and the Rules' steps scheduled back from it | FS-899 |
| LQ-19 | Is a logbook loan, the vehicle jointly registered with the lender, a security right under the MPSR Act, or a hire-purchase agreement; and if hire purchase, may the lender repossess without a court once two-thirds is paid? | lender-rules §2.11; Roan Capital RC-08 | Institutions | MPSR Act s.65(4) (LR-23); Hire-Purchase Act s.15 (LR-42) | Open | A security right; a product marked hire purchase refuses repossession without a recorded court order once two-thirds of its price is paid | FS-899 |
| LQ-20 | When a loan is paid to a supplier for goods, and the goods are faulty or never arrive, may the borrower withhold repayment, and must the lender pursue the supplier? What must the agreement and the key information document say about it? | docs/products/loan-kinds.md | Institutions | Reg 54 (LR-03) | Open | The partner's agreement refunds returned or undelivered goods to the loan; the borrower's agreement says so, and a complaint about the goods pauses collection on that draw (JN-08) | FS-989 |
| LQ-21 | For goods financed as their own security (a motorbike, equipment), is the lender's title a hire-purchase agreement or a security right under the MPSR Act, and which steps then apply to repossession? (with LQ-19) | docs/products/loan-kinds.md | Institutions | Hire-Purchase Act s.15 (LR-42); MPSR Act s.65(4) (LR-23) | Open | As LQ-19: a product marked hire purchase refuses repossession without a recorded court order once two-thirds is paid | FS-989 |
| LQ-22 | On what lawful basis may a distributor share a retailer's purchase history with a lender to set its limit: the retailer's consent, or another ground? | docs/products/loan-kinds.md | Institutions; Dibon | Data Protection Act s.30, s.32 (LR-17) | Open | The retailer's recorded consent, before any data is shared, withdrawable, given for each distributor apart by default (FS-1004); without it, no limit from the partner's data | FS-989, FS-1004 |
| LQ-23 | May a microfinance bank, or a lender, issue virtual cards under a sponsor bank's BIN, and with what approvals from CBK and the card scheme; and how does PCI DSS fall on a platform that never stores or sees card numbers? | omni-channel OC-25 | Institutions; Dibon | Microfinance Act (LR-07); National Payment System Act (LR-11) | Open | Card numbers held only by the issuer processor; our systems never store or see them, so our scope is the authorisation call alone | FS-1010 |
| LQ-24 | Is an electronic signature through Odoo Sign, with a code to each signer's bound phone, enough for a board resolution, an account mandate and a director's guarantee, or does any of them need an advanced signature, a witness or a wet signature? (with FS-049) | templates/onboarding-pack.md | Institutions | Kenya Information and Communications Act (LR-21); Companies Act (LR-34) | Open | Signed in Odoo Sign with the evidence filed in the vault; a paper route kept for any template counsel says needs it | FS-1023 |
| LQ-25 | Must a company's board resolution or mandate still bear its common seal, or is the seal optional for companies under the Companies Act; and may an institution still ask for it? | templates/onboarding-pack.md | Institutions | Companies Act (LR-34) | Open | The seal optional in the starter templates; an institution that asks for it adds it | FS-1023 |
| LQ-26 | On what lawful basis are a business's directors checked against the registry, the credit bureau and sanctions lists: their consent, the institution's legal obligation to know its customer, or both, and what must they be told? | templates/onboarding-pack.md | Institutions | Data Protection Act s.30 (LR-17); POCAML Act (LR-13); Credit Reference Bureau Regulations (LR-06) | Open | The checks told to each director in B4, with consent asked where it is the basis | FS-1023 |
| LQ-27 | May a director's personal guarantee be signed electronically, and do the lender regulations' protections for guarantors apply to a director guaranteeing their own company's loan? | templates/onboarding-pack.md | Institutions | CBK lender regulations (LR-03); Kenya Information and Communications Act (LR-21) | Open | Treated as a guarantor: consent before appointment, statements, notice before demand (MF-37) | FS-1023 |
| LQ-28 | When a wallet loan is not repaid, may the lender recover it automatically from the customer's savings or wallet balance: on what consent and notice, and how do the lender regulations' limits on collection, and a deposit-taker's duties to its depositors, apply? | products/briefs/wallet-lending.md | Institutions | CBK lender regulations (LR-03); Microfinance Act (LR-07) | Open | Recovery from savings or the wallet only where the agreement says so and the customer agreed to it when borrowing; the customer told before and after each recovery | FS-1029 |
| LQ-29 | When SME Recon writes a business's bank and mobile-money transactions into books it keeps on a service hosted outside Kenya (Zoho Books, QuickBooks Online), who is transferring the personal data in them out of Kenya, the business or Dibon, and on what basis? | modules/sme-recon §7 | Dibon; businesses | Data Protection Act (LR-17) | Open | The business chooses its books and instructs the transfer; Dibon acts as its processor under an agreement that says so; nothing written abroad beyond what the books need | FS-1033 |
| LQ-30 | May Dibon keep client material and its own records in a cloud service outside Kenya (its Odoo on odoo.sh; its books on QuickBooks Online; its files in Google Workspace, and a client editing documents there with us): on what basis for the personal data in them, what its clients' agreements and NDAs allow, and must a company's accounting records be kept in Kenya? | rules, Dibon 10; FS-1035 | Dibon | Data Protection Act (LR-17); Companies Act (LR-34); Tax Procedures Act (LR-31) | Open | Recorded as an exception until Dibon's Odoo moves to OLP in Kenya (FS-1035) | FS-1035, FS-1042 |
| LQ-31 | May an Odoo Enterprise database run beside production under the same subscription, as an upgrade's target or a staging copy, and may an old Enterprise database be kept running read-only, for look-ups through its retention period, once the subscription has ended after a port to another edition? | specs/back-office §9.4; FS-1052 | Dibon | Contract (the Odoo Enterprise Subscription Agreement) | Open | Assumed not: a target and a staging copy counted under the subscription until confirmed; an old Enterprise back office retired to its export and a database archive at sign-off, not kept running unlicensed | FS-1052, FS-036, FS-967 |
| LQ-32 | May a lender screen its borrowers against PEP and sanctions lists through a provider that processes their names and identity numbers outside Kenya: on what lawful basis, and with what safeguards or proof to the Data Commissioner for the transfer; and does a screening provider abroad need registering as the lender's processor? | FS-1066 (a screening API suggested for Roan Capital) | Institutions | Data Protection Act s.48 (LR-17) | Open | Not chosen: until answered, screening by the interim question on the application form and the compliance officer's review; any provider preferred where it processes in Kenya | FS-1066, FS-340 |
| LQ-33 | When a lender builds its administrative and processing fees into a monthly interest rate (Roan Capital's 15%: 5% base, 2% cost of funds, 3% risk premium, 3% administrative, 2% processing), are those parts interest or fees: for the cap on what a non-performing loan may recover (reg 29), the pricing model CBK approves (reg 59), the agreement's disclosure and the APR (reg 54(4)), and excise duty on fees under the Excise Duty Act? | FS-1061; Roan Capital's Motor Vehicle and Title Deed drafts, A6 | Institutions | Reg 29, reg 54(4), reg 59 (LR-03); the Excise Duty Act | Open | Each part disclosed on its own in the agreement and the APR whichever way it falls; the fees taxed as fees until counsel says otherwise; Roan Capital asked how it charges them (A6) | FS-1061, LQ-01, LQ-14 |
| LQ-34 | May a lender use a vehicle tracker's location to find and repossess a borrower's vehicle, and on what basis: consent in the security agreement, the contract, or legitimate interest? May it read the location before default, or only once recovery has begun; does reading it count as systematic monitoring needing an impact assessment; and does reg 30's conduct (no intimidation, no shaming) limit how the location is used? | FS-1071; lending-service §5.2 | Institutions | Data Protection Act s.30, s.31 (LR-17); reg 30 (LR-03); MPSR Act s.71 (LR-23) | Open | No live location held by Dibon or the institution; a location lookup only through the tracking provider, only once a recovery case is open, each recorded with who, when and why; the tracker and its use named in the security agreement and the privacy notice | FS-1071 |
| LQ-35 | With several identity providers, may a person's details be sent to a second provider, beyond a fallback when the first fails: to compare providers' results on real people, or to confirm a doubtful match? And must each provider be named to the person, or is naming them as the institution's processors in its privacy notice enough? | FS-1077; identity §5, "Providers" | Institutions, Dibon | Data Protection Act: data minimisation, processors, the duty to inform (LR-17) | Open | A second provider only as a fallback when the first fails or is down; comparisons on the simulator and on team members' own details, by consent; every provider named as a processor in the institution's agreement and privacy notice | FS-1077 |
| LQ-36 | In a chain of identity checks, may what one provider returns be passed to the next: the ID number an operator confirms, to NPDM; the photo NPDM returns, a biometric, to an aggregator for face matching? Does NPDM's agreement allow its data to be passed on at all, and what basis covers biometric data at each step? | FS-1078; identity §5 | Institutions, Dibon | Data Protection Act: sensitive personal data, processors, onward disclosure (LR-17); NPDM's terms of access | Open | Each step passes on only what the next needs; the register's photo goes only to the liveness step's provider, named as a processor; where NPDM's terms forbid passing its photo on, liveness compares the selfie with the ID card's photo instead (document with face) | FS-1078 |
| LQ-37 | May a lender deduct its administration and processing fees from the loan at payout (KES 95,000 paid out on a KES 100,000 loan, KES 110,000 repaid), and if so, on which figure are interest, the APR and the arrears cap (reg 29) reckoned: the principal written in the agreement, or what the borrower received? Is the model where every charge is loaded on the due date compliant too? | FS-1081; Roan Capital's meeting of 3 November; Motor Vehicle and Title Deed drafts | Institutions | Reg 29, reg 54, reg 59 (LR-03) | Open | Either model disclosed in full before signing, every charge itemised in the key facts and the APR on what the borrower actually receives; the cap on the agreement's principal until counsel says otherwise | FS-1081, LQ-33 |
| LQ-38 | May a non-deposit-taking lender take money from investors into a pool, locked for a set period at a promised monthly or yearly yield, to lend from? Is that taking deposits (Banking Act, Microfinance Act), a collective investment scheme or a public offer (Capital Markets Act), or allowed borrowing, and what must the lender's licence, its disclosures and CBK be told? | FS-1084; Roan Capital's meeting of 3 November | Institutions | LR-03; the Banking Act; the Microfinance Act; the Capital Markets Act | Open | The regulations ask that the Central Bank be told at least thirty days before any third party invests in or finances the lender (reg 22(4)); they allow peer-to-peer lending under a collective investment scheme regulated under the Capital Markets Act, or as the Central Bank approves (reg 17), a route to weigh; and borrowings over twenty million shillings move a registered lender to a licence (reg 11). What they do not say is whether these terms are lawful as they stand. Nothing designed for investors until answered; the investor portal, if built, shows performance only and never borrowers' identities | FS-1084 |
| LQ-39 | Does the Central Bank's requirement for "an independent assurance" on a lender's ICT system description call for an independent IT auditor's report, or are a penetration test and a review of controls against the system as built, by an independent tester, enough; and must it be in hand with the application, or before go-live? | FS-1134; the Central Bank's list of requirements (DR-062) | Institutions | The Central Bank's list of requirements for a licence application | Open | Annex D of the ICT policy: the penetration test and the review of controls by the independent tester, before go-live; no separate IT audit unless the Bank asks | FS-1134, FS-1080 |
| LQ-40 | When does a lender's business relationship with a borrower end, from which the Proceeds of Crime and Anti-Money Laundering Act s.46(4) and its regulations' reg 42(1) count seven years: when the last loan or guarantee is repaid or written off and closed, or only after a period without one; and must the records then be deleted at seven years under the Data Protection Act s.39, unless another law or a dispute keeps them? | FS-1140; templates/data-protection-policy | Institutions | Proceeds of Crime and Anti-Money Laundering Act (LR-13); its Regulations, 2023 (LR-14); Data Protection Act (LR-17) | Open | The relationship ends when the last loan or guarantee is repaid or written off and closed, with no application open; seven years from then, twelve from default for a secured loan written off (FS-537, FS-538); a legal hold stops the clock | FS-1140, FS-537 |
| LQ-41 | When Dibon manages an institution's staff phones on its behalf, including a staff member's own phone through a work profile: who is the controller and who the processor of what the device reports, what notice or consent the staff member must have before enrolling, and may the work profile be wiped without asking them when they leave or lose the phone? | specs/endpoints §3; FS-1178 | Institutions | Data Protection Act (LR-17) | Open | The institution the controller and Dibon its processor; staff told before enrolling what the work profile can and cannot see, and the wipe of work data on leaving or loss agreed in the ICT policy (5.6); nothing personal on the profile read | FS-1178, FS-1099, FS-1139 |
| LQ-42 | When a business's treasury runs on our platform, its payments made from its own bank and M-Pesa accounts at its instruction, and its balances and statements read from its banks with its consent: is initiating those payments, or reading those accounts, a payment service that needs a licence or the Central Bank's authorisation under the National Payment System Act and its regulations, and does it differ when the institution offers it under its own name? | modules/treasury TR-36; FS-1183 | Dibon | National Payment System Act (LR-11); its regulations (LR-12) | Open | Offered first through institutions, under their names and licences, as the gateway is (GW-15); each payment made on the business's own credentials and approvals, never through an account of Dibon's; the business's consent recorded for each account read | FS-1183, FS-031 |
| LQ-43 | May Dibon take shares in an institution it serves as its platform provider: what approval CBK (or SASRA, for a Sacco) needs for Dibon as a shareholder, and at what holding, given reg 7's assessment of those who manage or control a lender; does a provider of outsourced material services that is also a shareholder sit with reg 31, which keeps management and control with the lender; can a Sacco, owned by its members, issue shares to Dibon at all; and how are shares received for services taxed? | FS-1185 | Dibon | CBK lender regulations regs 7, 31 (LR-03); the Sacco Societies Act; the Income Tax Act | Open | No equity taken: pricing designed in cash, equity at most an option exercised only after approval | FS-1185 |
| LQ-44 | When a fund manager uses our platform for a retirement benefits scheme or a collective investment scheme, may our fee be charged to the scheme as an expense, or must the manager pay it from its own fees; and does a fee set as a share of the assets or flows of the scheme fall under the limits on what a scheme may be charged? | FS-1185 | Dibon | Retirement Benefits Act and its regulations; the Capital Markets Act and its collective investment schemes regulations (neither yet in the law register) | Open | Our fee charged to the manager, never to a scheme or its members, and not set as a share of a scheme's assets | FS-1185, FS-915 |
| LQ-45 | Is a fee for our platform, set as a share of the money that settles through an institution's own rails (money never passing through Dibon), a "processing fee" charged by a payment service provider, standard-rated at 16% under the Finance Act 2026, or a fee for software and services, on which the customer withholds tax as a royalty? Does setting the fee on money moved, rather than as a flat or tiered fee, change the answer? | FS-1185; FS-434 | Dibon | Finance Act 2026 (LR-25, card not yet written); VAT Act; Income Tax Act; National Payment System Act s.2 (LR-11) | Open | Dibon not a payment service provider (LQ-09): money never passes through it; the fee described in the contract as a fee for the platform and its services, measured by money moved | FS-1185, FS-434, FS-428 |
| LQ-46 | Until a site in Kenya is ready, may an institution's real data (Roan Capital's borrowers, for its soft launch on 30 November) be processed on public Azure in South Africa, with Dibon as its processor? Is that a transfer out of Kenya needing proof of safeguards to the Data Commissioner before it starts; does processing for a regulated lender fall among what the regulations require be done in Kenya; and does CBK need to know of, or approve, an outsourced service hosted abroad? | FS-1192; FS-1081 | Roan Capital, with Dibon as processor | Data Protection Act, transfers out of Kenya (LR-17); Data Protection (General) Regulations (LR-18); reg 31 (LR-03) | Open | Made-up data only on public Azure; real data waits for a site in Kenya (privacy, "In Kenya") | FS-1192, FS-032, FS-775, FS-1081 |
| LQ-47 | May an AI assistant, run by a provider outside Kenya, read a customer's confidential documents, or figures drawn from its data, when our agreement with that customer forbids disclosure to any other person, sub-contractors and sub-processors without its written consent, and processing outside Kenya? Is the provider a sub-processor, and the reading a transfer out of Kenya? What must a customer's agreement say for our team's assistants to be used on its work at all? | FS-1200 | Dibon | Data Protection Act, processors and transfers out of Kenya (LR-17); Data Protection (General) Regulations (LR-18); each customer's own agreement (Flex Money's non-disclosure agreement, clauses 2, 8 and 18) | Open | Rule 1 holds (rules.md): no real customer data in an AI tool. An assistant reads a customer's documents only on the owner's word; of a customer's data it sees only headings, counts and totals, worked out on the machine | FS-1200, FS-069, FS-1192 |
| LQ-48 | May Dibon hold and reconcile a customer's real transactions, with its customers' personal data, under a non-disclosure agreement alone, before a services agreement and a data processing agreement are signed? Does that agreement's data protection clause meet what the law requires of a contract between a controller and its processor; and what must a money remittance operator tell, or ask of, the Central Bank before it outsources its reconciliation? | FS-1200 | Dibon, and Flex Money for the Central Bank's part | Data Protection Act (LR-17); Data Protection (General) Regulations (LR-18); Money Remittance Regulations (LR-50, card not yet written) | Open | A services agreement and a data processing agreement proposed to Flex Money; its files kept on Dibon's machines in Kenya, every copy listed, none in a cloud outside Kenya | FS-1200, FS-1112, LQ-46 |
| LQ-49 | A Kenyan remittance operator's office in Uganda sends its bank and mobile money statements, with Ugandan customers' personal data, to be reconciled on a platform in Kenya: which country's data protection law governs, does Uganda restrict the transfer or require anything of the office first, and does the Bank of Uganda regulate the outsourcing? | FS-1200 | Flex Money; Dibon as its processor | Uganda's data protection and central bank laws (none in the law register) | Open | The Uganda office's scope asked of Flex Money before its files are loaded | FS-1200, FS-105 |
| LQ-50 | A non-disclosure agreement defines "Works" and a "Nominated Affiliate" to receive the assignment of intellectual property in works arising from the disclosure, and then uses neither term: does anything in it give the customer a claim on a platform Dibon builds with what it learns? What must the services agreement say so that the platform stays Dibon's, and the customer's data and the matching rules written for its files stay the customer's? | FS-1200 | Dibon | The agreement itself (Flex Money's non-disclosure agreement, clauses 1 and 3); the Copyright Act (not in the law register) | Open | The platform treated as Dibon's background intellectual property; a customer's rules kept as its own configuration, apart from the code | FS-1200, FS-584 |
| LQ-51 | When an engineer is on call for a week, at home and able to be paged at any hour: do those hours count as working time, what rest and what pay does the law require for the standby and for a call-out at night, at a weekend or on a public holiday, and what must the employment contract say for a rota of one week in four to be lawful? | FS-1212 | Dibon | Employment Act (LR-30); the wages orders under the Labour Institutions Act (not in the law register) | Open | An allowance for each week on call and time off after a night call-out, budgeted in the cost of support (docs/reviews/cost-and-floor-2026-11-16.md); no rota longer than one week in four | FS-1212, FS-470, FS-898 |
| LQ-52 | A prototype that reconciles a customer's real transactions, with its customers' personal data, runs on a server rented from a cloud provider with no data centre in Kenya, under a non-disclosure agreement that forbids processing or moving the data outside Kenya, and any sub-processor, without the customer's written consent, and before that consent is given. If the data is on that server: what must Dibon do now? Must the customer be told, and within what time (the agreement asks notice of an incident within 72 hours); is it a transfer out of Kenya that needed safeguards shown first, or a breach to be notified to the Data Commissioner; is the cloud provider a sub-processor; and does consent given afterwards cure it, or must the data come back to Kenya first? | FS-1221 | Dibon; Flex Money as the controller | Data Protection Act (LR-17); Data Protection (General) Regulations (LR-18); the non-disclosure agreement with Flex Money | Open | Nothing changed on the server until the team confirms where it is; the July files were loaded on it on 17 November 2026. The owner's word, 18 November: Flex Money is told at that day's meeting that the prototype runs on a cloud server outside Kenya and will move, and its written word on where its data is processed is asked for; the tool to move to a site in Kenya | FS-1221, FS-1200, LQ-46, LQ-47, LQ-48 |
| LQ-53 | If Dibon supplies and hosts the system on which a money remittance operator or a forex bureau itself transacts (its teller and counter system, or its remittance system), and not only a tool that reconciles afterwards: what must the operator ask of, or tell, the Central Bank before it changes that system or places it with a supplier; does Dibon need a licence or an authorisation of its own to run it; what do the forex bureau guidelines and the Foreign Exchange Code require of a bureau's system, its records and its returns; and who answers to the regulator and to customers when the system fails? | FS-1222 | Flex Money as the licensee; Dibon as its supplier | Money Remittance Regulations (LR-50, card not yet written); the forex bureau guidelines (2011) and the Foreign Exchange Code (2023), both still to read; National Payment System Regulations (LR-12) | Open | Nothing offered: Flex Money is asked which systems it expects to change, and its systems are read from, not replaced, until this is answered | FS-1222, FS-1221, LQ-48 |
| LQ-54 | A lender takes a fixed amount from every loan that it calls a loan insurance fund, to pass to an insurer of its choice, covering the borrower's death, before any insurer is engaged. May it collect the amount at all before cover is in place? Once an insurer is engaged, does collecting the premium make the lender an insurance agent or intermediary that the Insurance Regulatory Authority must license; who holds the policy, and what must the borrower be given? And is the amount a fee of the lender's, inside the APR and bearing excise duty, or a premium passed on at cost (LQ-03, LQ-14)? | FS-1224; Roan Capital's answers on the Biashara questionnaire | Institutions | The Insurance Act; LR-03 regs 47, 48 and 59(2)(f); the Excise Duty Act | Open | Until an insurer is engaged, treated as the lender's own fee: shown with the fees, inside the APR, with excise duty, as the product's draft has it (A7); we have asked Roan Capital whether an insurer is engaged and what the cover pays | FS-1224, FS-400, FS-814, LQ-03, LQ-14 |
| LQ-55 | May a lender charge a borrower a fee named for a credit bureau check before it has access to a bureau, when no check is made: is that a cost its pricing model can justify (reg 59(2)), and a fair and clear description of what the borrower pays for (reg 47(1))? Once it has access, is the bureau's charge a third-party cost, outside the APR (reg 59(2)(f))? | FS-1224; Roan Capital's answers on the Biashara questionnaire | Institutions | LR-03 regs 47 and 59; the Consumer Protection Act | Open | Nothing yet: the product's draft still carries the amount as an application fee; we have asked Roan Capital what the fee is, and what is charged until it has bureau access | FS-1224, FS-570 |
| LQ-56 | Where a non-deposit-taking lender pays investors a yield on money locked with it (LQ-38 asks whether it may): what tax is withheld from the yield, and by whom, and does the answer turn on whether the money is a loan to the lender, shares in it or units in a scheme? May it take and repay investors' money in US dollars while it lends in shillings, and what must the Central Bank be told? | FS-1224; Roan Capital's note on its investors' terms; the team's meeting of 17 November | Institutions | The Income Tax Act (not in the law register); the Capital Markets Act; LR-03 regs 17 and 22 | Open | Nothing designed on it: the tax and the currency of investors' money wait on LQ-38's answer | FS-1224, FS-1170, FS-1084, LQ-38 |
| LQ-57 | A meeting with a customer or a partner is recorded and turned into notes by an AI note-taker, run by a provider outside Kenya, and the notes are kept with our files: must everyone in the meeting be told and agree first, and how; is the provider a processor of the personal data spoken, and the transcribing a transfer out of Kenya; does it breach a confidentiality agreement that forbids disclosure to any other person and processing outside Kenya without consent; and how long may the recording and the notes be kept? | FS-1227 | Dibon; each customer or partner in the meeting | Data Protection Act (LR-17); Data Protection (General) Regulations (LR-18); each party's confidentiality agreement | Open | The practice is in use on two customers' work (notes of 17 and 18 November 2026); until answered, proposed: everyone told at the start and asked, the note-taker off where a party's agreement forbids it, and notes kept with the client's papers, names not copied out | FS-1227, FS-1224, FS-1225, LQ-30, LQ-47 |
| LQ-58 | Besides excise duty on a lender's fees (LQ-14): which taxes, levies and government fees fall on a consumer loan's charges and on its security: VAT on any fee; stamp duty on the loan agreement, the guarantee or a chattels mortgage; the collateral registry's fee; the levies on an insurance premium collected with the loan (LQ-54)? Who owes each, the lender or the borrower, and must each be shown to the borrower on a line of its own, in the key information document and in the agreement? | FS-1228 | Institutions | The Excise Duty Act; the Value Added Tax Act and the Stamp Duty Act (neither in the law register); the Insurance Act; LR-03 regs 47, 48 and 59(2)(f) | Open | Excise duty on each fee as a line of its own; a third party's or a registry's charge passed on at cost and shown apart from the APR; nothing else assumed | FS-1228, FS-814, LQ-14, LQ-54 |
| LQ-59 | May a non-deposit-taking lender hand a defaulted loan to an external debt collection agency: is that outsourcing a material service, which the Central Bank must be told of thirty days before and which can never be the managing of the loan book (reg 31); does the collection conduct the regulations require bind the agency and the lender for it (reg 30); may the agency's commission be charged to the borrower as a recovery cost, within the cap and only as far as it is absolutely necessary and itemised (regs 29, 43), and only if the contract states it (30(2)); and what must the borrower be told, and the agency bound to, before their data goes to it? | FS-1228; Roan Capital's collection ladder | Institutions | LR-03 regs 29, 30, 31 and 43; the Data Protection Act | Open | Nothing designed: our pages have Roan Capital's own staff collect, and recovery of security only through a licensed auctioneer; an agency is shown in chat as a proposal | FS-1228, FS-1224 |
| LQ-60 | Where a lender takes a borrower's household items as chattels security, as Roan Capital does: which of them are "essential personal effects" that may not be taken in collection (reg 30(1)(k)), and does the bar reach a repossession under the security agreement and the Movable Property Security Rights Act, through a licensed auctioneer? May such items be charged at all, and how is the borrower to be told which may never be taken? | FS-1228; Roan Capital's answers on the Biashara questionnaire (A21) | Institutions | LR-03 reg 30(1)(k); the Movable Property Security Rights Act; the Auctioneers Act and Rules | Open | Nothing designed: the lender rules repeat the bar without saying what it covers | FS-1228, FS-1224 |
| LQ-61 | May a non-deposit-taking lender run a credit bureau check on someone who offers to invest money with it, who is not a borrower and owes it nothing: is that a purpose the credit reference bureau regulations allow a subscriber to request a report for, and is the lender a subscriber for that purpose? If it may, what must the investor consent to, and be told, under the Data Protection Act, and how long may the report be kept? | FS-1230; Roan Capital's answers on the investor terms (I15) | Institutions | LR-06; the Data Protection Act; LR-03 | Open | Nothing designed: the investor's vetting in the treasury module is not yet written; the bureau lookup is built for borrowers only | FS-1230, FS-1170, LQ-38, LQ-12 |
| LQ-62 | When a lender sells its loans through a partner (a distributor, a dealer, an agent), or alongside a partner's service (an insurer's cover, a registry's filing): must it disclose to the borrower a commission it pays the partner, or receives from it, and where, in the key information document and the agreement? And when the lender or the partner adds a markup to a third party's cost charged to the borrower, is that cost still "passed on at cost" and outside the APR (reg 59(2)(f)), or is the markup a charge inside the total cost of credit? | FS-1233 | Institutions | LR-03 regs 47, 48 and 59; the Consumer Protection Act; the Insurance Act for an insurer's commission | Open | Nothing designed: the product's partner term does not yet carry who pays whom; our reading is that a markup is inside the APR | FS-1233, LQ-03, LQ-54 |
| LQ-63 | If an institution we serve takes Microsoft 365 (mail, Teams, files, and Intune for its devices) through Liquid as Microsoft's cloud partner, with Dibon setting it up and supporting it, its staff's mail and files are held in Microsoft's data centres outside Kenya, today in South Africa. Is that a transfer out of Kenya that needs the Data Protection Act's safeguards shown first; must a bank, microfinance bank, Sacco or lender tell or ask its regulator (CBK, SASRA) before outsourcing it; is Dibon a processor, or Liquid, or both; and does the answer change once Microsoft's planned region in Kenya opens? | FS-1237 | Institutions, with Dibon and Liquid as processors | Data Protection Act, transfers out of Kenya (LR-17); Data Protection (General) Regulations (LR-18); reg 31 (LR-03); Banking Act (LR-04); Sacco Societies Act (LR-08) | Open | Not offered until answered; each institution's own choice recorded with its regulator's position | FS-1237, LQ-30, LQ-46 |
| LQ-64 | Smaller institutions of one kind share a Kubernetes cluster that Dibon runs, each in its own isolated instance with its own databases, keys and backups. When one of them is inspected or audited by its regulator (CBK for a lender, SASRA for a Sacco), do the regulator's rights of audit and inspection over Dibon and its host reach the shared cluster, and so the systems serving the other institutions on it; must each institution's contract and outsourcing notice say that its cluster is shared, and with whom by kind; and does an incident on the shared machines oblige each institution to notify its regulator and the Data Commissioner? | FS-1239 | Institutions, with Dibon as processor | reg 31 (LR-03); Sacco Societies (Non-Deposit-Taking Business) Regulations (LR-10); Data Protection Act (LR-17) | Open | Each institution's contract says its cluster is shared and how each is isolated; a deposit-taker is never co-hosted | FS-1239, FS-1212, FS-491, LQ-46 |
| LQ-65 | When Dibon, or an institution we serve, lets staff or consultants work on their own laptop or phone: may it check that device's state (its system, updates, encryption, screen lock) at each sign-in, keep that state on record, and wipe the work space on it when the device is lost or the person leaves, and what must the person be told and agree to, under the Data Protection Act and the Employment Act; and may a consultant's own device be refused unless they agree? | FS-1242 | Dibon, Institutions | The Data Protection Act; the Employment Act | Open | Nothing designed: own devices are allowed today only for a temporary person's short stay, browser only (endpoints §3, FS-1101); the levels of access by device are proposed, not built | FS-1242, FS-1101, LQ-63 |

## For counsel, by sitting

The open questions grouped for our legal partner, so each sitting of
about an hour settles one subject (FS-1235). Ordered by urgency: what
blocks Roan Capital's go-live on 30 November, or a submission to CBK,
comes first. Beside each question, what its answer blocks; **bold** marks
one that blocks the go-live or a submission. A new question joins a
sitting when it is raised; the check fails an open question in none, or
in two.

**Before sitting 6:** LQ-52 asks whether Flex Money must be told of its
files on a server outside Kenya, and its agreement asks notice of an
incident within 72 hours. The prototype has already run on its files
(FS-1221), so that is for a call with counsel now, not for the sitting.

### Sitting 1 · Roan Capital's go-live: hosting, ICT assurance and the policies CBK receives

Settles whether Roan Capital's real borrower data may run on public Azure in South Africa for the soft launch, and what the ICT policy and data protection policy in its CBK pack must say about independent assurance, staff phones and record retention.

- LQ-39: **blocks a CBK submission**
- LQ-40: **blocks a CBK submission**
- LQ-41: **blocks a CBK submission**
- LQ-46: **blocks Roan Capital's go-live**
- LQ-64: blocks a product design

### Sitting 2 · Roan Capital's pricing, fees and what the borrower is shown

Settles what counts as interest, fee or third-party cost in a non-deposit-taking lender's pricing, which taxes fall on it, and how each is shown in the APR, the key information document and the credit policy CBK approves.

- LQ-03: **blocks a CBK submission**
- LQ-13: **blocks a CBK submission**
- LQ-14: **blocks Roan Capital's go-live**
- LQ-15: **blocks a CBK submission**
- LQ-33: **blocks a CBK submission**
- LQ-37: **blocks Roan Capital's go-live**
- LQ-54: **blocks Roan Capital's go-live**
- LQ-55: **blocks Roan Capital's go-live**
- LQ-58: **blocks Roan Capital's go-live**
- LQ-62: blocks a product design

### Sitting 3 · Security, financed goods and recovery

Settles what security a lender may take (logbooks, household chattels, goods financed as their own security, savings and wallets) and the lawful steps, notices and limits for repossessing and selling it.

- LQ-17: blocks a product design
- LQ-18: blocks a product design
- LQ-19: **blocks Roan Capital's go-live**
- LQ-20: blocks a product design
- LQ-21: blocks a product design
- LQ-28: blocks a product design
- LQ-34: blocks a product design
- LQ-60: **blocks Roan Capital's go-live**

### Sitting 4 · Investor funds and equity

Settles whether a non-deposit-taking lender may take locked investor money at a promised yield, how that money is taxed, vetted and reported to CBK, and whether Dibon may hold shares in, or charge fees to, the institutions and schemes it serves.

- LQ-38: **blocks a CBK submission**
- LQ-43: blocks nothing yet
- LQ-44: blocks nothing yet
- LQ-56: blocks a product design
- LQ-61: blocks a product design

### Sitting 5 · Lending conduct: non-performing loans, restructures, guarantors and collection

Settles how the lender regulations' rules on the arrears cap, default timing, restructure notice, guarantor protections and collection contact (channels, hours, agencies) are to be read.

- LQ-01: blocks a product design
- LQ-02: blocks a product design
- LQ-04: blocks a product design
- LQ-05: blocks a product design
- LQ-06: blocks a product design
- LQ-07: blocks a product design
- LQ-10: blocks a product design
- LQ-16: **blocks a CBK submission**
- LQ-27: blocks a document we send
- LQ-59: **blocks a CBK submission**

### Sitting 6 · Flex Money: remittance, outsourcing, its data and its non-disclosure agreement

Settles what Dibon must do about Flex Money's real transaction files on a cloud server outside Kenya, what the non-disclosure agreement allows (AI tools, intellectual property) before a services and data processing agreement is signed, and what CBK and Uganda require when a remittance operator or forex bureau outsources reconciliation or its systems.

- LQ-47: blocks Flex Money's engagement
- LQ-48: blocks Flex Money's engagement
- LQ-49: blocks Flex Money's engagement
- LQ-50: blocks Flex Money's engagement
- LQ-52: blocks Flex Money's engagement
- LQ-53: blocks Flex Money's engagement

### Sitting 7 · Data protection, identity and AI on our platform

Settles the lawful basis, processor roles and transfers out of Kenya for the platform's identity, bureau, screening and partner-data flows, for Dibon's own cloud records, and for AI note-takers in meetings.

- LQ-12: blocks a product design
- LQ-22: blocks a product design
- LQ-26: blocks a document we send
- LQ-29: blocks a product design
- LQ-30: blocks nothing yet
- LQ-32: blocks a product design
- LQ-35: blocks a product design
- LQ-36: blocks a product design
- LQ-57: blocks Flex Money's engagement
- LQ-63: blocks a product design

### Sitting 8 · Dibon's own position: payment authorisation, fees and tax, contracts and staff

Settles whether Dibon or its institutions need payment-service or card approvals, how Dibon's platform fee is taxed, and the points in Dibon's own contracts, signing templates, software licence and on-call employment terms.

- LQ-08: blocks a product design
- LQ-09: blocks a product design
- LQ-11: blocks a document we send
- LQ-23: blocks a product design
- LQ-24: blocks a document we send
- LQ-25: blocks a document we send
- LQ-31: blocks a product design
- LQ-42: blocks a product design
- LQ-45: blocks Flex Money's engagement
- LQ-51: blocks nothing yet
- LQ-65: blocks nothing yet

## Regulations cited

*Generated from the instrument cards in docs/law/ by tools/citations.js: edit the cards, never this section.*

**[LR-03](../law/LR-03.md) The Central Bank of Kenya (Non-Deposit Taking Credit Providers) Regulations, 2026, Legal Notice No. 191 of 2026.** Regulator: Central Bank of Kenya. Made under: The Central Bank of Kenya Act (Cap. 491), sections 33R, 57(3)(a), (aa) and 57(4); made by the Central Bank of Kenya on 4 September 2026. In force: Yes. A lender already in business applies for a licence or registration within six months of publication (reg 96). Version read: as at 2026-09-29, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/ln/2026/191/eng@2026-09-29).

| Provision | Cited here as | What it requires |
|---|---|---|
| reg 7 | reg 7 | A licence application assessed on its information and documents, the suitability of those who will manage or control the lender, the source and evidence of its funds, and the public interest (7(1)); decided within sixty days (7(2)); valid until suspended or revoked (7(3)); the annual fee paid by 31 December (7(4)) |
| reg 11 | reg 11 | A registered lender applies for a licence once its capital, its borrowings or its loan book exceeds twenty million shillings (11(1)), or when the Central Bank directs (11(4)) |
| reg 17 | reg 17 | What a lender may do: loans and credit, digital or not; asset finance; buy now pay later and stock now pay later as the Central Bank determines, not hire purchase; credit guarantees; pay as you go; peer-to-peer lending under collective investment schemes regulated under the Capital Markets Act, and other peer-to-peer lending the Central Bank approves (17(1)(g)) |
| reg 22 | reg 22, reg 22(4) | The Central Bank told at least thirty days before any agreement or arrangement with a third party to invest in the lender or finance its activities (22(4)); ten percent or more of its shares transferred only with the Central Bank's prior approval (22(5)) |
| reg 25 | reg 25(1), reg 25(2)(f) | A written credit policy, consistent with the law, stating among other things the cooling-off period (25(2)(f)) and how the borrower's ability to repay is determined (25(2)(s)) |
| reg 28 | reg 28(3) | Applications considered under the credit policy, ability to repay assessed and no reckless lending (28(1)); a refusal given at once, with reasons (28(2)); a loan may be restructured on the borrower's request or with prior notice (28(3)) |
| reg 29 | reg 29 | What can be recovered on a non-performing loan is capped at the principal then owing, interest up to that principal, and reasonable recovery costs; the cap is measured from the last time the loan became non-performing (29(3)); interest under a court order after the order is outside it (29(4)) |
| reg 30 | reg 30, reg 30(1)(k), reg 30(1)(l), reg 30(4) | No harassing, shaming or threatening collection: nothing posted to shame a borrower (30(1)(d)), no messages to their contacts (30(1)(e)), no calls outside working hours, no taking of essential personal effects (30(1)(k)); no charges not disclosed in the contract (30(2)); land security recovered under the Land Act (30(3)); thirty days' notice before selling movable security (30(4)) |
| reg 31 | reg 31 | Material services may be outsourced, but never the final decision to lend, management and control, the board's decisions, determining compliance with the law (31(1)(d)), or managing the loan book; the lender stays liable for its provider; the Central Bank told thirty days before, with the provider's background, owners and directors (31(3)); the contract gives the Central Bank oversight of, and access to, the provider's premises, books, records, systems and staff (31(5)) |
| reg 39 | reg 39(3) | A receipt for every transaction, a free loan statement on request and a way to see it at any time (39(1)); errors corrected promptly (39(2)); a guarantor kept informed through periodic statements (39(3)) |
| reg 42 | reg 42, reg 42(1) | A guarantor's consent sought and obtained before the appointment; recourse to a guarantor only after non-judicial recovery from the borrower is exhausted, and after fourteen days' notice of the default |
| reg 43 | reg 43 | Recovery expenses only those absolutely necessary, each itemised and justified to the borrower; a sale of a customer's or guarantor's property done transparently |
| reg 47 | reg 47, reg 47(1), reg 47(2) | Product information fair, clear and current, and easily available at branches, websites and every channel (47(1)(d)); the lender says it is regulated by the Central Bank, and shows its company name |
| reg 48 | reg 48 | A key information document for each product: its benefits, risks, terms and conditions, in summary |
| reg 54 | reg 54, reg 54(4), reg 54(7) | At signing, the customer receives the agreement, the repayment schedule and the total cost of credit; the agreement states the loan, charges, rates, the APR, early repayment without charge (54(4)(h)) and more (54(4)); a variation needs thirty days' notice and the borrower's acceptance (54(7)) |
| reg 56 | reg 56, reg 56(3), reg 56(4) | A repayment credited on the day it is paid, applied to due principal, then fees and charges, then interest; early repayment, in whole or part, without notice or penalty (56(3)), and no interest for the remaining term on full early repayment (56(4)) |
| reg 57 | reg 57 | A loan is non-performing when principal or interest is outstanding thirty days past due, for a loan of thirty days or less, or ninety days, for a longer one (57(1)); the credit policy (57(2)) and each loan agreement (57(3)) state the default period |
| reg 59 | reg 59, reg 59(2), reg 59(2)(f) | A pricing model with clear parameters: its components and costs justified, rates that may vary with the borrower's creditworthiness (59(2)(c)), the criteria for non-performance, credit bureau scores, all-inclusive pricing except third-party costs (59(2)(f)), and the APR disclosed |

**[LR-06](../law/LR-06.md) The Banking (Credit Reference Bureau) Regulations, 2020, Legal Notice No. 55 of 2020.** Regulator: Central Bank of Kenya. Made under: The Banking Act (Cap. 488), with the Microfinance Act and the Central Bank of Kenya Act. In force: Yes. Version read: as at 2022-12-31, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/ln/2020/55/eng@2022-12-31).

| Provision | Cited here as | What it requires |
|---|---|---|
| reg 2 | reg 2 | Its definitions; a "subscriber" is an institution licensed under the Banking Act, the Microfinance Act or the Sacco Societies Act that has subscribed to receive customer information from a bureau |

**[LR-11](../law/LR-11.md) The National Payment System Act (Cap. 491A).** Regulator: Central Bank of Kenya. Made under: An Act of Parliament. In force: Yes. Version read: as at 2025-11-04, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/2011/39/eng@2025-11-04).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 2 | s. 2 | Its definitions; a "payment service provider" includes whoever provides services for sending, receiving, storing or processing payments electronically, and any person that processes or stores data on behalf of such a provider or its users |

**[LR-13](../law/LR-13.md) The Proceeds of Crime and Anti-Money Laundering Act (Cap. 59A).** Regulator: The Financial Reporting Centre, with each institution's supervisor. Made under: An Act of Parliament. In force: Yes. Version read: as at 2025-11-04, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/2009/9/eng@2025-11-04).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 46 | s. 46(4) | A reporting institution keeps records of every transaction and of the evidence of each customer's identity, in the account holder's correct name, for at least seven years from the transaction or the end of the relationship, or longer where the Centre asks (46(4)) |

**[LR-17](../law/LR-17.md) The Data Protection Act (Cap. 411C).** Regulator: Office of the Data Protection Commissioner. Made under: An Act of Parliament. In force: Yes. Version read: as at 2022-12-31, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/2019/24/eng@2022-12-31).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 25 | s. 25 | The principles of data protection: personal data processed lawfully, fairly and transparently, for explicit purposes, limited to what is necessary, accurate, kept no longer than needed, secure, and not transferred out of Kenya without safeguards |
| s. 30 | s. 30 | No processing without a lawful basis: the person's consent for a stated purpose, or necessity for a contract, a legal obligation, vital interests, a public task or another ground the section lists |
| s. 31 | s. 31 | An impact assessment before processing likely to put people's rights at high risk, describing the processing, its necessity, the risks and the safeguards |
| s. 32 | s. 32 | Whoever relies on consent proves it was given for the purpose; consent can be withdrawn at any time; it is not freely given where a service is made to depend on consent to processing it does not need |
| s. 39 | s. 39 | Personal data kept only as long as needed for its purpose, unless the law, a lawful purpose or the person's consent requires longer; then deleted, erased, anonymised or pseudonymised |
| s. 48 | s. 48 | Personal data transferred out of Kenya only with proof of appropriate safeguards given to the Data Commissioner, or where the transfer is necessary on a ground the section lists |

**[LR-23](../law/LR-23.md) The Movable Property Security Rights Act (Cap. 499A).** Regulator: The Registrar of security rights, who keeps the collateral registry. Made under: An Act of Parliament. In force: Yes. Version read: as at 2022-12-31, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/2017/13/eng@2022-12-31).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 65 | s. 65(4) | After the debtor fails to pay or perform, the secured creditor may use the rights in this Part, the security agreement or any other law (65(1)); the grantor's rights in this Part cannot be waived or varied before default (65(3)); under a hire-purchase agreement, only as the Hire-Purchase Act allows (65(4)) |
| s. 67 | s. 67 | On default, a written notice to the grantor to pay or perform, stating the default, the amount and the time by which to pay, what follows if not, and the right to apply to court (67(1), (2)); if not met in that time, the secured creditor may sue, appoint a receiver, lease, take possession or sell (67(3)) |
| s. 71 | s. 71 | Possession without a court where the security agreement consents to it, or where whoever holds the collateral does not object when it is taken (71(1)); the collateral may be made unusable and sold where it is (71(2)) |
| s. 72 | s. 72 | After default, the secured creditor may sell, lease or license the collateral as it is or after commercially reasonable preparation, choosing the method, time and place (72(1), (2)) |
| s. 73 | s. 73 | A notice of the intended disposition to the grantor, the debtor and any other secured creditor with a registered notice (73(1)), at least five working days before the sale, describing the collateral, the amount owing with an estimate of enforcement costs, the manner and the date (73(2)); not needed where the collateral may perish within ten working days (73(5)) |

**[LR-38](../law/LR-38.md) The Unclaimed Financial Assets Act (Cap. 494; No. 40 of 2011).** Regulator: The Unclaimed Financial Assets Authority. Made under: An Act of Parliament. In force: Yes. Version read: as at 2023-07-01, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/2011/40/eng@2023-07-01).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 13 | s. 13 | Assets held in a fiduciary capacity are presumed abandoned if the owner has shown no interest in them for two years after they became payable |
| s. 14 | s. 14 | A gift certificate, gift card or credit memo is presumed abandoned after five years unclaimed or unused |

**[LR-41](../law/LR-41.md) The Auctioneers Act (Cap. 526).** Regulator: The Auctioneers Licensing Board, which licenses auctioneers and hears complaints against them. Made under: An Act of Parliament. In force: Yes. Version read: as at 2022-12-31, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/1996/5/eng@2022-12-31).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 9 | s. 9 | No one carries on business as an auctioneer in Kenya without a licence from the Board (9(1)); doing so is an offence (9(2)) |
| s. 23 | s. 23 | An auctioneer acts as an officer of the court (23(a)) and under the prescribed rules when repossessing, attaching, storing or selling property under any law or contract (23(b)) |

**[LR-42](../law/LR-42.md) The Hire-Purchase Act (Cap. 507).** Regulator: None: the courts apply it. Made under: An Act of Parliament. In force: Yes. Version read: as at 2022-12-31, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/1968/42/eng@2022-12-31).

| Provision | Cited here as | What it requires |
|---|---|---|
| s. 15 | s. 15 | Once two-thirds of the hire-purchase price is paid, the owner may recover the goods only by suit (15(1)); taking them otherwise ends the agreement, releases the hirer and lets the hirer and any guarantor recover all they paid (15(2)) |

**[LR-43](../law/LR-43.md) The Auctioneers Rules, Legal Notice No. 120 of 1997.** Regulator: The Auctioneers Licensing Board; a court where it directs otherwise. Made under: The Auctioneers Act (Cap. 526), s. 30. In force: Yes. Version read: as at 2022-12-31, [Kenya Law](https://new.kenyalaw.org/akn/ke/act/ln/1997/120/eng@2022-12-31).

| Provision | Cited here as | What it requires |
|---|---|---|
| r. 5 | r. 5 | Part III, on attaching and selling property, applies to repossession under a third party's letter of instruction, unless another written law provides otherwise or a court directs (5(1)); the letter is in Sale Form 1 (5(2)) |
| r. 12 | r. 12, r. 12(1)(f) | For movables other than perishables and livestock: the instruction recorded (12(1)(a)); a proclamation listing each item's value and condition, signed by the owner or an adult at the premises (12(1)(b)); seven days' written notice in Sale Form 3 to redeem by paying the amount (12(1)(c)); only then removal to safe premises (12(1)(d), (g)); an advertisement within seven days of removal, and the sale at least seven and at most fourteen days after the first newspaper advertisement (12(1)(f)) |

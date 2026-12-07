<!-- source: https://paytram.io/paytram-plus-terms/ -->

These Terms govern Customer’s paid subscription to Paytram Plus and any related implementation services. They take effect when Customer submits the Paytram Plus sign-up form, signs or accepts a Proposal, or pays any Paytram Plus fee, whichever happens first.

**Important:** These Terms include an automatically renewing annual subscription, non-refundable fees, warranty disclaimers, limits on Company’s liability, Customer indemnification, binding arbitration (with a small-claims option), a class action waiver and a jury trial waiver. See Sections 3, 9, 10, 11 and 16.

## 1. Parties and key definitions

**1.1 Parties.** These Terms are between Fast Track Web Services, LLC, a New York limited liability company doing business as Fast Track Digital (“Company,” “we” or “us”), and the organization identified in the sign-up form or Proposal (“Customer” or “you”). Paytram is a Company product, not a separate legal entity.

**1.2 Scope.** These Terms apply to Paytram Plus. The free edition of Paytram is governed by the terms on its AppExchange listing and Company’s website terms. If Customer upgrades from the free edition, these Terms govern from the upgrade date.

**1.3 Definitions.**

- **“Software”** means the Paytram managed package, Paytram Plus features and components, documentation, and any updates Company provides.
- **“Proposal”** means the quote, order form, sign-up form or proposal that states Customer’s fees, subscription details and any Implementation Services.
- **“Customer Org”** means the Salesforce production org identified by Org ID in the sign-up form or Proposal, and its sandboxes.
- **“Payment Processor”** means any payment gateway, processor, acquirer, bank or ACH provider Customer connects to the Software, such as Stripe, Authorize.net, NMI, USAePay, Accept Blue or Sola (Cardknox).
- **“Transaction”** means any card charge, authorization, refund, void, ACH debit, ACH credit, outbound payment or payout initiated, scheduled or recorded using the Software.
- **“Customer Data”** means data Customer or its users enter into, or generate through, the Software, including payer, donor, vendor and Transaction records.
**1.4 Software provider only.** Company provides software only. Company is not a payment processor, payment facilitator, acquirer, bank, money transmitter or merchant of record, and never receives, holds or transmits Customer’s or its payers’ funds. Customer is the merchant of record for every card Transaction and the originator for every ACH Transaction. If Company or an affiliate refers Customer to a Payment Processor or merchant services provider, that relationship is governed only by that provider’s own agreement.

## 2. Subscription and services

**2.1 License.** Subject to these Terms and payment of fees, Company grants Customer a limited, nonexclusive, nontransferable, non-sublicensable right during the Subscription Term to install and use the Software in the Customer Org for Customer’s internal business purposes, including collecting payments from and making payments to Customer’s own customers, donors and vendors.

**2.2 License setup.** Customer must give Company its Salesforce URL and Org ID. Company activates the license through Salesforce’s license management tools. Company is not responsible for delays caused by incorrect information or by Salesforce.

**2.3 Installation and configuration.** Unless the Proposal includes Implementation Services, Customer is responsible for installing, configuring and testing the Software. Paytram components run inside flows, pages and automation that Customer builds or controls. Customer is responsible for that configuration, including amounts, schedules, recipients, validation and permissions.

**2.4 Implementation Services.** If the Proposal includes implementation or custom work (“Implementation Services”), the terms below apply unless the parties sign a separate statement of work (“SOW”) for that work. A signed SOW governs the scope, fees, schedule and acceptance of its work in place of this Section 2.4; these Terms govern everything else, and Section 10 still applies.

- The scope and fixed fee are as stated in the Proposal, and the fee is due before work begins.
- Work not described in the Proposal is out of scope and requires a new quote or is billed at Company’s then-current hourly rates.
- Customer must provide timely access, information and decisions. Company’s timelines extend for any Customer delay.
- Deliverables are accepted on the earlier of Customer’s use in production or 10 business days after delivery, unless Customer first gives written notice describing a material failure to match the Proposal. Company’s only obligation for such a failure is to correct or re-perform the affected work.
- Implementation fees are nonrefundable.
**2.5 Updates and changes.** Company may update, modify, add or remove Software features, and may require Customer to install a current version to keep receiving support. During a paid Subscription Term, Company will not intentionally remove the core ability to process card and ACH payments, except where required by law, Salesforce, a Payment Processor or a security need.

**2.6 Supported processors.** Company decides which Payment Processors and features the Software supports and may change them. If a Payment Processor changes or ends its API, program or relationship with Company, Company may modify or discontinue that integration.

**2.7 Beta features.** Features labeled beta, preview or early access are provided as is, may be changed or withdrawn at any time, and are excluded from any Company obligation or liability.

## 3. Fees, payment, term and renewal

**3.1 Fees.** Customer will pay the annual subscription fee stated in the Proposal (“Subscription Fee”) in advance at the start of each Subscription Term, and any Implementation Services fee before that work begins. Company charges no per-Transaction fees under these Terms. Payment Processor fees are solely between Customer and its Payment Processor.

**3.2 Payment authorization.** Customer authorizes Company to charge the card or bank account on file for all fees when due, including renewal fees. If Company invoices Customer instead, invoices are due on receipt. Customer must keep valid billing details on file.

**3.3 Non-cancelable and non-refundable.** Subscriptions cannot be canceled during a Subscription Term. All fees are nonrefundable, including for unused time, partial terms, Customer’s early termination, or Customer’s failure to install or use the Software. The only exception is the prorated refund in Section 13.3.

**3.4 Late payment.** If any amount is unpaid 10 days after Company gives notice that it is overdue, Company may suspend Customer’s license, which disables the Software, including scheduled and recurring Transactions. Overdue amounts accrue a late charge of 1.5% per month or the highest lawful rate, if lower. Customer will pay Company’s reasonable costs of collection, including attorneys’ fees.

**3.5 Taxes.** Fees exclude taxes. Customer pays all sales, use, value-added and similar taxes on the fees, other than taxes on Company’s income.

**3.6 Billing disputes.** Customer must notify Company of any disputed charge within 30 days after the charge, or the charge is final. Customer will not file a chargeback or payment reversal for an undisputed or contractually due fee.

**3.7 Term and automatic renewal.** The initial Subscription Term is 12 months, starting on the start date in the Proposal or, if none, the date Company activates the license. Each Subscription Term then renews automatically for another 12 months unless either party gives written notice of non-renewal at least 15 days before the current term ends. Each initial and renewal term is a “Subscription Term.”

**3.8 Renewal notice and pricing.** Company will email Customer’s billing contact a renewal reminder at least 15 and no more than 30 days before the non-renewal notice deadline. The reminder will state the renewal date, the renewal price and how to give notice of non-renewal. Renewals are billed at Company’s then-current pricing, and any increase will appear in that reminder.

## 4. Customer responsibilities

**4.1 Salesforce.** Customer maintains its own Salesforce licenses and Customer Org under its own agreement with Salesforce, which is not a party to these Terms. Company is not responsible for Salesforce outages, releases, limits, permission changes or feature changes, or for conflicts with Customer’s custom code, flows or other installed packages.

**4.2 Testing and controls.** Customer must:

- test the Software and its configuration in a sandbox before using it in production, and again after material changes;
- review amounts, schedules and recipients before running batches, recurring schedules, refunds or payouts;
- limit permission to initiate, refund or approve Transactions to appropriate users; and
- remove access promptly when a user leaves or no longer needs it.
Customer is responsible for every Transaction initiated through the Customer Org, whether by its users, its automation, its integrations or anyone using its credentials.

**4.3 Payment compliance.** Customer is solely responsible for complying with the laws and rules that apply to its payments, including:

- card network rules and PCI DSS;
- the Nacha Operating Rules, including obtaining and keeping authorizations for ACH debits and credits, and any required account validation and fraud screening;
- consumer protection, recurring billing and automatic renewal laws, including consent, disclosure and cancellation requirements;
- surcharge, convenience fee, refund and receipt requirements, including donor tax acknowledgments;
- sanctions screening of payees; and
- tax reporting for payments Customer makes, such as Forms 1099.
Company does not provide legal, tax, accounting or compliance advice.

**4.4 Card data and PCI.** Card numbers entered through the Software’s hosted payment fields go directly to the Payment Processor and are not stored in Salesforce. This design may help Customer qualify for a reduced PCI validation scope, but Company does not determine Customer’s PCI status, and Customer remains responsible for its own PCI compliance. Customer must not enter or store full card numbers, security codes, bank login credentials or similar sensitive data in any Salesforce field, note, file or flow variable not designed for that data.

**4.5 Fraud prevention.** Customer is responsible for enabling and maintaining fraud controls on its public payment pages, donation forms and payment links. These include its Payment Processor’s fraud filters, CAPTCHA or bot protection, velocity limits, and address and security-code checks. Company is not liable for card testing, fraudulent Transactions or the chargebacks, fees and penalties that result.

**4.6 Processor accounts and credentials.** Customer maintains its own Payment Processor accounts and must protect its API keys and credentials. Customer must rotate any credential it believes is compromised and notify Company promptly.

## 5. Payment Processors and third-party services

**5.1 Separate providers.** The Software connects to Payment Processors, Salesforce and other third-party services. Their own terms, fees and rules govern them, and Customer is responsible for complying with them and paying their charges.

**5.2 Authorization.** Customer authorizes Company and the Software to send data and payment instructions to the Payment Processors and services Customer connects, on Customer’s behalf.

**5.3 No responsibility for third parties.** Company does not control and is not responsible for any third party. Company is not liable for third-party outages, declines, holds, reserves, funding delays, account freezes or closures, fees, API changes, errors or security incidents.

## 6. Transactions and payouts

**6.1 No guarantee.** Company does not guarantee that any Transaction will be authorized, processed, settled or funded, or that any recurring or scheduled Transaction will run on time or at all.

**6.2 Records and reconciliation.** Transaction statuses, receipts, webhooks and synced records in Salesforce may be delayed, duplicated, incomplete or different from the Payment Processor’s records. The Payment Processor’s records control. Customer must reconcile Salesforce against its Payment Processor and bank records regularly, and before relying on them for accounting, receipts or reporting.

**6.3 Outbound payments.** For ACH credits, vendor payments and other payouts, Customer is solely responsible for verifying each recipient’s identity and bank details, authorizing each payment and keeping sufficient funds available. Company is not liable for payments sent to the wrong recipient or account, including because of fraud, impersonation, business email compromise or changed bank details, and has no duty to recover funds.

**6.4 Transaction losses.** Company is not liable for:

- failed, missed, delayed, duplicate or incorrect Transactions;
- failed or skipped recurring or scheduled payments;
- erroneous refunds or misdirected payouts;
- chargebacks, ACH returns, reversals and disputes;
- Payment Processor fines, fees and reserves;
- inaccurate receipts, records or reports; or
- resulting lost revenue, donations, goodwill or claims by Customer’s payers, donors or vendors.
This applies whatever the cause, including a Software defect, subject only to Section 10.4. Company’s sole obligation for a reproducible Software defect that causes Transaction errors is to use commercially reasonable efforts to correct it.

**6.5 Customer’s payers.** Customer handles all communication, refunds, disputes and remediation with its payers, donors and vendors.

## 7. Customer Data, privacy and security

**7.1 Where data lives.** Customer Data is stored in the Customer Org and in Customer’s Payment Processor accounts. Where a Software feature runs on Company-operated services, such as hosted payment fields, webhook receivers or license services, Company processes Customer Data through them only to provide that feature.

**7.2 Ownership and license.** Customer retains its rights in Customer Data. Customer grants Company a nonexclusive, royalty-free license to access, process and transmit Customer Data as needed to provide, secure and support the Software and Implementation Services, follow Customer’s instructions and comply with law.

**7.3 Access to the Customer Org.** Company accesses the Customer Org only when Customer grants login access or credentials for support or Implementation Services. Customer may revoke that access at any time. Company may rely on instructions from Customer’s users and is not liable for changes made at Customer’s request.

**7.4 Usage data.** Company may collect Software usage and performance data and may use aggregated or de-identified data to operate and improve its products. Company does not sell personal information.

**7.5 Security.** Company uses reasonable administrative, technical and physical safeguards for Customer Data it processes and gives breach notices required by law. Customer is responsible for the security of the Customer Org, its user accounts and its Payment Processor accounts. No safeguard guarantees that data will remain secure, available or recoverable.

**7.6 Backups.** Company does not back up Customer Data. Customer is responsible for its own backups and exports.

**7.7 Privacy Policy.** Company’s handling of personal information is also described in the Paytram Privacy Policy at https://paytram.io/privacy-policy/. If applicable law requires a data processing agreement, the parties will sign one before the affected processing.

## 8. Support and availability

**8.1 Support.** Company provides email support during its normal business hours and will use commercially reasonable efforts to respond. Company makes no response-time or resolution commitment. Support does not include Customer’s custom code, flows or other packages, Payment Processor account issues, or training beyond the documentation. Company may offer those as paid services.

**8.2 Availability.** The Software runs inside Salesforce and depends on Salesforce and Payment Processors. Company provides no uptime commitment or service level, and no credits or refunds are due for downtime, maintenance or interruptions.

## 9. Disclaimer of warranties

THE SOFTWARE AND ALL SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE MAXIMUM EXTENT PERMITTED BY LAW, COMPANY DISCLAIMS ALL EXPRESS, IMPLIED AND STATUTORY WARRANTIES, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, NONINFRINGEMENT, ACCURACY AND SECURITY.

Company does not warrant that the Software will be uninterrupted, secure or error-free; that it will process any Transaction successfully; that records, receipts or reports will be accurate; that it will work with any particular Salesforce edition, release, package or customization; that it will keep any Payment Processor integration available; or that using it will make Customer compliant with PCI DSS, the Nacha rules or any law. No advice, support communication or Implementation Services deliverable creates a warranty.

## 10. Limitation of liability

**10.1 Excluded damages.** COMPANY AND ITS MEMBERS, MANAGERS, OFFICERS, EMPLOYEES, CONTRACTORS, AGENTS, AFFILIATES AND LICENSORS (THE “COMPANY PARTIES”) ARE NOT LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE DAMAGES; LOST PROFITS, REVENUE, DONATIONS OR GOODWILL; LOSS OR CORRUPTION OF DATA; BUSINESS INTERRUPTION; OR THE COST OF SUBSTITUTE SERVICES. THE TRANSACTION AND THIRD-PARTY LOSSES DESCRIBED IN SECTIONS 4, 5 AND 6, AND ANY FINES, PENALTIES OR ASSESSMENTS IMPOSED ON CUSTOMER BY A CARD NETWORK, NACHA, A BANK, A PAYMENT PROCESSOR OR A GOVERNMENT AUTHORITY, ARE ALSO EXCLUDED, WHETHER DIRECT OR INDIRECT.

**10.2 Liability cap.** THE COMPANY PARTIES’ TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THESE TERMS, THE SOFTWARE OR ANY SERVICES WILL NOT EXCEED THE GREATER OF (A) US $500 OR (B) THE SUBSCRIPTION FEES PAID OR PAYABLE FOR THE THREE MONTHS BEFORE THE EVENT FIRST GIVING RISE TO LIABILITY (FOR AN ANNUAL SUBSCRIPTION, ONE-QUARTER OF THAT YEAR’S SUBSCRIPTION FEE). Transaction amounts, Payment Processor fees and Implementation Services fees do not count toward this cap. This is one cap for all claims combined; it does not reset with new claims, and amounts paid reduce it.

**10.3 How these limits apply.** Sections 10.1 and 10.2 apply under every legal theory, including contract, tort, negligence, strict liability and statute, even if a Company Party was told such damages were possible and even if a remedy fails of its essential purpose. The fees reflect this allocation of risk.

**10.4 Nonexcludable liability.** Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited, including liability for gross negligence, fraud or willful misconduct. This Section controls every disclaimer, exclusion, limitation and indemnity in these Terms.

**10.5 Time to bring claims.** Customer must bring any claim against a Company Party within one year after the claim arises, or the claim is permanently barred, unless law requires a longer period.

## 11. Customer indemnification

**11.1 Covered claims.** Customer will defend, indemnify and hold harmless the Company Parties from third-party claims, and from related damages, judgments, settlements, fines, penalties and reasonable attorneys’ fees, arising from:

- Customer Data, or Transactions initiated through the Customer Org;
- Customer’s payment practices or failure to comply with Section 4.3;
- fraud, chargebacks, ACH returns or misdirected payouts involving Customer’s accounts;
- claims by Customer’s payers, donors, vendors, Payment Processors, banks or card networks;
- Customer’s configuration, code, flows or other packages; or
- breach of these Terms or law by Customer or its users.
**11.2 Exceptions and process.** Customer has no obligation to the extent a claim results from a Company Party’s gross negligence, fraud or willful misconduct. Company will give Customer prompt notice and reasonable cooperation, at Customer’s expense, and Customer will control the defense with counsel reasonably acceptable to Company. Company may participate with its own counsel at its own expense. Customer may not settle a claim in a way that admits fault for, imposes obligations on, or fails to fully release a Company Party without Company’s written consent.

**11.3 No Company indemnity.** Company has no obligation to defend or indemnify Customer, including for intellectual property claims.

## 12. Intellectual property, restrictions and confidentiality

**12.1 Ownership.** Company and its licensors own the Software and all related code, components, templates, tools, know-how and improvements, including anything created during Implementation Services. Customer may keep using, for its internal purposes, the flows, layouts and reports built in the Customer Org specifically for Customer, but this gives no rights to the Software itself. Company may use any feedback freely.

**12.2 Restrictions.** Customer must not, and must not let others:

- copy, modify, decompile, reverse engineer or extract the source code of the Software, except as law expressly permits;
- bypass license controls or use the Software in any org other than the Customer Org;
- resell, sublicense or provide the Software to third parties, or use it to process payments for other businesses, unless the Proposal allows it;
- process Transactions that are unlawful or prohibited by Customer’s Payment Processor;
- introduce malicious code or interfere with the Software’s security; or
- use the Software to build a competing product, or publish benchmarks or comparisons of it without Company’s written consent.
Competitors of Company may not subscribe to or access the Software without Company’s written consent.

**12.3 Confidentiality.** Each party will protect the other’s nonpublic information that is marked or reasonably understood as confidential, including Customer Data, credentials, pricing in the Proposal and the Software’s non-public features. Each will use that information only for these Terms and share it only with personnel, advisers and service providers bound by similar duties. These duties do not cover information that is public, already known, independently developed or lawfully received from others.

**12.4 Required disclosure and duration.** A party may disclose confidential information when law requires it, with notice where legally allowed. These duties last three years after termination, and longer for trade secrets and personal data where law requires.

## 13. Suspension and termination

**13.1 Suspension.** Company may immediately suspend Customer’s license or any feature for nonpayment under Section 3.4, suspected fraud or misuse, a security risk, a requirement of law, Salesforce or a Payment Processor, or Customer’s breach of these Terms. Company will restore access once the issue is resolved.

**13.2 Termination for breach.** Either party may terminate these Terms if the other materially breaches them and does not cure the breach within 30 days after written notice. Company may terminate immediately for nonpayment that continues after suspension, fraud, illegal activity or a breach of Section 12.2.

**13.3 Termination by Company without cause.** Company may terminate these Terms for any other reason, including discontinuing Paytram Plus, on 30 days’ notice. If Company terminates under this Section, or Customer terminates under Section 13.2 because of Company’s uncured material breach, Company will refund the prepaid Subscription Fee for the unused part of the current Subscription Term. That refund is Customer’s sole remedy for the termination.

**13.4 Effect of termination.** When these Terms end:

- the license ends and the Software stops working in the Customer Org, including all scheduled and recurring Transactions;
- Customer is responsible for moving recurring payments to another solution and notifying its payers;
- Customer must pay all accrued fees; and
- if Company terminates for Customer’s breach, all fees for the rest of the current Subscription Term become immediately due.
**13.5 Uninstalling.** Uninstalling the Paytram managed package can permanently delete Paytram objects and the data in them from the Customer Org. Customer must export any data it needs before uninstalling. Company is not responsible for data lost through uninstallation.

**13.6 Survival.** Payment obligations and Sections 3.3, 6, 7.2, 9, 10, 11, 12, 13.4 through 13.6, and 15 through 19 survive termination.

## 14. Changes to these Terms

Company may update these Terms by posting a new version with an effective date and emailing Customer’s account contact. Changes take effect at Customer’s next renewal, unless they are required by law, Salesforce or a Payment Processor, or do not materially reduce Customer’s rights, in which case they take effect on the posted date. Renewing or continuing to use the Software after a change takes effect is acceptance. No change affects a dispute that has already arisen.

## 15. Governing law

New York law governs these Terms, without regard to conflict-of-law rules. The Federal Arbitration Act governs Section 16.

## 16. Dispute resolution

**16.1 Informal resolution.** Before starting any proceeding, a party must send the other written notice describing the dispute, and the parties will try in good faith to resolve it for 30 days. This does not apply to Company’s claims for unpaid fees.

**16.2 Arbitration.** Except as stated in Sections 16.3 and 16.4, any dispute arising out of or relating to these Terms, the Software or any services will be resolved by final, binding arbitration administered by the American Arbitration Association under its Commercial Arbitration Rules, before a single arbitrator. The seat of arbitration is Rockland County, New York, and hearings may be held remotely as the rules allow. Judgment on the award may be entered in any court with jurisdiction.

**16.3 Small claims.** Instead of arbitration, either party may bring an individual claim in a small claims or commercial claims court with jurisdiction, as long as the claim stays in that court and is not transferred or appealed to a court of general jurisdiction.

**16.4 Court matters.** Either party may go to court for provisional or emergency relief, to compel arbitration or enforce an award, or for claims the law does not allow to be arbitrated. Company may also sue in court to collect unpaid fees. These proceedings must be brought in the state courts in Rockland County, New York or the U.S. District Court for the Southern District of New York, and each party consents to their jurisdiction.

**16.5 Class action waiver.** Claims may be brought only on an individual basis, in arbitration or in court. Neither party may bring or join a class, collective, consolidated or representative proceeding, and the arbitrator may not consolidate claims or award class-wide relief.

**16.6 Fees.** AAA fees and arbitrator compensation are allocated under the AAA rules. Each party bears its own attorneys’ fees, except as Sections 3.4 and 11 or applicable law provide otherwise.

**16.7 Jury trial waiver.** TO THE EXTENT PERMITTED BY LAW, EACH PARTY WAIVES TRIAL BY JURY IN ANY COURT PROCEEDING ARISING OUT OF OR RELATING TO THESE TERMS, THE SOFTWARE OR ANY SERVICES.

**16.8 Severability.** If part of this Section 16 is unenforceable, it is severed and the rest is enforced. If Section 16.5 is unenforceable as to a claim, that claim proceeds in court under Section 16.4, never in class arbitration.

## 17. Acceptance and authority

**17.1 Authority.** The person accepting these Terms confirms that they are at least 18 and authorized to bind Customer. Customer confirms that it is validly organized and in good standing, and that it and its owners are not the subject of U.S. sanctions.

**17.2 Electronic acceptance.** Customer accepts these Terms by checking the acceptance box and submitting the sign-up form, by signing or accepting a Proposal that references them, or by paying any Paytram Plus fee. That action is Customer’s electronic signature. Customer consents to receiving these Terms and all notices electronically. Company may keep records of acceptance, including the name, email, organization, version accepted, date and IP address.

## 18. General

**18.1 Entire agreement and precedence.** These Terms and the Proposal are the entire agreement on this subject and replace all prior discussions. The Proposal controls on fees, start date, Customer Org and Implementation Services scope; these Terms control on everything else. Terms in Customer purchase orders or vendor forms have no effect.

**18.2 Assignment.** Customer may not assign these Terms without Company’s written consent. Company may assign them to an affiliate or in a merger, reorganization or sale of the relevant business.

**18.3 Relationship.** The parties are independent contractors. Other than the Company Parties under Sections 10 and 11, there are no third-party beneficiaries.

**18.4 Force majeure.** Neither party is liable for delays caused by events beyond its reasonable control, including natural disasters, government action, network failures and outages at Salesforce or a Payment Processor. This does not excuse payment obligations.

**18.5 Publicity.** Company may identify Customer by name and logo as a Paytram customer unless Customer opts out by email.

**18.6 Severability and waiver.** An unenforceable provision is limited or severed, and the rest remains in effect. A waiver must be in writing. Headings are for convenience only.

**18.7 Changes **Fast Track Digital may change these Terms at any time by posting the revised Terms at [https://paytram.io/paytram-plus-terms/](https://paytram.io/paytram-plus-terms/) and notifying Customer by email. Revised Terms take effect thirty (30) days after they are posted (the “Effective Date”). If you continue to use Paytram on or after the Effective Date, you accept the revised Terms. If you do not agree to them, your only remedy is to stop using Paytram before the Effective Date. Revised Terms do not apply to disputes or claims that arose before the Effective Date.

## 19. Notices

**19.1 Company.** Fast Track Web Services, LLC, doing business as Fast Track Digital. Legal notices: [[email protected]](/cdn-cgi/l/email-protection), 15 Dike Drive, Monsey, NY 10952. General contact: https://paytram.io/contact/.

**19.2 Customer.** The contact and billing email in the sign-up form or Proposal, which Customer must keep current.

**19.3 Delivery.** Notices may be sent by email or by tracked mail or courier. Email notice is effective when sent to the current address on file, unless it bounces. Mailed notice is effective on documented delivery.

Last Updated: December 2, 2026

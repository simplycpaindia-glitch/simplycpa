# ISC new MCQs: review copy

96 new questions, 8 per ISC topic, taking ISC from 57 to 153. The correct answer is in bold.

## Please check these first

- **Privacy law specifics**: the General Data Protection Regulation's reach to non-European sellers, the 72-hour breach notification, pseudonymized data still being personal data, and standard contractual clauses / the European Union–United States data privacy framework for transfers.
- **HIPAA scope**: covered entities and business associates.
- **Standards sections**: AT-C 320 (SOC 1 examinations), AU-C 402 (user auditors), AT-C 205 (SOC 2).
- **SOC for Cybersecurity** described as general use.
- I avoided the NIST incident response phase names because NIST revised its incident response guidance in 2025.

## it-general-controls

**1. Which of the following is an example of a computer operations general control?** *(easy, conceptual)*

- A. Requiring approval before code is moved to production — That is a change management control.
- **B. Monitoring scheduled batch jobs and resolving failed jobs** — Correct — job scheduling and monitoring are computer operations controls.
- C. Requiring complex passwords — Password rules are logical access controls.
- D. Testing a new system before it goes live — That belongs to program development.

*Explanation:* Information technology general controls are usually grouped as logical access, program change management, program development, and computer operations. Operations controls make sure systems run as intended: job scheduling and monitoring, backups, and handling processing errors.

**2. Each quarter, department managers review a list of everyone with access to the purchasing system and confirm that each person still needs it. This control is best described as:** *(medium, application)*

- A. A preventive application control — It doesn't stop access in advance, and it isn't inside one application's processing.
- B. A computer operations control — It concerns who has access, not running systems.
- **C. A detective logical access control** — Correct — a periodic access review detects inappropriate access after it exists.
- D. A program change control — No code changes are involved.

*Explanation:* User access reviews (recertifications) are detective logical access controls. They catch access that should have been removed or should never have been granted, such as after a job change. They work best when the reviewer understands the roles and the review is evidenced.

**3. A critical production fix had to be made at 2 a.m. without the usual pre-approval. What is the appropriate control over emergency changes like this?** *(medium, application)*

- A. No control is needed for emergencies — Emergency changes are high risk and still need control.
- B. Ban all emergency changes — Sometimes urgent fixes are necessary; the aim is to control them.
- C. Let the developer approve their own change — Self-approval removes the independent check.
- **D. Log the change, then have it reviewed and approved after the fact by an authorized person** — Correct — retrospective review keeps emergency changes under control.

*Explanation:* Emergency change procedures let urgent fixes go in quickly but require them to be logged, documented and approved afterwards by someone independent, usually within a short period. Auditors test that every emergency change in the period received this follow-up review.

**4. Which control best addresses the risk from privileged (administrator or 'superuser') accounts?** *(easy, conceptual)*

- **A. Limit privileged access to a few people and log and review what they do** — Correct — restricting and monitoring privileged activity is the key control.
- B. Give all IT staff administrator rights so they can fix problems quickly — This greatly increases risk.
- C. Share one administrator password among the team — Shared credentials prevent accountability.
- D. Remove all logging to improve performance — Logging is needed to detect misuse.

*Explanation:* Privileged accounts can bypass application controls, change data and disable logs. Good practice is to restrict them to a small number of named individuals, use them only when needed, and log their activity for independent review. Ideally the people being monitored can't change those logs.

**5. Which test gives the best evidence that system access is removed promptly when employees leave?** *(medium, application)*

- A. Ask the IT manager whether access is removed — Inquiry alone is weak evidence.
- B. Read the access termination policy — A policy shows design, not that the control operates.
- **C. Compare the human resources list of leavers with the active user list and the dates access was removed** — Correct — this tests whether the control actually operated for leavers.
- D. Count the number of active users — A count says nothing about whether leavers were removed.

*Explanation:* To test the deprovisioning control, auditors compare an independent source of leavers (human resources records) with system user lists and the dates access was disabled. Leavers who still have access, or whose access was removed late, are deviations.

**6. Minimum password length, complexity rules and account lockout after failed attempts are examples of which kind of control?** *(easy, conceptual)*

- **A. Logical access security** — Correct — password settings protect access to programs and data.
- B. Program development — They don't relate to building new systems.
- C. Computer operations — They don't concern running jobs or backups.
- D. Input validation — Input validation checks transaction data, not user authentication.

*Explanation:* Password parameters are part of logical access security: making sure only authorized users can sign in. Auditors often inspect system settings directly rather than relying on the written policy, because the configured settings are what actually operate.

**7. Daily backups of the general ledger database, with periodic test restores, fall into which category of general controls?** *(easy, conceptual)*

- A. Program change management — Backups don't involve changing programs.
- B. Logical access — Backups are not about who can access systems.
- C. Program development — Backups are part of day-to-day operations.
- **D. Computer operations** — Correct — backup and recovery are computer operations controls.

*Explanation:* Computer operations controls include backup and recovery, job scheduling and problem management. Test restores matter: a backup that has never been restored may not work when needed.

**8. An auditor tested an automated calculation control last year and found it effective. This year, under a benchmarking strategy, the auditor can rely on it without retesting the calculation if:** *(hard, application)*

- A. The client says the control hasn't changed — Management's statement alone isn't enough evidence.
- **B. Change management controls are effective and evidence shows the program hasn't changed since it was tested** — Correct — effective change controls and no changes support carrying the result forward.
- C. The control is a manual control — Benchmarking applies to automated controls, which don't vary like manual ones.
- D. The auditor tested it in any prior year — The program must be shown to be unchanged, and the benchmark re-established periodically.

*Explanation:* Automated controls work the same way each time unless the program changes. If general controls (especially change management) are effective and the auditor confirms the program hasn't changed, a prior test can be carried forward. The benchmark should still be re-established from time to time.

## information-systems-fundamentals

**1. In a Platform as a Service (PaaS) cloud arrangement, which is the customer generally responsible for?** *(medium, conceptual)*

- A. The physical data center — The provider manages physical infrastructure in every cloud model.
- B. The operating system patches of the underlying servers — In PaaS the provider manages the operating system.
- **C. The applications it builds and its data** — Correct — the customer manages its applications and data; the provider manages the platform beneath them.
- D. Nothing; the provider is responsible for everything — Customers always keep responsibility for their data and access.

*Explanation:* Under the shared responsibility model, the customer's share shrinks from Infrastructure as a Service to Platform as a Service to Software as a Service. In PaaS the provider runs the infrastructure, operating system and middleware; the customer builds and runs its applications and remains responsible for its data and user access.

**2. A company records sales during the day and updates its master files in one run each night. What is the main risk of this batch processing?** *(easy, conceptual)*

- **A. Master files are out of date during the day** — Correct — until the batch runs, balances such as inventory or credit limits don't reflect the day's transactions.
- B. Transactions cannot be totaled — Batch processing makes control totals easy.
- C. It always requires more staff — Batch processing is usually efficient.
- D. It cannot be audited — Batch systems are audited routinely.

*Explanation:* Batch processing groups transactions and processes them together at intervals. It allows controls such as batch totals but leaves master files out of date between runs, so decisions based on them, such as credit approvals, may use stale information. Real-time systems update records immediately.

**3. What is the main purpose of normalizing a relational database?** *(medium, conceptual)*

- A. To make every table as wide as possible — Normalization usually splits data into narrower, related tables.
- B. To encrypt sensitive fields — Encryption is a security measure, not normalization.
- C. To store all data in a single table — That increases redundancy.
- **D. To reduce data redundancy and avoid update anomalies** — Correct — each fact is stored once, so updates stay consistent.

*Explanation:* Normalization organizes data into related tables so each fact is stored in one place. That prevents anomalies, for example updating a customer's address in one record but not another. Data warehouses are sometimes deliberately denormalized for faster reporting.

**4. In a relational database table, the primary key:** *(easy, conceptual)*

- **A. Uniquely identifies each record in the table** — Correct — no two rows may share a primary key value.
- B. Links to a record in another table — That describes a foreign key.
- C. Encrypts the table — Keys in this sense have nothing to do with encryption.
- D. Must be a customer name — Names are poor keys because they are not unique.

*Explanation:* A primary key is a field (or combination of fields) whose value is unique for every row and never null, such as an invoice number. Foreign keys in other tables refer to it, creating the relationships that make a relational database work.

**5. A company copies historical data from its operational systems into a separate repository, organized for reporting and analysis across several years. This repository is a:** *(easy, conceptual)*

- A. Transaction processing system — Transaction systems record day-to-day activity, not long-term analysis.
- **B. Data warehouse** — Correct — data warehouses consolidate historical data for analysis.
- C. Firewall — A firewall is a network security device.
- D. Primary key — A primary key is a field in a table.

*Explanation:* Operational (online transaction processing) systems are built for fast recording of individual transactions. A data warehouse holds cleaned, integrated historical data from several sources, organized for queries and online analytical processing. Keeping analysis separate protects operational performance.

**6. Two systems exchange data automatically: the e-commerce site sends each order to the accounting system through a defined interface. This interface is an:** *(easy, conceptual)*

- A. Uninterruptible power supply — That is a power backup device.
- B. Encryption key — Keys protect data; they don't move it between systems.
- **C. Application programming interface (API)** — Correct — an API defines how one system requests or sends data to another.
- D. Intrusion detection system — That monitors for attacks.

*Explanation:* Application programming interfaces let systems communicate in a controlled, defined way. For auditors, interfaces are a risk point: controls should confirm that every transaction sent is received completely and accurately, for example through reconciliations and error logs.

**7. What does server virtualization allow an organization to do?** *(medium, conceptual)*

- **A. Run several virtual machines, each with its own operating system, on one physical server** — Correct — virtualization separates computing environments from physical hardware.
- B. Eliminate the need for any physical hardware — Virtual machines still run on physical servers.
- C. Remove the need for access controls — Virtual environments need access controls too.
- D. Store data only on paper — This is unrelated to virtualization.

*Explanation:* A hypervisor lets one physical server host several isolated virtual machines. This improves hardware use and makes recovery easier, but it adds risks: someone who controls the hypervisor can affect every virtual machine on it.

**8. Remote employees connect to the company network through a virtual private network (VPN). What does the VPN mainly provide?** *(easy, conceptual)*

- A. Faster internet speeds — A virtual private network can actually slow connections slightly.
- B. Automatic data backups — Backups are a separate process.
- C. Protection against all malware — It does not scan for or block malware.
- **D. An encrypted tunnel over a public network** — Correct — data travels encrypted between the user and the company network.

*Explanation:* A virtual private network creates an encrypted connection over the public internet, protecting the confidentiality and integrity of data in transit. It should be combined with strong authentication, ideally multi-factor, because a stolen login would otherwise give an attacker the same tunnel.

## data-management-and-governance

**1. In data governance, who is typically the data custodian?** *(easy, conceptual)*

- A. The business executive who decides who may access the data — That is the data owner.
- **B. The information technology function that stores, backs up and secures the data under the owner's rules** — Correct — custodians implement the controls owners decide.
- C. Any user who reads the data — Users consume data; they don't hold custody responsibilities.
- D. The external auditor — Auditors are independent of data management.

*Explanation:* Data owners (usually business managers) are accountable for a data set: its classification, who may access it and how it may be used. Data custodians (usually information technology) carry out the technical controls: storage, backup, access provisioning and security.

**2. Which of the following is master data rather than transaction data?** *(easy, conceptual)*

- A. A sales invoice for $4,200 — An invoice records a single event: transaction data.
- B. A payment to a supplier — A payment is a transaction.
- C. A journal entry for depreciation — A journal entry is a transaction.
- **D. A vendor record with name, address and bank details** — Correct — master data describes relatively permanent entities used by many transactions.

*Explanation:* Master data (customers, vendors, items, employees, chart of accounts) changes rarely and is used across many transactions. Errors or unauthorized changes in it flow into every related transaction, which is why changes to master files, such as a vendor's bank account, need strong controls.

**3. Data lineage documentation shows:** *(medium, conceptual)*

- **A. Where data came from and every transformation it went through before reaching a report** — Correct — lineage traces data from source to output.
- B. Who owns the company's shares — This is unrelated to data management.
- C. The encryption algorithm used for backups — That is a security setting.
- D. The physical location of the data center — Location is infrastructure information.

*Explanation:* Data lineage traces data from its source systems, through extracts and transformations, to reports and analytics. It helps confirm that reported figures are complete and accurate, and it shows the effect of a change in a source system.

**4. Why does an organization classify its data (for example public, internal, confidential and restricted)?** *(easy, conceptual)*

- A. To make all data equally accessible — Classification does the opposite: it differentiates.
- **B. To apply protection proportionate to each category's sensitivity** — Correct — controls such as encryption and access limits follow the classification.
- C. To delete confidential data — Classification decides protection, not deletion.
- D. To meet the requirements of the income tax code — Data classification is a governance practice, not a tax rule.

*Explanation:* Classification labels data by sensitivity so the organization can match controls to risk. Restricted data might need encryption, strict access and logging, while public data needs few controls. Without classification, organizations tend to over-protect trivial data and under-protect sensitive data.

**5. How does a data lake differ from a data warehouse?** *(medium, conceptual)*

- A. A data lake holds only structured, cleaned data — That describes a data warehouse.
- B. A data lake cannot store large volumes — Data lakes are designed for very large volumes.
- **C. A data lake stores raw data in its native format, including unstructured data, until it is needed** — Correct — structure is applied when the data is read.
- D. They are the same thing — They differ in structure and purpose.

*Explanation:* A data warehouse stores structured, processed data in a schema designed in advance for reporting. A data lake stores raw data of any type (logs, documents, images) and applies structure when it is analyzed. Without governance, a data lake can become a 'data swamp' of unreliable data.

**6. A review finds that 30% of customer records have no email address, although the field is required for invoicing. Which data quality dimension is affected?** *(easy, application)*

- A. Timeliness — Timeliness concerns whether data is current and available when needed.
- B. Uniqueness — Uniqueness concerns duplicate records.
- C. Consistency — Consistency concerns agreement of the same data across systems.
- **D. Completeness** — Correct — required values are missing.

*Explanation:* Common data quality dimensions include accuracy, completeness, consistency, timeliness, validity and uniqueness. Missing required values are a completeness problem. Here it could delay invoicing and collections, so the fix is both cleaning the records and adding input controls.

**7. A company is disposing of old laptops that held customer data. Which approach is most appropriate?** *(easy, application)*

- A. Delete the files and empty the recycle bin — Deleted files can often be recovered.
- B. Reformat the drives once — A quick reformat may leave data recoverable.
- **C. Securely wipe or physically destroy the drives and keep a record of destruction** — Correct — secure sanitization and documentation prevent recovery and prove disposal.
- D. Donate them as they are — This risks exposing customer data.

*Explanation:* Deleting or quickly reformatting leaves data recoverable. Secure disposal uses overwriting or cryptographic erasure designed for the media, or physical destruction (shredding, degaussing magnetic drives), with a certificate or log of destruction to show it happened.

**8. Metadata is best described as:** *(easy, conceptual)*

- **A. Data about data, such as field definitions, owners, sources and update dates** — Correct — metadata describes and gives context to data.
- B. Data that has been encrypted — Encryption doesn't make data metadata.
- C. Data from social media — Source type doesn't define metadata.
- D. Duplicate data — Duplicates are a quality problem, not metadata.

*Explanation:* Metadata describes other data: what a field means, its format, where it comes from, who owns it and when it was last updated. Good metadata, often kept in a data dictionary or catalog, lets users find and correctly interpret data.

## security-fundamentals

**1. What property of a cryptographic hash function makes it useful for checking that a file has not been altered?** *(medium, conceptual)*

- A. It can easily be reversed to recover the original file — Hash functions are one-way; they can't be reversed.
- **B. Any change to the file produces a different hash value** — Correct — comparing hash values reveals alteration.
- C. It encrypts the file so no one can read it — Hashing doesn't hide the file's contents.
- D. It compresses the file to save space — Hashing is not compression.

*Explanation:* A hash function turns any input into a fixed-length value. It is one-way, and even a tiny change in the input produces a completely different hash. Comparing a file's current hash with a stored one shows whether it has changed, supporting data integrity.

**2. A sender adds a digital signature to a contract. Which key does the sender use to create the signature, and which does the recipient use to verify it?** *(hard, conceptual)*

- **A. Sender's private key to sign; sender's public key to verify** — Correct — only the sender holds the private key, and anyone can verify with the public key.
- B. Recipient's public key to sign; recipient's private key to verify — That pairing is used for confidentiality (encryption), not signatures.
- C. Sender's public key to sign; recipient's private key to verify — Signing requires the signer's private key.
- D. A shared secret key for both — That is symmetric cryptography, which can't prove which party signed.

*Explanation:* A digital signature is created with the signer's private key and verified with the signer's public key. Because only the signer holds the private key, a valid signature proves who signed (authentication and non-repudiation) and that the document hasn't changed (integrity).

**3. A company protects its systems with firewalls, multi-factor authentication, encryption, endpoint protection and employee training, so that one failed control does not expose everything. This approach is called:** *(easy, conceptual)*

- A. Single sign-on — Single sign-on is an authentication convenience, not a layering strategy.
- B. Least privilege — Least privilege limits each user's access; it is one layer.
- **C. Defense in depth** — Correct — several independent layers of controls.
- D. Security through obscurity — That relies on secrecy of design, which is weak on its own.

*Explanation:* Defense in depth layers preventive, detective and corrective controls across people, processes and technology. An attacker who gets past one layer, such as a phishing email past the filter, should still be stopped or detected by another, such as multi-factor authentication or monitoring.

**4. Which statement best describes a zero trust security model?** *(medium, conceptual)*

- A. Users inside the corporate network are trusted automatically — That is the traditional perimeter model that zero trust replaces.
- B. No user is ever given access to anything — Zero trust grants access, but only after verification.
- C. Only external users need to authenticate — Internal users must also be verified.
- **D. Every access request is verified, whatever its location, and given the least access needed** — Correct — 'never trust, always verify'.

*Explanation:* Zero trust assumes the network may already be compromised. Each request is authenticated and authorized using identity, device health and context, and access is limited to what is needed. It suits cloud services and remote work, where there is no clear network perimeter.

**5. Which control best limits the damage of a ransomware attack that encrypts a company's servers?** *(medium, application)*

- **A. Regular backups kept offline or immutable, with tested restores** — Correct — clean, unreachable backups allow recovery without paying.
- B. A longer password expiry period — That doesn't help recover encrypted data.
- C. Backups stored on the same network share as the servers — Ransomware often encrypts reachable backups too.
- D. Turning off antivirus to improve performance — This increases the risk of infection.

*Explanation:* Ransomware encrypts data and demands payment. Prevention (patching, email filtering, least privilege) reduces the chance of infection, but recovery depends on backups the malware can't reach (offline or immutable) and on restores that have actually been tested.

**6. Someone without a badge follows an employee through a secured door before it closes. This is:** *(easy, conceptual)*

- A. Phishing — Phishing uses fraudulent messages.
- **B. Tailgating (piggybacking)** — Correct — following an authorized person through a physical access point.
- C. Pretexting — Pretexting uses an invented story to obtain information.
- D. Spoofing — Spoofing fakes an identity such as an email address.

*Explanation:* Tailgating is a physical social engineering attack. Controls include security awareness training (challenging people without badges), mantraps or turnstiles that admit one person at a time, and guards.

**7. How does a penetration test differ from a vulnerability scan?** *(medium, conceptual)*

- A. A penetration test only lists missing patches — That describes a vulnerability scan.
- B. A vulnerability scan exploits weaknesses to gain access — Scans identify weaknesses but don't exploit them.
- **C. A penetration test actively tries to exploit weaknesses to show what an attacker could achieve** — Correct — it simulates a real attack.
- D. They are the same — They differ in depth and method.

*Explanation:* A vulnerability scan is an automated check for known weaknesses, such as missing patches or misconfigurations. A penetration test goes further: authorized testers try to exploit weaknesses, chaining them together, to show real-world impact. Both need formal authorization and defined scope.

**8. What is the key difference between an intrusion detection system and an intrusion prevention system?** *(easy, conceptual)*

- A. A detection system blocks traffic; a prevention system only alerts — This is reversed.
- B. Neither monitors network traffic — Both monitor traffic.
- C. A prevention system is only for physical security — Both are network or host security tools.
- **D. A detection system alerts on suspicious activity; a prevention system can also block it automatically** — Correct — detection is passive; prevention acts inline.

*Explanation:* Intrusion detection systems monitor traffic or hosts and raise alerts for people to investigate (detective). Intrusion prevention systems sit in the traffic path and can block or drop malicious traffic automatically (preventive), at the risk of sometimes blocking legitimate activity.

## privacy-frameworks

**1. A US online retailer with no offices in Europe sells goods to customers in France. Does the European Union's General Data Protection Regulation (GDPR) apply to its processing of those customers' personal data?** *(medium, application)*

- A. No, because the retailer has no European establishment — The regulation reaches organizations outside the European Union in certain cases.
- B. Only if the retailer has over 250 employees — There is no such general size exemption from its scope.
- C. Only for customers who are European Union citizens living in the United States — Scope depends on the location of the individuals in the European Union, not citizenship.
- **D. Yes, because it offers goods to individuals in the European Union** — Correct — offering goods or services to people in the European Union brings it in scope.

*Explanation:* The General Data Protection Regulation applies to organizations established in the European Union and also to those outside it that offer goods or services to, or monitor the behavior of, individuals in the European Union. Non-European companies can therefore be subject to it.

**2. Under the General Data Protection Regulation, when must a controller generally notify the supervisory authority of a personal data breach that poses a risk to individuals?** *(medium, conceptual)*

- **A. Within 72 hours of becoming aware of it** — Correct — without undue delay and, where feasible, within 72 hours.
- B. Within 30 days — This is too long.
- C. Only at the end of the year — Breach notification is event-driven.
- D. Never; only the affected individuals are told — The supervisory authority must be notified unless the breach is unlikely to result in risk.

*Explanation:* Controllers must notify the supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware of a breach, unless it is unlikely to result in a risk to individuals' rights. High-risk breaches must also be communicated to the affected individuals.

**3. The Health Insurance Portability and Accountability Act (HIPAA) privacy and security rules apply directly to which organizations?** *(medium, conceptual)*

- A. Every company that holds any health information — Its rules apply to specific types of entities.
- B. Only federal government agencies — Private-sector health organizations are covered.
- **C. Health plans, health care clearinghouses and health care providers that transmit health information electronically, plus their business associates** — Correct — covered entities and their business associates.
- D. Only hospitals with more than 100 beds — There is no bed-count threshold.

*Explanation:* These rules protect protected health information held by covered entities (health plans, clearinghouses and providers conducting certain electronic transactions) and their business associates, such as billing or IT service firms handling that information. An employer's general human resources records are not automatically covered.

**4. 'Privacy by design' means:** *(easy, conceptual)*

- A. Adding privacy controls after a system is launched, if users complain — That is the opposite of privacy by design.
- **B. Building privacy protections into systems and processes from the start, with privacy-friendly default settings** — Correct — privacy is part of the design, not an add-on.
- C. Hiding the privacy policy from users — Transparency is part of privacy by design.
- D. Collecting as much data as possible in case it is useful — That conflicts with data minimization.

*Explanation:* Privacy by design embeds privacy into the whole life cycle of systems and processes: collecting only what is needed, protective defaults, security built in and transparency. Data protection laws such as the General Data Protection Regulation require data protection by design and by default.

**5. A customer asks a company to delete all of her personal data because it is no longer needed for the purpose it was collected for. Under the General Data Protection Regulation, this is the right to:** *(easy, conceptual)*

- **A. Erasure (the 'right to be forgotten')** — Correct — individuals can have data erased in defined circumstances.
- B. Data portability — Portability means receiving data in a usable format or transferring it.
- C. Rectification — Rectification corrects inaccurate data.
- D. Object to marketing only — Objection is a separate right.

*Explanation:* The right to erasure lets individuals have their personal data deleted in certain cases, for example when it is no longer necessary, consent is withdrawn or it was processed unlawfully. It is not absolute: data needed to meet legal obligations, such as tax records, may be kept.

**6. A company replaces customer names with random codes but keeps a separate key that links the codes back to the names. Under the General Data Protection Regulation, the coded data is:** *(hard, conceptual)*

- A. Anonymous data, outside the regulation — Because it can be re-identified with the key, it is not anonymous.
- B. No longer data of any kind — It is still data.
- C. Exempt because it is encrypted — Coding with a key is pseudonymization, and it isn't an exemption.
- **D. Pseudonymized personal data, still subject to the regulation** — Correct — data that can be re-identified remains personal data.

*Explanation:* Pseudonymization reduces risk by separating identifiers from the data, but because the key can re-identify individuals, the data is still personal data. Only truly anonymized data, where individuals can no longer be identified by any reasonably likely means, falls outside the regulation.

**7. The principle of purpose limitation means personal data should be:** *(easy, conceptual)*

- A. Kept forever in case it becomes useful — That conflicts with storage limitation.
- B. Shared with any business partner — Sharing must fit the specified purposes.
- **C. Collected for specified, explicit purposes and not used in ways incompatible with them** — Correct — that is purpose limitation.
- D. Collected without telling the individual — Transparency is required.

*Explanation:* Purpose limitation requires organizations to define why they collect personal data and to avoid further use incompatible with those purposes. Using data for a new, unrelated purpose generally needs a new legal basis, such as fresh consent.

**8. A US company wants to transfer employee personal data from its European Union subsidiary to the United States. Which mechanism is commonly used to make such transfers lawful?** *(hard, application)*

- A. An internal email approving the transfer — Internal approval isn't a recognized transfer mechanism.
- **B. Standard contractual clauses approved by the European Commission** — Correct — they are a widely used safeguard for transfers outside the European Union.
- C. Simply encrypting the data in transit — Encryption is a good control but not, by itself, a legal transfer basis.
- D. No mechanism is needed between related companies — Transfers within a group still need a valid basis.

*Explanation:* Transfers of personal data outside the European Union need an adequacy decision for the destination, or appropriate safeguards such as standard contractual clauses or binding corporate rules. United States organizations can also self-certify under the European Union–United States data privacy framework.

## incident-response

**1. A company decides its order system must be running again within 4 hours of a disruption. This defines the:** *(easy, conceptual)*

- A. Recovery point objective — That is the maximum acceptable data loss, measured back in time.
- **B. Recovery time objective** — Correct — the maximum acceptable time to restore the system.
- C. Mean time between failures — That measures reliability, not recovery targets.
- D. Business impact analysis — The analysis helps set the objective; it isn't the objective itself.

*Explanation:* The recovery time objective is how quickly a system must be restored; the recovery point objective is how much data loss is acceptable. Shorter objectives need more expensive solutions, such as hot sites or real-time replication.

**2. Security staff find ransomware spreading on several servers. What should they generally do first?** *(medium, application)*

- A. Delete the malware from one server and carry on monitoring — Cleaning one machine while others are infected lets it keep spreading.
- B. Pay the ransom immediately — Paying is not a first response and doesn't guarantee recovery.
- **C. Contain it by isolating affected systems from the network** — Correct — containment stops the damage spreading before eradication and recovery.
- D. Restore all servers from backup right away — Restoring before containment risks reinfection.

*Explanation:* Incident handling moves through detection and analysis, containment, eradication and recovery, then lessons learned. Containment comes first once an active incident is confirmed: isolate affected systems and accounts to limit the spread, preserving evidence where possible.

**3. Which recovery site has hardware and connectivity in place but needs data restored and some configuration before use, typically taking days rather than hours?** *(medium, conceptual)*

- **A. Warm site** — Correct — it is partly ready: equipment in place, current data loaded at the time of recovery.
- B. Hot site — A hot site is fully equipped with current data and can take over within hours or less.
- C. Cold site — A cold site has space and utilities but little or no equipment.
- D. Mirrored site — A mirrored site runs in parallel, ready almost instantly.

*Explanation:* Recovery sites trade cost against speed: hot (ready almost at once, most expensive), warm (equipped, but needs data restored and setup) and cold (space and power only, cheapest and slowest). The choice should follow the recovery time objective.

**4. How does a disaster recovery plan differ from a business continuity plan?** *(easy, conceptual)*

- A. They are identical documents — They have different scopes.
- B. Disaster recovery covers all business functions; continuity covers only IT — This is reversed.
- C. Only disaster recovery plans need testing — Both should be tested.
- **D. Disaster recovery focuses on restoring IT systems and data; business continuity covers keeping the whole business operating** — Correct — disaster recovery is part of the broader continuity effort.

*Explanation:* Business continuity planning covers people, facilities, suppliers, communications and manual workarounds, so critical operations continue during a disruption. Disaster recovery planning is the information technology part: restoring systems, data and infrastructure.

**5. During an investigation of suspected fraud, investigators copy a laptop's hard drive and record who handled the copy, when and why. This record is the:** *(easy, conceptual)*

- **A. Chain of custody** — Correct — it documents the handling of evidence so it remains reliable and admissible.
- B. Recovery point objective — That is a recovery target.
- C. Incident severity rating — That classifies the incident, not evidence handling.
- D. Change log — Change logs record system changes.

*Explanation:* A chain of custody documents each transfer and handling of evidence. Combined with forensic copies verified by hash values, it shows the evidence wasn't altered, which is essential if it may be used in legal proceedings or disciplinary action.

**6. The incident response team meets to talk through how it would respond to a simulated data breach, step by step, without touching any systems. This is a:** *(easy, conceptual)*

- A. Full interruption test — That actually shuts down production systems.
- B. Parallel test — That runs recovery systems alongside production.
- **C. Tabletop exercise** — Correct — a discussion-based walk-through of a scenario.
- D. Penetration test — That tests technical security by attempting attacks.

*Explanation:* Tabletop exercises are low-cost, discussion-based tests that check roles, decisions and communication against a scenario. They often reveal gaps in contact lists, decision authority or notification duties. More demanding tests include simulations, parallel tests and full interruption tests.

**7. A company takes a full backup on Sunday and differential backups on the other days. A server fails on Thursday. What is needed to restore it to Wednesday night?** *(medium, application)*

- A. Sunday's full backup and every differential from Monday to Wednesday — Each differential already includes all changes since the full backup.
- **B. Sunday's full backup and Wednesday's differential backup** — Correct — the latest differential contains all changes since the full backup.
- C. Only Wednesday's differential backup — A differential needs the full backup as its base.
- D. Only Sunday's full backup — That would lose Monday to Wednesday's changes.

*Explanation:* A differential backup copies everything changed since the last full backup, so a restore needs the full backup plus the latest differential. An incremental backup copies changes since the last backup of any kind, so a restore needs the full backup plus every incremental in order. Incrementals are faster to make but slower to restore.

**8. What is the main purpose of a business impact analysis?** *(medium, conceptual)*

- **A. To identify critical processes and estimate the impact of their disruption over time, which sets recovery priorities and objectives** — Correct — it drives recovery time and recovery point objectives.
- B. To test firewall rules — That is a technical security test.
- C. To calculate the company's income tax — This is unrelated.
- D. To decide which employees get bonuses — This is unrelated.

*Explanation:* A business impact analysis identifies critical business processes, their dependencies and the financial and operational impact of an outage over time. The results set recovery priorities and the recovery time and recovery point objectives that the continuity and recovery plans must meet.

## business-process-automation

**1. Before an invoice is approved for payment, the system compares it with which documents in a three-way match?** *(easy, conceptual)*

- A. The sales order and the shipping document — Those are revenue-cycle documents.
- B. The bank statement and the check — The match happens before payment, not after.
- **C. The purchase order and the receiving report** — Correct — what was ordered, what was received and what was billed must agree.
- D. The budget and the general ledger — These aren't matched to individual invoices.

*Explanation:* A three-way match compares the purchase order (what was authorized), the receiving report (what arrived) and the vendor invoice (what was billed). Differences in quantity or price above a tolerance are held for review, which prevents paying for goods not ordered or not received.

**2. In an order-to-cash process, the system blocks a sales order when it would push the customer over its approved credit limit. This is:** *(easy, application)*

- **A. A preventive automated control** — Correct — it stops a risky transaction before it happens.
- B. A detective manual control — It acts before the order is accepted, automatically.
- C. A corrective control — Corrective controls fix problems after they occur.
- D. A general IT control — It operates inside one application's transaction flow, so it is an application control.

*Explanation:* Automated credit checks are preventive application controls: they stop sales to customers who may not pay. Their reliability depends on accurate credit limits in the customer master file, which should be changed only with approval.

**3. A company uses software robots to post routine journal entries. Which practice best controls the robots' access?** *(medium, application)*

- A. Let the robots use the login of the employee who built them — Shared human credentials remove accountability and may give excessive access.
- **B. Give each robot its own credentials with only the access it needs, and log its activity** — Correct — unique, least-privilege bot identities keep activity traceable.
- C. Give robots administrator rights so they never fail — This greatly increases risk.
- D. Exempt robots from logging — Robot activity should be logged like a user's.

*Explanation:* Robotic process automation bots should be treated like users: unique identities, least-privilege access, credentials stored securely, and activity logs. Changes to bot scripts should follow change management, because a faulty bot repeats the same error at scale.

**4. Data flows from a payroll system to the general ledger through an automated interface each pay period. Which control best confirms the transfer was complete and accurate?** *(medium, application)*

- A. Reviewing the payroll policy each year — A policy review doesn't check each transfer.
- B. Asking the payroll manager if anything went wrong — Inquiry is weak and not systematic.
- C. Increasing the number of payroll staff — Staffing doesn't verify the interface.
- **D. Reconciling the payroll register totals to the amounts posted in the ledger and reviewing interface error reports** — Correct — reconciliations and error logs detect incomplete or inaccurate transfers.

*Explanation:* Interfaces between systems can drop, duplicate or corrupt records. Controls include record counts and control totals, reconciliations between source and destination, and monitoring of interface error and exception logs, with errors resolved promptly.

**5. A purchasing system automatically sends any purchase order over $25,000 to the chief financial officer for approval. This is an example of:** *(easy, conceptual)*

- **A. An automated authorization (workflow) control** — Correct — the system routes transactions to the right approver based on set rules.
- B. A detective analytic — It acts before the order is placed.
- C. A physical control — No physical assets are protected directly.
- D. Data backup — This is unrelated to backup.

*Explanation:* Workflow tools enforce approval limits by routing transactions to approvers based on amount, type or department. Their effectiveness depends on the approval rules and user roles being set correctly and protected from unauthorized change.

**6. Which automated control best prevents paying the same supplier invoice twice?** *(easy, application)*

- A. A monthly bank reconciliation — This might detect it later but doesn't prevent it.
- B. Requiring two signatures on every check — Signers could approve a duplicate without noticing.
- **C. A system check that rejects an invoice with the same vendor, invoice number and amount as one already entered** — Correct — duplicate checks stop the payment before it happens.
- D. Paying all invoices by wire transfer — The payment method doesn't prevent duplicates.

*Explanation:* Duplicate payments are a common source of loss. Systems can block invoices matching key fields of earlier invoices. Analytics after payment (searching for near-duplicates with slightly altered invoice numbers) is a useful detective backup.

**7. A company exchanges purchase orders and invoices with suppliers through electronic data interchange (EDI). Which risk is especially important?** *(medium, conceptual)*

- A. Paper documents may be lost in the mail — Electronic data interchange removes paper documents.
- **B. Unauthorized or altered transactions may be accepted because there are no paper documents to review** — Correct — controls must authenticate partners and protect message integrity.
- C. Transactions are processed too slowly — Electronic exchange is usually faster.
- D. Suppliers can't send invoices — Invoicing is one of its main uses.

*Explanation:* Electronic data interchange speeds up processing and cuts errors from rekeying, but the audit trail is electronic. Controls include trading partner agreements, authentication of senders, encryption, acknowledgment messages and logs of all transmissions.

**8. Accounts payable receives an email, apparently from a supplier, asking to change the supplier's bank account for future payments. What is the best control?** *(medium, application)*

- A. Update the account if the email uses the supplier's logo — Logos and signatures are easy to fake.
- B. Reply to the email to confirm the request — Replying may reach the fraudster who sent it.
- C. Make the change and review it at year-end — The fraud would succeed long before year-end.
- **D. Verify the request by calling the supplier on a phone number already on file, and have the change independently approved** — Correct — independent verification defeats business email compromise.

*Explanation:* Requests to change vendor bank details are a common business email compromise fraud. Changes to the vendor master file should be verified through a channel already on file (not contact details in the request), approved by someone independent, and reported for review.

## systems-development-life-cycle

**1. In which phase of the systems development life cycle are users' business requirements gathered and documented?** *(easy, conceptual)*

- A. Implementation — By implementation, the system is already built.
- **B. Analysis (requirements definition)** — Correct — analysis defines what the system must do.
- C. Maintenance — Maintenance changes a system already in use.
- D. Testing — Testing checks the system against requirements gathered earlier.

*Explanation:* A traditional life cycle runs from planning, through analysis (requirements), design, development, testing and implementation, to maintenance. Problems in requirements are cheapest to fix early. Involving users and getting sign-off on requirements reduces the risk of building the wrong system.

**2. Which statement best describes an agile development approach compared with waterfall?** *(easy, conceptual)*

- **A. Agile delivers working software in short iterations, with frequent feedback** — Correct — agile is iterative and incremental.
- B. Agile completes each phase fully before starting the next — That describes waterfall.
- C. Agile requires no documentation or testing — Agile still needs testing and enough documentation.
- D. Agile never involves users — Agile relies on frequent user involvement.

*Explanation:* Waterfall moves through phases in sequence with formal sign-offs. Agile builds software in short iterations (sprints), adjusting priorities as users give feedback. Auditors should check that agile teams still apply controls such as testing, approval and segregation of duties before release.

**3. Which conversion approach carries the lowest risk, though at the highest cost?** *(easy, conceptual)*

- A. Direct cutover — Direct cutover is the riskiest.
- B. Pilot — A pilot limits risk to one site but doesn't run both systems everywhere.
- C. Phased — Phased conversion still relies on the new system for each phase without a fallback.
- **D. Parallel** — Correct — running old and new systems side by side lets results be compared and gives a fallback.

*Explanation:* Parallel conversion runs both systems at once and compares outputs until the new one is proven, so it is safest but doubles the workload. Direct cutover is cheapest and riskiest. Pilot and phased conversions sit in between.

**4. A retailer installs a new point-of-sale system in one store first, fixes the problems found, and then rolls it out to the other 200 stores. This is a:** *(easy, application)*

- A. Parallel conversion — Both systems aren't running together across the business.
- **B. Pilot conversion** — Correct — one location tests the system before full rollout.
- C. Direct cutover — Direct cutover switches everywhere at once.
- D. Plunge conversion — 'Plunge' is another name for direct cutover.

*Explanation:* A pilot conversion limits the impact of problems to one site or group while the system is proven in real conditions. Phased conversion, by contrast, introduces the system module by module (for example, payables first, then payroll).

**5. After a change to the tax calculation module, testers rerun earlier test cases on the whole billing system. What kind of testing is this?** *(medium, conceptual)*

- A. Unit testing — Unit testing checks one component on its own.
- B. User acceptance testing — That confirms the system meets business needs before go-live.
- **C. Regression testing** — Correct — it checks that the change didn't break functions that previously worked.
- D. Load testing — Load testing checks performance under heavy use.

*Explanation:* Regression testing reruns earlier tests after a change to confirm nothing that used to work has been broken. It matters because changes often have unexpected side effects in other parts of a system. Automated test suites make regular regression testing practical.

**6. Which type of testing checks that separately built modules, such as order entry and inventory, work correctly together?** *(easy, conceptual)*

- **A. Integration testing** — Correct — it tests the interfaces and data flows between modules.
- B. Unit testing — Unit testing tests modules individually.
- C. Penetration testing — That tests security by simulating attacks.
- D. Desk checking — That is an informal review of code by its author.

*Explanation:* Testing usually moves from unit tests (individual components), to integration tests (components together), to system tests (the whole system), to user acceptance tests (business sign-off). Many defects appear only at the interfaces, which is why integration testing is needed.

**7. What is the main purpose of a post-implementation review?** *(easy, conceptual)*

- A. To write the program code — Coding happens before implementation.
- B. To gather the first user requirements — Requirements come at the start.
- C. To decide whether to start the project — That is done in planning.
- **D. To evaluate whether the new system achieved its objectives and to learn lessons for future projects** — Correct — it compares results with goals after go-live.

*Explanation:* A post-implementation review, usually a few months after go-live, compares actual benefits, costs and performance with the business case, checks that controls work as designed and captures lessons for future projects.

**8. When migrating customer balances from an old system to a new one, which control best confirms the data converted completely and accurately?** *(medium, application)*

- A. Deleting the old system's data before migration — This removes the ability to compare.
- B. Asking users if the balances look right — Informal review is not a reliable control.
- **C. Reconciling record counts and control totals (such as total receivables) between the old and new systems, with sign-off** — Correct — reconciliations prove completeness and accuracy.
- D. Converting the data twice — Repetition doesn't verify accuracy.

*Explanation:* Data conversion is a high-risk step. Controls include cleaning the data before migration, reconciling record counts and financial totals between systems, sample-checking individual records, keeping the old data available and getting formal sign-off from the data owners.

## third-party-and-vendor-risk

**1. In a service organization controls report, what does the inclusive method for a subservice organization mean?** *(medium, conceptual)*

- **A. The subservice organization's relevant controls are included in the description and in the scope of the service auditor's testing** — Correct — they are covered by the report.
- B. The subservice organization's controls are excluded from the report — That is the carve-out method.
- C. The user entity must test the subservice organization itself — The inclusive method covers those controls within the report.
- D. The subservice organization issues its own opinion inside the report — The service auditor's opinion covers both.

*Explanation:* With the inclusive method, the description and the service auditor's testing cover the relevant controls of both the service organization and its subservice organization, which must provide its own management assertion. With carve-out, those controls are excluded and the user needs other evidence about them.

**2. A service organization's controls report covers January to September, but a user company's year ends December 31. The service organization's management provides a letter stating that no significant control changes occurred from October to December. This letter is a:** *(medium, application)*

- A. Engagement letter — Engagement letters set the terms of an engagement.
- B. Management representation letter for the user's audit — The user's own management provides that letter.
- **C. Bridge (gap) letter** — Correct — it covers the gap between the report period and the user's year-end.
- D. Comfort letter — Comfort letters relate to securities offerings.

*Explanation:* A bridge letter comes from the service organization's management, not its auditor, so it gives less assurance than the report. User auditors consider it with other evidence, such as the length of the gap and the user's own monitoring controls, when relying on the report.

**3. Before signing a contract with a new cloud provider that will hold customer data, what should a company do first?** *(easy, application)*

- A. Sign quickly and assess risks after go-live — Assessing after signing loses bargaining power.
- B. Assume the provider is secure because it is large — Size is not evidence of effective controls.
- C. Rely only on the provider's marketing materials — Marketing claims aren't independent evidence.
- **D. Perform due diligence on the provider's security, controls, financial stability and compliance, including reviewing assurance reports** — Correct — due diligence comes before contracting.

*Explanation:* Third-party risk management starts before contracting: assessing the vendor's security, privacy, resilience, financial health and regulatory compliance, often using questionnaires and reports such as SOC 2. Results shape the contract terms and the level of ongoing monitoring.

**4. Why does a company include a 'right to audit' clause in an outsourcing contract?** *(easy, conceptual)*

- **A. To let it, or its auditors, examine the vendor's relevant records and controls** — Correct — it secures access to evidence about the vendor's performance and controls.
- B. To transfer legal responsibility for its financial statements to the vendor — Responsibility can't be transferred by contract.
- C. To let the vendor audit the company — The clause gives the customer rights over the vendor.
- D. To avoid paying the vendor — It relates to oversight, not payment.

*Explanation:* Outsourcing a process doesn't outsource responsibility for it. A right-to-audit clause, together with service level agreements, security requirements and breach notification terms, gives the company the access it needs to monitor the vendor, especially when no independent assurance report is available.

**5. A company's payroll vendor relies on a separate data center provider to host its systems. For the company, the data center provider is a source of:** *(medium, conceptual)*

- A. No risk, since the company has no contract with it — Risks pass along the supply chain even without a direct contract.
- **B. Fourth-party risk** — Correct — the vendor's own vendors create indirect risk.
- C. Inherent audit risk only — This is an operational risk, not just an audit concept.
- D. Market risk — Market risk relates to prices and rates.

*Explanation:* Fourth parties are a vendor's own subcontractors. A failure or breach there can disrupt the company even with no direct relationship. Companies manage this by asking vendors how they oversee their subcontractors and by reading subservice organization disclosures in assurance reports.

**6. A service organization's report on operating effectiveness notes exceptions in testing a control that matters to the user company. What should the user company's auditor do?** *(medium, application)*

- A. Ignore the exceptions, because the service auditor gave an opinion — Exceptions can affect the user's risk assessment even when the opinion is unmodified.
- B. Stop the audit — That overreacts; the auditor evaluates the effect.
- **C. Evaluate the effect of the exceptions on its own risk assessment and planned procedures** — Correct — the user auditor decides how much it can rely on the control.
- D. Ask the service organization to delete the exceptions — Reports can't be altered on request.

*Explanation:* User auditors read a service organization report critically: the period covered, the controls tested, the exceptions noted and the complementary user entity controls. Exceptions may reduce reliance on the service organization's controls and call for more procedures at the user entity.

**7. A company has hundreds of vendors. How should it decide how closely to monitor each one?** *(easy, application)*

- A. Monitor every vendor the same way, however small — Equal effort wastes resources on low-risk vendors.
- B. Monitor only the cheapest vendors — Cost isn't the same as risk.
- C. Never monitor vendors after onboarding — Risk changes over time, so monitoring continues.
- **D. Rank vendors by criticality and risk (such as data access and operational dependence) and monitor high-risk vendors more often and more deeply** — Correct — risk-based tiering focuses effort where it matters.

*Explanation:* Vendor tiering ranks vendors by factors such as access to sensitive data, importance to operations, regulatory impact and how hard they would be to replace. Critical vendors get frequent, in-depth reviews; low-risk vendors get lighter checks.

**8. A company ends its contract with a marketing vendor that holds its customer list. Which step is most important at termination?** *(easy, application)*

- **A. Revoke the vendor's system access and get confirmation that company data has been returned or securely destroyed** — Correct — offboarding closes access and deals with retained data.
- B. Leave the vendor's access active in case the company needs it later — Unused access is a security risk.
- C. Nothing; the contract simply ends — Data and access risks remain after the contract ends.
- D. Publicly announce the termination — This doesn't address the risk.

*Explanation:* Vendor offboarding is part of the third-party life cycle. The company should disable accounts, keys and network connections, retrieve or confirm destruction of its data (with evidence) and update its vendor inventory, as set out in the contract's exit provisions.

## soc-engagements

**1. Who are the intended users of a System and Organization Controls (SOC) 1 report?** *(easy, conceptual)*

- A. The general public — SOC 1 reports are restricted, not general use.
- **B. The service organization's management, its user entities and those entities' auditors** — Correct — they are restricted to these parties.
- C. Only the service organization's shareholders — Shareholders are not the intended users.
- D. Only regulators — Regulators are not the primary intended users.

*Explanation:* SOC 1 reports address controls relevant to user entities' internal control over financial reporting, so their use is restricted to the service organization's management, user entities and user entities' auditors, who have enough understanding to use them properly.

**2. Which of the following is NOT one of the trust services categories used in SOC 2 engagements?** *(easy, conceptual)*

- A. Availability — Availability is a trust services category.
- B. Processing integrity — Processing integrity is a trust services category.
- C. Confidentiality — Confidentiality is a trust services category.
- **D. Profitability** — Correct — profitability is not a trust services category.

*Explanation:* The five trust services categories are security, availability, processing integrity, confidentiality and privacy. Security (the common criteria) is included in every SOC 2 engagement; the others are added depending on the services provided and users' needs.

**3. A company wants a general-use report on its entity-wide cybersecurity risk management program, not just one system it provides to customers. Which report fits best?** *(medium, conceptual)*

- A. SOC 1 Type 2 — SOC 1 covers controls relevant to customers' financial reporting.
- **B. SOC for Cybersecurity** — Correct — it covers the entity-wide cybersecurity risk management program.
- C. SOC 2 Type 1 — SOC 2 focuses on a system, and its use is restricted.
- D. A review of financial statements — A review relates to financial statements, not cybersecurity.

*Explanation:* The System and Organization Controls (SOC) for Cybersecurity examination reports on an organization's whole cybersecurity risk management program and the effectiveness of its controls. It is intended for general use by boards, investors and others.

**4. In a SOC 2 Type 2 report, the service auditor's opinion covers:** *(medium, conceptual)*

- A. Only the design of controls at a point in time — That is a Type 1 report.
- B. The service organization's financial statements — SOC 2 does not cover financial statements.
- **C. The fairness of the system description, the suitability of control design and the operating effectiveness of controls over a period** — Correct — a Type 2 opinion covers all three.
- D. Only whether management's assertion is signed — The opinion addresses the description and the controls.

*Explanation:* Type 1 reports give an opinion on the description and the suitability of design at a point in time. Type 2 reports add operating effectiveness over a period, based on the service auditor's tests, which are described with their results.

**5. Under the carve-out method, a SOC report lists controls the service organization expects its subservice organization to have in place. These are called:** *(hard, conceptual)*

- **A. Complementary subservice organization controls** — Correct — they are needed, alongside the service organization's controls, to achieve the control objectives or criteria.
- B. Compensating controls — Compensating controls make up for a weakness in another control.
- C. Application controls — This is a general category, not the term used in SOC reports.
- D. Entity-level controls — Entity-level controls are broad organizational controls.

*Explanation:* When a subservice organization is carved out, the description identifies the controls it is assumed to operate (complementary subservice organization controls). User entities and their auditors must find out whether those controls actually operate, for example through the subservice organization's own report.

**6. What is the main limitation of a SOC 2 Type 1 report compared with a Type 2 report?** *(easy, conceptual)*

- A. It covers fewer trust services categories — Type 1 and Type 2 can cover the same categories.
- B. It is issued by management rather than an auditor — Both are issued by a service auditor.
- C. It can only be used by the general public — SOC 2 reports are restricted in both types.
- **D. It gives no evidence about whether controls operated effectively over time** — Correct — Type 1 covers design at a point in time only.

*Explanation:* A Type 1 report shows controls were suitably designed and in place on a specific date, but doesn't test whether they worked over a period. Customers relying on controls throughout a year usually ask for a Type 2 report.

**7. The processing integrity trust services category addresses whether:** *(medium, conceptual)*

- **A. System processing is complete, valid, accurate, timely and authorized** — Correct — that is the processing integrity objective.
- B. Personal information is handled according to privacy commitments — That is privacy.
- C. The system is available for operation as committed — That is availability.
- D. Information designated as confidential is protected — That is confidentiality.

*Explanation:* Processing integrity concerns whether system processing achieves its purpose: complete, valid, accurate, timely and authorized processing. It is relevant for services such as payroll, transaction processing or claims handling.

**8. Which section of the attestation standards governs a SOC 1 examination of controls at a service organization relevant to user entities' internal control over financial reporting?** *(hard, conceptual)*

- A. AT-C 215 — AT-C 215 covers agreed-upon procedures engagements.
- B. AU-C 402 — AU-C 402 guides the user auditor, not the service auditor performing the examination.
- **C. AT-C 320** — Correct — AT-C 320 governs these examinations.
- D. AR-C 90 — AR-C 90 covers reviews of financial statements.

*Explanation:* The service auditor performs a SOC 1 examination under AT-C 320. The user auditor, who uses the resulting report in a financial statement audit, follows AU-C 402. SOC 2 examinations are performed under AT-C 205 using the trust services criteria.

## it-audit-and-advisory

**1. An auditor creates fictitious transactions, some valid and some deliberately invalid, and runs them through the client's payroll program to see whether it processes or rejects them correctly. This technique is:** *(medium, conceptual)*

- A. Parallel simulation — Parallel simulation reprocesses real client data with the auditor's own program.
- B. Generalized audit software extraction — That extracts and analyzes client data.
- **C. The test data approach** — Correct — auditor-made test transactions are processed by the client's program.
- D. Continuous monitoring — That is management's ongoing review of controls.

*Explanation:* The test data approach checks the client's program logic and edit checks with auditor-designed transactions. It must be done on the program version actually used in production, and test transactions must be kept out of real records.

**2. An auditor writes a program that recalculates the client's interest on every loan using the client's actual data, then compares the results with the client's system. This is:** *(medium, conceptual)*

- **A. Parallel simulation** — Correct — the auditor's program reprocesses real data so results can be compared.
- B. The test data approach — Test data uses fictitious transactions in the client's program.
- C. An integrated test facility — That uses a dummy entity inside the live system.
- D. A walkthrough — A walkthrough traces a transaction through the process.

*Explanation:* Parallel simulation independently reprocesses actual client data with auditor-controlled software. Differences point to errors in the client's processing. It can cover entire populations rather than samples.

**3. A module built into a company's accounting system continuously flags transactions that meet criteria the auditor defined, such as payments over $100,000, and records them for later review. This is an:** *(medium, conceptual)*

- A. Integrated test facility — That processes dummy transactions through a fictitious entity.
- **B. Embedded audit module** — Correct — the audit routine is built into the client's application.
- C. Uninterruptible power supply — This is power equipment.
- D. Parallel simulation — That reprocesses data outside the client's system.

*Explanation:* Embedded audit modules (or audit hooks) capture selected transactions as they are processed, supporting continuous auditing. They must be built in when the system is designed and protected from tampering.

**4. General IT controls over an application are effective, and the auditor wants to test an automated control that calculates sales tax. How many instances generally need testing?** *(medium, application)*

- A. A statistical sample of at least 60 — Automated controls don't vary like manual ones, so large samples aren't needed.
- B. Every transaction for the year — That isn't necessary when general controls are effective.
- C. None; automated controls never need testing — They must be tested at least once.
- **D. Often just one instance of each relevant scenario** — Correct — with effective general controls, an automated control behaves the same way each time.

*Explanation:* Because a program processes every transaction the same way, testing each relevant condition once (for example each tax rate scenario) can be enough, provided general IT controls, especially change management, are effective throughout the period. Manual controls need larger samples because people vary.

**5. A firm performs an IT consulting engagement for a client that is not an audit client. Under the professional standards for consulting services, the practitioner should:** *(medium, conceptual)*

- A. Take over management decisions to ensure the project succeeds — Practitioners should avoid assuming management responsibilities.
- **B. Agree the scope with the client, act with integrity and objectivity, and communicate significant findings** — Correct — these are core expectations for consulting engagements.
- C. Issue an audit opinion on the system — Consulting engagements don't provide audit opinions.
- D. Avoid documenting the engagement — Engagements should be documented.

*Explanation:* Consulting standards require professional competence, due care, planning and supervision, sufficient relevant data, and an understanding with the client about the engagement's objectives, scope, roles and limitations. The client remains responsible for decisions.

**6. Which statement correctly distinguishes continuous monitoring from continuous auditing?** *(medium, conceptual)*

- **A. Continuous monitoring is performed by management as part of its controls; continuous auditing is performed by auditors to give assurance** — Correct — the difference is who performs it and why.
- B. They are the same activity under different names — They differ in ownership and purpose.
- C. Continuous auditing replaces all internal controls — Auditing doesn't replace management's controls.
- D. Continuous monitoring can only be manual — It is usually automated.

*Explanation:* Continuous monitoring is management's ongoing, usually automated, check that controls and transactions are working as intended; it is part of internal control. Continuous auditing is the auditor's frequent or real-time testing to provide assurance. Strong continuous monitoring lets auditors rely more on management's processes.

**7. Before its first SOC 2 examination, a company engages a CPA firm to identify gaps between its current controls and the trust services criteria, with no opinion issued. This is:** *(medium, application)*

- A. A SOC 2 Type 2 examination — A Type 2 examination results in an opinion.
- B. An audit of financial statements — Financial statements aren't involved.
- **C. A readiness assessment (advisory engagement)** — Correct — it identifies gaps so they can be fixed before the examination.
- D. An agreed-upon procedures engagement on financial data — No specified procedures on financial data are involved.

*Explanation:* A readiness assessment is an advisory service that helps an organization prepare for an attestation engagement. It gives no assurance. If the same firm will later perform the examination, it must consider independence threats such as self-review and management participation.

**8. To test whether every program change was approved, which population should the auditor sample from?** *(hard, application)*

- A. The change tickets in the change management system — Unapproved changes may never have had a ticket.
- **B. A system-generated list of changes actually made to production** — Correct — starting from actual changes catches those made without a ticket.
- C. A list prepared by the developers — Developers could leave out unauthorized changes.
- D. The IT policy manual — A policy isn't a population of changes.

*Explanation:* The direction of testing matters. Sampling from tickets only shows that ticketed changes were approved. Sampling from a complete, system-generated record of production changes (such as logs or code repository history) also reveals changes made outside the process.

## emerging-technology-considerations

**1. A smart contract on a blockchain automatically releases payment when goods are scanned as delivered. What is a key risk?** *(medium, conceptual)*

- **A. Errors in the contract's code will execute automatically and can be hard to reverse** — Correct — code runs exactly as written, including any mistakes.
- B. Smart contracts must be signed on paper — They are self-executing code.
- C. They can't interact with other systems — Many rely on outside data feeds (oracles).
- D. Blockchains can't record payments — Recording value transfers is a core use of blockchains.

*Explanation:* Smart contracts execute automatically when conditions are met. Risks include coding errors, unreliable external data feeds and difficulty reversing transactions. Controls include code review and testing before deployment and validating the data sources the contract relies on.

**2. How does a permissioned blockchain differ from a permissionless (public) blockchain?** *(easy, conceptual)*

- A. Permissioned blockchains have no cryptography — Both use cryptography.
- B. Anyone can join a permissioned blockchain without approval — That describes a permissionless blockchain.
- C. Permissioned blockchains can't record transactions — They record transactions like any blockchain.
- **D. Only approved participants can join and validate transactions on a permissioned blockchain** — Correct — access is controlled by an organization or consortium.

*Explanation:* Permissionless blockchains (such as Bitcoin) let anyone take part and validate transactions. Permissioned blockchains restrict participation to approved members, which is common for business consortiums. They offer more control and privacy but more concentrated trust in the governing parties.

**3. A generative artificial intelligence tool drafts a lease accounting memo that cites a paragraph of the standards that doesn't exist. This is an example of:** *(easy, application)*

- A. Model drift — Drift is gradual decline in performance as data changes.
- **B. A hallucination: plausible-sounding but false output** — Correct — generative models can produce confident but incorrect content.
- C. Overfitting — Overfitting is a training issue where a model fits noise in its data.
- D. Encryption failure — Encryption is unrelated.

*Explanation:* Generative AI can produce fluent output that is factually wrong. When it is used for accounting or audit work, controls should include human review by people with relevant expertise, checking citations against authoritative sources, and clear policies on acceptable use.

**4. A machine learning model that flags suspicious expense claims becomes less accurate over two years as spending patterns change. This is called:** *(medium, conceptual)*

- **A. Model drift** — Correct — the data the model sees changes, so its accuracy declines.
- B. A hallucination — Hallucination is false output from generative models.
- C. Data minimization — That is a privacy principle.
- D. Tokenization — Tokenization replaces sensitive data with tokens.

*Explanation:* Models are trained on past data. When real-world patterns shift, performance can degrade. Organizations should monitor model accuracy, retrain or recalibrate as needed, and keep change control over model updates.

**5. A factory connects hundreds of sensors and machines to its network (the Internet of Things). What is the main new security risk?** *(easy, conceptual)*

- A. The devices reduce network traffic — They usually increase it.
- B. The devices can't connect to the internet — Connection is their purpose.
- **C. A larger attack surface, since many devices have weak default security and are hard to patch** — Correct — each device is a potential entry point.
- D. Paper records are lost — This is unrelated.

*Explanation:* Internet of Things devices often have default passwords, limited patching and little monitoring. Controls include an inventory of devices, changing default credentials, network segmentation that keeps devices away from financial systems, and monitoring their traffic.

**6. A company holds crypto assets in a digital wallet. Which control matters most to protect them?** *(medium, application)*

- A. Publishing the wallet's private key so auditors can see it — Anyone with the private key can move the assets.
- **B. Strong controls over private keys, such as secure storage and requiring several approvals to move assets** — Correct — whoever controls the keys controls the assets.
- C. Keeping a paper list of transactions — Records don't protect the assets.
- D. Changing the company's fiscal year — This is unrelated.

*Explanation:* Crypto assets are controlled through private keys: if a key is stolen, the assets can be moved irreversibly; if it is lost, they may be lost forever. Controls include secure key storage (for example hardware security modules or cold storage), multi-signature approval, segregation of duties and backup of key material.

**7. An auditor finds it hard to understand how a complex artificial intelligence model decides which journal entries to flag. This concern is about the model's:** *(medium, conceptual)*

- A. Availability — Availability is about the system being up and running.
- B. Storage capacity — Capacity is unrelated to understanding decisions.
- C. Encryption — Encryption protects data; it doesn't explain decisions.
- **D. Explainability (transparency)** — Correct — 'black box' models make it hard to evaluate and rely on their outputs.

*Explanation:* Explainability is the ability to understand why a model produced a given output. Without it, management can't readily show that the model works as intended, and auditors find it harder to evaluate. Governance should cover documentation, validation and monitoring of model outputs.

**8. An AI tool that screens loan applications was trained on historical decisions that reflected past discrimination. What is the main risk?** *(easy, application)*

- **A. The tool may repeat the bias in its decisions** — Correct — models learn patterns, including biased ones, from their training data.
- B. The tool will refuse to run — Biased data doesn't stop a model from running.
- C. The tool will run too slowly — Speed is unrelated to bias.
- D. There is no risk because computers are objective — Models reflect their data and design choices.

*Explanation:* Biased training data produces biased outputs, creating ethical, legal and reputational risks. Controls include reviewing training data, testing outcomes across groups, documenting design choices and keeping human oversight of significant decisions.

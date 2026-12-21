import type { Simulation } from "../types";
import { pick, row } from "../build";

// Original ISC simulations with multi-tab exhibits, written for the exam simulator.

const DOMAIN = ["Access to programs and data", "Program changes", "Program development", "Computer operations"] as const;
const DESIGN = ["Design is suitable", "Design gap: control missing or weak"] as const;
const OPERATING = ["No exception in the period", "Exception: control did not operate as described"] as const;
const CUEC = ["Complementary user entity control", "Service organization control", "Not a control objective"] as const;
const REPORT = ["SOC 1 Type 2", "SOC 2 Type 2", "SOC 3", "SOC for Cybersecurity"] as const;
const PHASE = ["Preparation", "Detection and analysis", "Containment, eradication and recovery", "Post-incident activity"] as const;
const PRIVACY = ["Notice", "Choice and consent", "Collection", "Use, retention and disposal", "Access", "Disclosure to third parties"] as const;

export const iscExhibitSimulations: Simulation[] = [
  {
    slug: "itgc-walkthrough-harbor",
    subject: "isc",
    topic: "it-general-controls",
    title: "ITGC walkthrough at Harbor Logistics",
    format: "classification",
    minutes: 18,
    scenario: [
      "You are documenting IT general controls for Harbor Logistics' warehouse system. Use the walkthrough notes and the access listing. Classify each finding.",
    ],
    exhibits: [
      {
        title: "Walkthrough notes",
        text: [
          "Change tickets for the warehouse system are opened by developers. Two emergency changes in March were moved to production by the same developer who wrote the code. A supervisor signed the tickets the next morning.",
          "The nightly backup job failed on 12 nights in the quarter. Operators restarted the job the next day. Restoration from backup was last tested 19 months ago.",
          "New-user requests are emailed by department heads. The IT administrator creates the account the same day. There is no record that access is compared with the request.",
        ],
      },
      {
        title: "Access listing extract",
        table: {
          head: ["User ID", "Role", "Last logon", "Employment status"],
          rows: [
            ["JMEHTA", "Warehouse clerk", "2026-11-02", "Active"],
            ["RSHAH", "IT administrator", "2026-11-03", "Active"],
            ["PKHAN", "Warehouse supervisor", "2026-04-18", "Terminated 2026-05-01"],
            ["BATCH01", "Nightly job", "2026-11-03", "Service account"],
          ],
        },
      },
      {
        title: "Control matrix (draft)",
        table: {
          head: ["Control", "Owner", "Frequency"],
          rows: [
            ["Quarterly user-access review", "IT manager", "Quarterly"],
            ["Change approval before production", "Change advisory board", "Each change"],
            ["Backup success monitoring", "Operations", "Daily"],
            ["Restoration test", "Operations", "Annual"],
          ],
        },
      },
    ],
    instructions: "For each finding, select the ITGC domain and whether the draft matrix still has a design gap.",
    columns: ["Finding", "Domain", "Design"],
    rows: [
      row("Terminated user PKHAN still has an active warehouse-supervisor account", [pick(DOMAIN, "Access to programs and data"), pick(DESIGN, "Design gap: control missing or weak")], "Removing access at termination is logical access. A quarterly review that missed a May termination is not operating, and the listing shows the account was never disabled."),
      row("Developers can move their own emergency changes into production", [pick(DOMAIN, "Program changes"), pick(DESIGN, "Design gap: control missing or weak")], "Segregating development from migration is a program-change control. After-the-fact supervisor sign-off does not prevent the developer from deploying."),
      row("Backup failures are restarted the next day, and restoration has not been tested for 19 months", [pick(DOMAIN, "Computer operations"), pick(DESIGN, "Design gap: control missing or weak")], "Backup and recovery sit in computer operations. An annual restoration test that is 19 months overdue is a design and operating gap."),
      row("Department heads email new-user requests and IT creates the account the same day", [pick(DOMAIN, "Access to programs and data"), pick(DESIGN, "Design is suitable")], "Request-and-provision is a suitable access design if the request is retained. The finding does not by itself show a missing control, though matching the account to the request should be evidenced."),
    ],
    takeaway: "ITGCs fall into access, change, development and operations. A control that exists on paper but is not evidenced, or that lets the same person develop and deploy, is a design gap.",
    approach: [
      "Read the listing first: a terminated user with access is an access finding.",
      "Then read the walkthrough: who can move code, and whether backups can actually be restored.",
      "Match each finding to one of the four ITGC domains, then decide whether the written control would have prevented it.",
    ],
  },
  {
    slug: "soc2-control-matrix-nimbus",
    subject: "isc",
    topic: "soc-engagements",
    title: "Reading a SOC 2 control matrix",
    format: "classification",
    minutes: 18,
    scenario: [
      "Nimbus Payroll processes payroll for client companies. You are a user auditor reviewing Nimbus's SOC 2 Type 2 report for the year ended September 30, 2026. Use the opinion extract, the control matrix and the complementary-control list.",
    ],
    exhibits: [
      {
        title: "Opinion extract",
        text: [
          "In our opinion, Nimbus's description fairly presents the payroll system, the controls were suitably designed, and the controls operated effectively throughout October 1, 2025 to September 30, 2026, except for the exceptions listed in Section IV.",
          "The report covers the Security, Availability and Confidentiality trust services criteria. Processing Integrity and Privacy are not in scope.",
        ],
      },
      {
        title: "Control matrix extract",
        table: {
          head: ["Control", "Criteria", "Test result"],
          rows: [
            ["Access to production requires unique IDs and MFA", "Security", "No exceptions"],
            ["Failed batch jobs are reviewed within one business day", "Availability", "Two jobs sat unreviewed for four days"],
            ["Payroll files are encrypted in transit and at rest", "Confidentiality", "No exceptions"],
            ["Client totals are agreed to the payroll register before release", "Processing Integrity", "Not tested — criterion out of scope"],
          ],
        },
      },
      {
        title: "Complementary user entity controls",
        text: [
          "Clients must review the payroll register Nimbus returns before releasing funds.",
          "Clients must disable a terminated employee's self-service access within one business day.",
          "Clients must notify Nimbus of bank-account changes through the portal, not by email.",
        ],
      },
    ],
    instructions: "Classify each statement using the report extracts.",
    columns: ["Statement", "Classification"],
    rows: [
      row("The opinion covers operating effectiveness over a period", pick(REPORT, "SOC 2 Type 2"), "A Type 2 report opines on design and operating effectiveness over a period. SOC 2 addresses trust services criteria, not financial-statement controls."),
      row("Client review of the returned payroll register", pick(CUEC, "Complementary user entity control"), "The report lists this as something the client must do. Nimbus's controls assume the client performs it."),
      row("Failed batch jobs unreviewed for four days", pick(OPERATING, "Exception: control did not operate as described"), "The control required review within one business day. The test result is an operating exception, even though the overall opinion is qualified only by listed exceptions."),
      row("Agreement of client totals to the payroll register", pick(CUEC, "Not a control objective"), "Processing Integrity is out of scope, so this activity was not tested. It is not a complementary user control in this report."),
      row("Encryption of payroll files in transit and at rest", pick(CUEC, "Service organization control"), "This is a Nimbus control mapped to Confidentiality, and the test found no exceptions."),
    ],
    takeaway: "A SOC 2 Type 2 report covers design and operating effectiveness for the criteria in scope. User auditors still test complementary user entity controls and read the exceptions, even when the opinion is otherwise unmodified.",
    approach: [
      "Confirm report type and which trust services criteria are in scope.",
      "Separate Nimbus controls from complementary user entity controls.",
      "Treat a missed frequency as an operating exception, not a design gap, if the control is described correctly.",
    ],
  },
  {
    slug: "privacy-request-log-corvid",
    subject: "isc",
    topic: "privacy-frameworks",
    title: "Privacy requests at Corvid Ltd.",
    format: "classification",
    minutes: 16,
    scenario: [
      "Corvid Ltd. sells a consumer budgeting app. Privacy counsel asked you to map the week's request log to the privacy notice commitments. Use the notice extract and the request log.",
    ],
    exhibits: [
      {
        title: "Privacy notice extract",
        text: [
          "We collect name, email, bank-transaction feeds you connect, and device identifiers. We use them to provide the app, prevent fraud, and, if you opt in, to send product offers.",
          "You may access, correct or delete your personal information. We keep transaction history for 24 months after you close the account, then delete it.",
          "We share data with the bank-feed processor and with a cloud host. We do not sell personal information.",
        ],
      },
      {
        title: "Request log, week of November 2",
        table: {
          head: ["ID", "Request", "What staff did"],
          rows: [
            ["P-441", "Send me a copy of the data you hold", "Export prepared; identity not yet verified"],
            ["P-442", "Stop using my data for product offers", "Marketing flag left on; ticket closed"],
            ["P-443", "Delete my account", "Account closed; transaction history still in the warehouse"],
            ["P-444", "Why was my bank feed shared with an advertiser?", "Feed processor confirmed it received the data to provide the service"],
          ],
        },
      },
    ],
    instructions: "For each request, select the privacy principle it mainly engages and whether staff followed the notice.",
    columns: ["Request", "Principle", "Followed the notice?"],
    rows: [
      row("P-441 access request, identity not verified", [pick(PRIVACY, "Access"), pick(["Yes", "No"] as const, "No")], "Access is the right principle, but releasing data before verifying identity would itself be a privacy failure. The request is still open, so staff have not yet completed it correctly."),
      row("P-442 opt-out of product offers, flag left on", [pick(PRIVACY, "Choice and consent"), pick(["Yes", "No"] as const, "No")], "Offers require opt-in. Leaving the marketing flag on ignores the withdrawal of consent."),
      row("P-443 deletion, history still in the warehouse", [pick(PRIVACY, "Use, retention and disposal"), pick(["Yes", "No"] as const, "Yes")], "The notice allows retention for 24 months after closure. Keeping the history for now is consistent with that stated period, provided it is deleted when the period ends."),
      row("P-444 bank feed shared with the processor", [pick(PRIVACY, "Disclosure to third parties"), pick(["Yes", "No"] as const, "Yes")], "The notice names the bank-feed processor. Sharing to provide the service is the disclosed purpose, not a sale."),
    ],
    takeaway: "Map each request to the notice: access needs identity checks, marketing needs a live consent flag, retention follows the stated period, and named processors are a disclosure, not a sale.",
    approach: [
      "Read the notice commitments before the log.",
      "Match each ticket to one principle.",
      "Compare what staff did with the notice, not with a generic privacy slogan.",
    ],
  },
  {
    slug: "incident-timeline-harbor",
    subject: "isc",
    topic: "incident-response",
    title: "Incident timeline at Harbor Logistics",
    format: "classification",
    minutes: 16,
    scenario: [
      "Harbor's security team recorded a ransomware event. Place each action in the incident-response phase and decide whether the action was timely against the playbook.",
    ],
    exhibits: [
      {
        title: "Playbook extract",
        text: [
          "Preparation: playbook tested twice a year; backups stored offline.",
          "Detection: isolate a confirmed infected host within 30 minutes of confirmation.",
          "Containment: disable compromised accounts and block the command-and-control address.",
          "Recovery: restore from the last clean offline backup; do not pay a ransom as the first step.",
          "Post-incident: lessons-learned meeting within ten business days.",
        ],
      },
      {
        title: "Timeline, November 4",
        table: {
          head: ["Time", "Action"],
          rows: [
            ["08:10", "Help desk logs 'files renamed with .locked extension'"],
            ["08:40", "Analyst confirms ransomware on WH-07"],
            ["10:05", "WH-07 disconnected from the network"],
            ["10:20", "Compromised admin account disabled"],
            ["11:00", "Restore started from the November 3 offline backup"],
            ["November 20", "Lessons-learned meeting held"],
          ],
        },
      },
      {
        title: "Backup inventory",
        table: {
          head: ["Copy", "Location", "Last successful"],
          rows: [
            ["Nightly disk", "Same data center", "November 4 01:00 — encrypted by the malware"],
            ["Offline weekly", "Off-site vault", "November 3"],
          ],
        },
      },
    ],
    instructions: "For each action, select the phase and whether it met the playbook.",
    columns: ["Action", "Phase", "Met the playbook?"],
    rows: [
      row("WH-07 disconnected at 10:05, 85 minutes after confirmation", [pick(PHASE, "Containment, eradication and recovery"), pick(["Yes", "No"] as const, "No")], "Isolation is containment. The playbook required isolation within 30 minutes of confirmation; 85 minutes missed that."),
      row("Compromised admin account disabled at 10:20", [pick(PHASE, "Containment, eradication and recovery"), pick(["Yes", "No"] as const, "Yes")], "Disabling the account is containment and was done once the host was isolated."),
      row("Restore from the November 3 offline backup", [pick(PHASE, "Containment, eradication and recovery"), pick(["Yes", "No"] as const, "Yes")], "The nightly disk copy was encrypted. Restoring from the offline copy follows the playbook."),
      row("Lessons-learned meeting on November 20", [pick(PHASE, "Post-incident activity"), pick(["Yes", "No"] as const, "No")], "November 4 to November 20 is more than ten business days."),
      row("Offline backups stored in the vault before the event", [pick(PHASE, "Preparation"), pick(["Yes", "No"] as const, "Yes")], "Keeping an offline copy is a preparation control, and it is what made recovery possible."),
    ],
    takeaway: "Preparation is what you do before an incident. Isolation and account disablement are containment. Recovery uses a clean backup. Lessons learned have a deadline too.",
    approach: [
      "Mark confirmation time first: 08:40.",
      "Compare each later action with the playbook clock.",
      "Use the backup inventory to see which copy was still clean.",
    ],
  },
  {
    slug: "vendor-soc-bridge-letter",
    subject: "isc",
    topic: "third-party-and-vendor-risk",
    title: "Vendor SOC report and bridge letter",
    format: "document-review",
    minutes: 16,
    scenario: [
      "Corvid relies on CloudLedger for its general ledger. Corvid's year-end is December 31, 2026. Review the vendor file and decide what the engagement team still needs.",
    ],
    exhibits: [
      {
        title: "SOC 1 Type 2 opinion extract",
        text: [
          "Period covered: October 1, 2025 to September 30, 2026.",
          "Opinion: unmodified, with no exceptions listed.",
          "Subservice organization: the data center is carved out. Complementary subservice controls are listed.",
        ],
      },
      {
        title: "Bridge letter",
        text: [
          "CloudLedger states that from October 1, 2026 to November 15, 2026 there were no material changes to the controls described in the SOC 1 report.",
          "The letter is signed by CloudLedger management, not by the service auditor.",
        ],
      },
      {
        title: "Corvid vendor checklist",
        table: {
          head: ["Item", "Status"],
          rows: [
            ["Complementary user entity controls tested at Corvid", "Not started"],
            ["Data-center SOC report obtained", "Not obtained"],
            ["Gap from December 1 to December 31 covered", "No letter yet"],
          ],
        },
      },
    ],
    instructions: "Select the best next step for each gap.",
    columns: ["Gap", "Next step"],
    rows: [
      row(
        "Report period ends September 30; year-end is December 31",
        pick(
          ["Rely on the report with no further work", "Obtain a bridge letter covering the gap and consider the remaining period", "Discard the SOC report"] as const,
          "Obtain a bridge letter covering the gap and consider the remaining period",
        ),
        "A bridge letter can cover part of the gap. The remaining period still needs inquiry or other evidence.",
      ),
      row(
        "Bridge letter signed only by CloudLedger management",
        pick(
          ["Treat it as a service auditor's opinion", "Use it as management's assertion, not as auditor assurance", "Ignore it"] as const,
          "Use it as management's assertion, not as auditor assurance",
        ),
        "A management bridge letter is not a service auditor's report.",
      ),
      row(
        "Data center carved out and no data-center report on file",
        pick(
          ["No further work: carve-out means the data center is irrelevant", "Obtain assurance on the carved-out data-center controls", "Ask CloudLedger to change the opinion"] as const,
          "Obtain assurance on the carved-out data-center controls",
        ),
        "Carve-out leaves those controls outside the report, so the user needs other evidence.",
      ),
      row(
        "Complementary user entity controls not tested at Corvid",
        pick(
          ["Test them at Corvid", "Assume CloudLedger tested them", "Ask for a SOC 3"] as const,
          "Test them at Corvid",
        ),
        "Complementary user entity controls operate at the user, so the user auditor tests them.",
      ),
    ],
    takeaway: "A clean SOC 1 Type 2 opinion is the start of vendor work, not the end. Cover the gap period, treat a management bridge letter as an assertion, follow carve-outs, and test complementary user controls.",
    approach: [
      "Compare the report period with Corvid's year-end.",
      "Read who signed the bridge letter.",
      "List every carve-out and every complementary user control still open on the checklist.",
    ],
  },
  {
    slug: "change-ticket-sample-isc",
    subject: "isc",
    topic: "systems-development-life-cycle",
    title: "Change-ticket sample for the warehouse system",
    format: "detect-and-correct",
    minutes: 16,
    scenario: [
      "You selected four production changes. Compare each ticket with the change-management policy and decide whether the change was controlled.",
    ],
    exhibits: [
      {
        title: "Change policy",
        text: [
          "Every production change needs a ticket, a test record, approval by someone other than the developer, and migration by operations.",
          "Emergency changes may be approved after the fact within one business day, but the developer still may not migrate the change.",
        ],
      },
      {
        title: "Ticket sample",
        table: {
          head: ["Ticket", "Developer", "Tester", "Approver", "Migrated by", "Emergency?"],
          rows: [
            ["C-118", "A. Rao", "B. Iyer", "C. Shah", "Operations", "No"],
            ["C-119", "A. Rao", "A. Rao", "C. Shah", "Operations", "No"],
            ["C-120", "D. Bose", "B. Iyer", "D. Bose", "D. Bose", "Yes"],
            ["C-121", "A. Rao", "B. Iyer", "C. Shah (next day)", "Operations", "Yes"],
          ],
        },
      },
    ],
    instructions: "For each ticket, select whether it met the policy and the main defect if it did not.",
    columns: ["Ticket", "Met the policy?", "Main defect"],
    rows: [
      row("C-118", [pick(["Yes", "No"] as const, "Yes"), pick(["None", "Developer tested own change", "Developer approved and migrated", "No approval"] as const, "None")], "Different people developed, tested, approved and migrated."),
      row("C-119", [pick(["Yes", "No"] as const, "No"), pick(["None", "Developer tested own change", "Developer approved and migrated", "No approval"] as const, "Developer tested own change")], "The developer tested the change, so testing was not independent."),
      row("C-120", [pick(["Yes", "No"] as const, "No"), pick(["None", "Developer tested own change", "Developer approved and migrated", "No approval"] as const, "Developer approved and migrated")], "Even an emergency change cannot be approved and migrated by the developer."),
      row("C-121", [pick(["Yes", "No"] as const, "Yes"), pick(["None", "Developer tested own change", "Developer approved and migrated", "No approval"] as const, "None")], "Emergency approval the next day by someone other than the developer, with operations migrating, meets the emergency path."),
    ],
    takeaway: "Change management is about who does each step. Emergency timing can relax when approval happens; it does not relax segregation of duties.",
    approach: [
      "Read the policy, including the emergency exception.",
      "For each ticket, check tester, approver and migrator against the developer.",
      "Allow next-day approval only on the emergency path.",
    ],
  },
  {
    slug: "data-quality-dashboard-isc",
    subject: "isc",
    topic: "data-management-and-governance",
    title: "Data-quality dashboard for customer master",
    format: "calculation",
    minutes: 15,
    scenario: [
      "The data steward sent the customer-master quality dashboard. Compute the rates the governance committee asked for. Enter percentages to one decimal place.",
    ],
    exhibits: [
      {
        title: "Dashboard, November 2026",
        table: {
          head: ["Measure", "Count"],
          rows: [
            ["Customer records", "8,000"],
            ["Records missing a tax ID", "240"],
            ["Duplicate customer IDs", "80"],
            ["Records with an invalid country code", "40"],
            ["Records updated in the last 90 days", "6,400"],
          ],
        },
      },
      {
        title: "Steward notes",
        text: [
          "A record can fail more than one check. The committee wants each rate computed on the full population of 8,000.",
          "Completeness here means the tax ID is present. Validity means the country code is on the approved list. Uniqueness fails when the customer ID is duplicated.",
        ],
      },
    ],
    instructions: "Enter each rate as a percentage to one decimal place.",
    columns: ["Measure", "Rate (%)"],
    rows: [
      row("Incomplete tax ID rate", { kind: "number", answer: 3, tolerance: 0.05 }, "240 / 8,000 = 3.0%."),
      row("Duplicate ID rate", { kind: "number", answer: 1, tolerance: 0.05 }, "80 / 8,000 = 1.0%."),
      row("Invalid country-code rate", { kind: "number", answer: 0.5, tolerance: 0.05 }, "40 / 8,000 = 0.5%."),
      row("Share of records updated in 90 days", { kind: "number", answer: 80, tolerance: 0.05 }, "6,400 / 8,000 = 80.0%."),
    ],
    takeaway: "Data-quality rates use the population the steward defined. Completeness, uniqueness and validity are different checks and are not added together unless the question asks for a combined defect rate.",
    approach: [
      "Use 8,000 as the denominator for every rate.",
      "Convert each count to a percentage to one decimal place.",
      "Do not net the defects against each other; a record can fail more than one check.",
    ],
  },
  {
    slug: "bot-access-review-isc",
    subject: "isc",
    topic: "business-process-automation",
    title: "Bot access review for accounts payable",
    format: "classification",
    minutes: 15,
    scenario: [
      "Accounts payable uses three bots. Review the inventory and the run log, then classify each finding.",
    ],
    exhibits: [
      {
        title: "Bot inventory",
        table: {
          head: ["Bot", "Owner", "Access", "Last review"],
          rows: [
            ["AP-MATCH", "AP manager", "Read invoices, write match status", "October 2026"],
            ["AP-PAY", "Unassigned", "Create payment files, release payments", "Never"],
            ["AP-VENDOR", "Vendor master clerk", "Create and edit vendors", "October 2026"],
          ],
        },
      },
      {
        title: "Run log extract",
        table: {
          head: ["Bot", "Event", "Reviewed?"],
          rows: [
            ["AP-MATCH", "12 invoices failed three-way match", "Yes, exception queue"],
            ["AP-PAY", "Payment file released at 02:14", "No human review"],
            ["AP-VENDOR", "Vendor bank account changed", "No"],
          ],
        },
      },
    ],
    instructions: "Select the control that is missing or failed.",
    columns: ["Finding", "Control"],
    rows: [
      row("AP-PAY has no owner and has never been reviewed", pick(["Named owner and periodic access review", "Three-way match", "Offline backup"] as const, "Named owner and periodic access review"), "Every bot needs an owner and a review of its access."),
      row("AP-PAY can both create and release payment files", pick(["Segregation of duties", "Hashing", "Pilot conversion"] as const, "Segregation of duties"), "Creating and releasing payments in one identity is a segregation failure."),
      row("Payment file released with no human review", pick(["Human review of high-risk bot output", "Check digit", "Data lake"] as const, "Human review of high-risk bot output"), "Releasing payments is high-risk; the run log shows no review."),
      row("Vendor bank-account change not reviewed", pick(["Independent review of master-data changes", "Parallel simulation", "Tokenization"] as const, "Independent review of master-data changes"), "A bank-account change is a classic fraud path and needs review outside the bot."),
    ],
    takeaway: "Bots inherit the same control ideas as people: named owners, least privilege, segregation of duties, and review of high-risk output.",
    approach: [
      "Start with the inventory: owner, access, last review.",
      "Then read the run log for unreviewed high-risk events.",
      "Name the missing control, not a technology slogan.",
    ],
  },
];

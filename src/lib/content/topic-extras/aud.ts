import { PCAOB_STANDARDS, type TopicExtras } from "./types";

/** AU-C sections are in the AICPA's Professional Standards; PCAOB standards are free online. */
export const AUD_EXTRAS: Record<string, TopicExtras> = {
  "analytical-procedures": {
    traps: [
      "Analytical procedures are required in planning (risk assessment) and near the end of the audit (overall review). Using them as substantive tests is optional.",
      "The more precise the expectation and the more reliable the data behind it, the more evidence a substantive analytical procedure gives.",
      "A ratio that doesn't move when it should is as suspicious as one that moves when it shouldn't.",
      "Management's explanation for a significant difference is not evidence by itself: corroborate it.",
    ],
    related: ["audit-planning-and-materiality", "evidence-types-and-procedures", "written-representations-and-completing-the-audit"],
    citations: [
      { label: "AU-C 520: Analytical procedures" },
      { label: "PCAOB AS 2305: Substantive analytical procedures", href: PCAOB_STANDARDS },
    ],
  },
  "assessing-risk-of-material-misstatement": {
    traps: [
      "Risk of material misstatement (inherent and control risk) is the entity's risk; the auditor assesses it but can't change it. Detection risk is the only part the auditor controls.",
      "Inherent risk is assessed on a spectrum, and significant risks sit at the upper end of it.",
      "For significant risks, the auditor must perform substantive procedures that respond specifically to that risk; analytical procedures alone aren't enough.",
      "If you plan to rely on controls, control risk is assessed below maximum and the controls must be tested.",
    ],
    related: ["understanding-the-entity-and-internal-control", "responding-to-assessed-risks", "fraud-risk"],
    citations: [
      { label: "AU-C 315: Understanding the entity and assessing the risks of material misstatement" },
      { label: "PCAOB AS 2110: Identifying and assessing risks of material misstatement", href: PCAOB_STANDARDS },
    ],
  },
  "attestation-and-soc-engagements": {
    traps: [
      "An examination gives reasonable assurance (an opinion); a review gives limited assurance (a conclusion); agreed-upon procedures give no assurance, only findings.",
      "A SOC 1 report covers controls relevant to user entities' financial reporting; SOC 2 covers the Trust Services Criteria (security, availability, processing integrity, confidentiality, privacy).",
      "A Type 1 report covers the design of controls at a point in time; a Type 2 also tests their operating effectiveness over a period.",
      "The practitioner needs to be independent for examinations, reviews and agreed-upon procedures alike.",
    ],
    related: ["reviews-compilations-and-aup", "group-audits-and-using-others-work", "it-controls-in-audit"],
    citations: [
      { label: "AT-C 105, 205 and 210: Attestation standards (examinations and reviews)" },
      { label: "AT-C 320: Reporting on controls at a service organization (SOC 1)" },
    ],
  },
  "audit-planning-and-materiality": {
    traps: [
      "Audit risk = risk of material misstatement × detection risk. Higher assessed risk means lower acceptable detection risk, so more or better substantive work.",
      "Performance materiality is set below overall materiality to cover undetected and uncorrected misstatements.",
      "Materiality can be revised during the audit if new information would have changed it at the start.",
      "The audit strategy sets scope, timing and direction; the audit plan details the procedures. Both are updated as the audit goes on.",
    ],
    related: ["assessing-risk-of-material-misstatement", "engagement-acceptance-and-quality-management", "analytical-procedures"],
    citations: [
      { label: "AU-C 300: Planning an audit" },
      { label: "AU-C 320: Materiality in planning and performing an audit" },
    ],
  },
  "audit-reports": {
    traps: [
      "Material and pervasive misstatement means an adverse opinion; material but not pervasive means qualified. For a scope limitation, the same split gives a disclaimer or a qualified opinion.",
      "An emphasis-of-matter paragraph points to something already disclosed in the statements and doesn't change the opinion.",
      "For nonissuers, the opinion section comes first, followed by the basis for opinion.",
      "Critical audit matters are required in PCAOB audit reports for most issuers; key audit matters in nonissuer reports only when the auditor is engaged to report them.",
    ],
    related: ["written-representations-and-completing-the-audit", "related-parties-and-going-concern", "group-audits-and-using-others-work"],
    citations: [
      { label: "AU-C 700, 705 and 706: Forming an opinion, modifications, and emphasis-of-matter paragraphs" },
      { label: "PCAOB AS 3101: The auditor's report", href: PCAOB_STANDARDS },
    ],
  },
  "audit-sampling": {
    traps: [
      "In tests of controls, the risk of assessing control risk too low hurts effectiveness; too high only hurts efficiency.",
      "In substantive tests, incorrect acceptance hurts effectiveness; incorrect rejection only hurts efficiency.",
      "Sample size goes up when tolerable misstatement or the tolerable deviation rate goes down, or when expected misstatement goes up.",
      "Monetary-unit sampling favors large items, so it suits overstatement but is poor at finding understatement and zero balances.",
    ],
    related: ["evidence-types-and-procedures", "responding-to-assessed-risks"],
    citations: [
      { label: "AU-C 530: Audit sampling" },
      { label: "PCAOB AS 2315: Audit sampling", href: PCAOB_STANDARDS },
    ],
  },
  "auditing-accounting-estimates": {
    traps: [
      "The three approaches: test management's process, develop your own independent estimate or range, or use events up to the report date.",
      "A difference between management's point estimate and a reasonable auditor's range is a misstatement only to the extent it falls outside the range.",
      "Look at estimates taken together across the audit: a run of estimates all leaning the same way can signal management bias.",
      "Do a retrospective review of last year's estimates to judge management's process, not to find fault in hindsight.",
    ],
    related: ["assessing-risk-of-material-misstatement", "fraud-risk", "group-audits-and-using-others-work"],
    citations: [{ label: "AU-C 540: Auditing accounting estimates and related disclosures" }],
  },
  "engagement-acceptance-and-quality-management": {
    traps: [
      "Before accepting, the successor auditor asks the predecessor about management's integrity, disagreements and the reasons for the change, with the client's permission. A refusal to give permission is a warning sign.",
      "Preconditions for an audit: an acceptable financial reporting framework and management's agreement to its responsibilities. Without them, don't accept.",
      "The engagement letter is required in writing and signed by both sides.",
      "SQMS No. 1 replaces the old quality control rules with a risk-based quality management system that each firm designs for itself.",
    ],
    related: ["professional-ethics-and-independence", "audit-planning-and-materiality"],
    citations: [
      { label: "AU-C 210: Terms of engagement" },
      { label: "AICPA SQMS No. 1: A firm's system of quality management" },
      { label: "PCAOB QC 1000: A firm's system of quality control", href: PCAOB_STANDARDS },
    ],
  },
  "evidence-types-and-procedures": {
    traps: [
      "Testing from the records to the source documents (vouching) checks existence or occurrence; testing from the source documents to the records (tracing) checks completeness.",
      "Evidence from independent outside sources is more reliable than evidence from the entity; original documents beat copies; direct observation beats inquiry.",
      "Inquiry alone is never enough evidence for a test of controls.",
      "Confirmations are strong evidence of existence for receivables, but weak evidence of valuation.",
    ],
    related: ["audit-sampling", "analytical-procedures", "responding-to-assessed-risks"],
    citations: [
      { label: "AU-C 500: Audit evidence" },
      { label: "AU-C 501: Specific considerations for selected items (inventory, litigation)" },
      { label: "AU-C 505: External confirmations" },
    ],
  },
  "fraud-risk": {
    traps: [
      "Always presume a fraud risk in revenue recognition. Rebut it only with documented reasons.",
      "Management override of controls is a risk in every audit: test journal entries, review estimates for bias and look at unusual transactions.",
      "The fraud triangle is incentive or pressure, opportunity, and rationalization or attitude.",
      "Fraud involving senior management is material regardless of amount: communicate it to those charged with governance.",
    ],
    related: ["assessing-risk-of-material-misstatement", "auditing-accounting-estimates", "written-representations-and-completing-the-audit"],
    citations: [
      { label: "AU-C 240: Consideration of fraud in a financial statement audit" },
      { label: "PCAOB AS 2401: Consideration of fraud", href: PCAOB_STANDARDS },
    ],
  },
  "group-audits-and-using-others-work": {
    traps: [
      "Internal auditors' work can reduce, but never replace, the external auditor's own work, and the more judgment involved the less it can be used.",
      "The external auditor keeps sole responsibility for the opinion, whoever did the work.",
      "A specialist's findings can be used only after evaluating the specialist's competence, capabilities and objectivity, and the work itself.",
      "A SOC 1 Type 2 report gives evidence about controls at a service organization; a Type 1 doesn't support control reliance.",
    ],
    related: ["attestation-and-soc-engagements", "it-controls-in-audit", "audit-reports"],
    citations: [
      { label: "AU-C 600: Audits of group financial statements" },
      { label: "AU-C 610 and 620: Using internal auditors and auditor's specialists" },
      { label: "AU-C 402: Audit considerations for an entity using a service organization" },
    ],
  },
  "it-controls-in-audit": {
    traps: [
      "IT general controls (access, change management, operations) support every application control. If they fail, automated controls can't be relied on.",
      "An automated control that works can be tested with a single instance, if IT general controls over it are effective.",
      "Input controls such as edit checks, limit tests and check digits stop errors from entering the system.",
      "Test data checks the client's program with the auditor's data; parallel simulation runs the client's data through the auditor's program.",
    ],
    related: ["understanding-the-entity-and-internal-control", "group-audits-and-using-others-work", "attestation-and-soc-engagements"],
    citations: [{ label: "AU-C 315: Understanding the entity, including its use of IT" }],
  },
  "professional-ethics-and-independence": {
    traps: [
      "Any direct financial interest held by a covered member impairs independence, however small.",
      "An indirect financial interest impairs independence only if it is material to the covered member.",
      "Nonattest services are allowed only if management takes responsibility and the firm performs no management functions.",
      "Issuer audits add SEC and PCAOB rules, such as partner rotation and stricter limits on nonaudit services.",
    ],
    related: ["engagement-acceptance-and-quality-management", "reviews-compilations-and-aup"],
    citations: [
      { label: "AICPA Code of Professional Conduct, ET 1.200: Independence" },
      { label: "PCAOB Rule 3520 and SEC independence rules", href: PCAOB_STANDARDS },
    ],
  },
  "related-parties-and-going-concern": {
    traps: [
      "Going concern looks at a reasonable period of one year from the date the statements are issued or available to be issued.",
      "Substantial doubt with adequate disclosure leads to an unmodified opinion with a going concern paragraph, not a qualified one.",
      "Management's plans can reduce the doubt only if they are probable of being carried out and of working.",
      "Undisclosed related parties are a fraud risk factor: look for unusual terms, transactions with no clear business purpose, and guarantees.",
    ],
    related: ["audit-reports", "fraud-risk", "written-representations-and-completing-the-audit"],
    citations: [
      { label: "AU-C 550: Related parties" },
      { label: "AU-C 570: The auditor's consideration of an entity's ability to continue as a going concern" },
    ],
  },
  "responding-to-assessed-risks": {
    traps: [
      "Higher assessed risk calls for more persuasive evidence: more extensive procedures, tests nearer year-end, or stronger types of evidence.",
      "Substantive procedures are required for every material class of transactions, account balance and disclosure, whatever the control risk.",
      "Tests done at an interim date need roll-forward procedures to cover the period up to year-end.",
      "A dual-purpose test checks a control and a balance with the same items, but each objective must be evaluated separately.",
    ],
    related: ["assessing-risk-of-material-misstatement", "evidence-types-and-procedures", "audit-sampling"],
    citations: [{ label: "AU-C 330: Performing audit procedures in response to assessed risks" }],
  },
  "reviews-compilations-and-aup": {
    traps: [
      "A compilation gives no assurance and doesn't require independence, but the report must say so when the accountant isn't independent.",
      "A review gives limited assurance, mainly from inquiry and analytical procedures; it never involves tests of controls or confirmations.",
      "A preparation engagement doesn't require a report, but each page must say no assurance is provided.",
      "Moving from an audit to a review needs a reasonable justification. A client limiting scope to hide something isn't one.",
    ],
    related: ["attestation-and-soc-engagements", "professional-ethics-and-independence"],
    citations: [
      { label: "SSARS: AR-C 70 (preparation), AR-C 80 (compilation), AR-C 90 (review)" },
      { label: "AT-C 215: Agreed-upon procedures engagements" },
    ],
  },
  "understanding-the-entity-and-internal-control": {
    traps: [
      "The five components of internal control are the control environment, risk assessment, information and communication, control activities, and monitoring.",
      "The auditor must understand controls relevant to the audit in every engagement, even when not planning to rely on them.",
      "A material weakness must be communicated in writing to management and those charged with governance; so must a significant deficiency.",
      "Collusion and management override are inherent limitations: good controls give reasonable, not absolute, assurance.",
    ],
    related: ["assessing-risk-of-material-misstatement", "it-controls-in-audit", "responding-to-assessed-risks"],
    citations: [
      { label: "AU-C 315: Understanding the entity and its internal control" },
      { label: "AU-C 265: Communicating internal control related matters" },
    ],
  },
  "written-representations-and-completing-the-audit": {
    traps: [
      "The representation letter is dated as of the auditor's report date and covers every period reported on.",
      "Representations support, but never replace, other evidence.",
      "If management refuses to sign required representations, the result is a disclaimer of opinion, or withdrawal.",
      "Facts discovered after the report is released that would have changed it call for action: find out whether users are still relying on the statements.",
    ],
    related: ["audit-reports", "related-parties-and-going-concern", "analytical-procedures"],
    citations: [
      { label: "AU-C 580: Written representations" },
      { label: "AU-C 560: Subsequent events and subsequently discovered facts" },
      { label: "AU-C 450: Evaluation of misstatements identified during the audit" },
    ],
  },
};

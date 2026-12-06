import { NIST_CSF, type TopicExtras } from "./types";

export const ISC_EXTRAS: Record<string, TopicExtras> = {
  "business-process-automation": {
    traps: [
      "An automated control performs the same way every time, so once it is shown to work (and IT general controls are effective), a small test is enough.",
      "Robotic process automation copies the steps a person takes on screen; if the underlying process is flawed, the bot repeats the flaw faster.",
      "Segregation of duties still matters when tasks are automated: whoever can change the bot's script shouldn't also approve its output.",
      "Flowcharts show the flow of documents and controls; data flow diagrams show how data moves, without the controls.",
    ],
    related: ["it-general-controls", "systems-development-life-cycle", "emerging-technology-considerations"],
  },
  "data-management-and-governance": {
    traps: [
      "A primary key uniquely identifies each row; a foreign key links a row to the primary key of another table.",
      "Normalization reduces duplicated data and the update errors it causes; a data warehouse may denormalize on purpose for fast analysis.",
      "Data owners decide who may access data; data custodians (often IT) look after it day to day.",
      "Retention and destruction are part of the data life cycle: keeping data longer than needed is a risk, not a safeguard.",
    ],
    related: ["privacy-frameworks", "information-systems-fundamentals", "security-fundamentals"],
  },
  "emerging-technology-considerations": {
    traps: [
      "A blockchain makes records hard to alter, but it can't make the original entry true: garbage in stays garbage forever.",
      "Machine learning models need governance over training data, explainability and monitoring for drift after go-live.",
      "Internet of Things devices widen the attack surface; many ship with weak default credentials and are rarely patched.",
      "Evaluate any new technology with the same questions: what risks does it add, which controls address them, and who is accountable.",
    ],
    related: ["business-process-automation", "security-fundamentals", "data-management-and-governance"],
  },
  "incident-response": {
    traps: [
      "Not every event is an incident: an incident is an event that actually or potentially harms confidentiality, integrity or availability.",
      "The life cycle runs preparation, detection and analysis, containment, eradication and recovery, then post-incident lessons learned.",
      "Preserve evidence and its chain of custody before wiping or rebuilding affected systems.",
      "Notification deadlines come from law and contract (and, for public companies, SEC disclosure rules on material incidents), so know them before an incident happens.",
    ],
    related: ["security-fundamentals", "privacy-frameworks", "third-party-and-vendor-risk"],
    citations: [{ label: "NIST Cybersecurity Framework (Respond and Recover functions)", href: NIST_CSF }],
  },
  "information-systems-fundamentals": {
    traps: [
      "Recovery point objective is how much data you can afford to lose; recovery time objective is how long you can afford to be down.",
      "A hot site can take over almost immediately; a warm site needs some setup; a cold site is just space and power.",
      "In infrastructure as a service the customer manages more (operating systems, applications); in software as a service the provider manages almost everything.",
      "Batch processing is efficient but data is only as current as the last run; real-time processing updates as transactions occur.",
    ],
    related: ["data-management-and-governance", "third-party-and-vendor-risk", "it-general-controls"],
  },
  "it-audit-and-advisory": {
    traps: [
      "Test the completeness and accuracy of system-generated reports before using them as audit evidence.",
      "Auditing around the computer checks inputs against outputs; auditing through the computer tests the processing itself.",
      "Designing or implementing a client's system can impair independence for an attest client.",
      "Frameworks such as COBIT and the NIST Cybersecurity Framework organize controls; they aren't evidence that the controls work.",
    ],
    related: ["it-general-controls", "soc-engagements", "systems-development-life-cycle"],
    citations: [{ label: "ISACA COBIT 2019; NIST Cybersecurity Framework", href: NIST_CSF }],
  },
  "it-general-controls": {
    traps: [
      "The four ITGC domains: access to programs and data, program changes, program development, and computer operations.",
      "Developers shouldn't be able to move their own changes into production.",
      "A weakness in ITGCs undermines every automated control that depends on them.",
      "User access reviews must be done by someone who knows the job roles, and the removals they find must actually happen.",
    ],
    related: ["it-audit-and-advisory", "security-fundamentals", "systems-development-life-cycle"],
  },
  "privacy-frameworks": {
    traps: [
      "Privacy is about the proper use of personal information; security is about protecting it. You can be secure and still breach privacy.",
      "Data minimization means collecting only what the stated purpose needs.",
      "Anonymized data can't be linked back to a person; pseudonymized data still can, with the key, so it remains personal data.",
      "The GDPR applies to organizations outside the EU that offer goods or services to, or monitor, people in the EU.",
    ],
    related: ["data-management-and-governance", "incident-response", "security-fundamentals"],
    citations: [{ label: "AICPA Privacy Management Framework; EU General Data Protection Regulation (GDPR)" }],
  },
  "security-fundamentals": {
    traps: [
      "Preventive controls stop an event, detective controls find it, corrective controls fix it afterwards.",
      "Multi-factor authentication needs factors of different kinds (something you know, have or are); two passwords are still one factor.",
      "Symmetric encryption uses one shared key; asymmetric uses a public and a private key. Digital signatures use the sender's private key.",
      "Least privilege gives users only the access their job needs, and access should be removed promptly when roles change.",
    ],
    related: ["it-general-controls", "incident-response", "privacy-frameworks"],
    citations: [{ label: "NIST Cybersecurity Framework 2.0", href: NIST_CSF }],
  },
  "soc-engagements": {
    traps: [
      "SOC 1 serves user auditors (financial reporting); SOC 2 serves a wider audience under the Trust Services Criteria; SOC 3 is a general-use summary.",
      "Security is the one Trust Services Criteria category every SOC 2 report includes.",
      "Under the carve-out method, a subservice organization's controls are excluded; under the inclusive method, they are covered.",
      "Complementary user entity controls are the customer's job: the report assumes they are in place.",
    ],
    related: ["third-party-and-vendor-risk", "it-audit-and-advisory"],
    citations: [{ label: "AICPA Trust Services Criteria; AT-C 320 (SOC 1) and AT-C 205 (SOC 2)" }],
  },
  "systems-development-life-cycle": {
    traps: [
      "Users should be involved in requirements and must sign off on acceptance testing.",
      "Parallel conversion runs old and new systems together: safest but costliest. Direct cutover is cheapest and riskiest.",
      "Emergency changes still need documentation and approval, after the fact.",
      "Agile delivers in short iterations; controls must be built into each sprint, not added at the end.",
    ],
    related: ["it-general-controls", "business-process-automation", "it-audit-and-advisory"],
  },
  "third-party-and-vendor-risk": {
    traps: [
      "You can outsource a process but not the responsibility for it.",
      "Check that a vendor's SOC report covers the right system, the right period and the controls you rely on, and read the exceptions.",
      "A bridge (gap) letter covers the time between the end of the SOC report period and your year-end; it's a representation, not assurance.",
      "Fourth parties (your vendors' vendors) carry risk too: look for subservice organizations in the SOC report.",
    ],
    related: ["soc-engagements", "incident-response", "information-systems-fundamentals"],
  },
};

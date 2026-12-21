---
title: "NIST CSF, COBIT & ISO 27001 Frameworks for CPA ISC"
meta_description: "Master NIST CSF 2.0 (6 functions), COBIT 2019 governance vs management, and ISO 27001 ISMS for CPA ISC with comparison tables and exam-day distinctions."
url: /blog/nist-csf-cobit-iso-27001-frameworks-cpa-isc
slug: nist-csf-cobit-iso-27001-frameworks-cpa-isc
target_query: "nist csf cobit iso 27001 cpa isc"
last_reviewed: 2026-12-21
canonical: https://www.simplycpa.in/blog/nist-csf-cobit-iso-27001-frameworks-cpa-isc
redirects_from: []
draft_type: new
status: draft (not published)
---
# NIST CSF, COBIT & ISO 27001 Frameworks for CPA ISC

**Short answer:** On **CPA ISC**, IT governance and cybersecurity frameworks show up across both MCQs and Task-Based Simulations. Memorize the exact role of each flagship framework:
- **NIST Cybersecurity Framework (CSF 2.0):** Six high-level cybersecurity functions — **Govern (new in 2.0!), Identify, Protect, Detect, Respond, Recover**.
- **COBIT (ISACA):** Enterprise **IT Governance vs IT Management** — separating board-level direction (**Evaluate, Direct, Monitor — EDM**) from management execution (**Align/Plan/Organize, Build/Acquire/Implement, Deliver/Service/Support, Monitor/Evaluate/Assess**).
- **ISO/IEC 27001:** Certifiable international standard for establishing, implementing, maintaining, and continually improving an **Information Security Management System (ISMS)** via Plan-Do-Check-Act (PDCA).

**On this page**

1. Master framework comparison table for CPA ISC
2. NIST CSF 2.0: the six core functions (including Govern!)
3. COBIT 2019: Governance (EDM) vs Management domains
4. ISO/IEC 27001 & 27002 (ISMS & certification)
5. How AICPA Trust Services Criteria (SOC 2) & CIS Controls fit in
6. Four classic CPA ISC exam traps

## 1. Master Framework Comparison Table

| Framework | Issuing Body | Primary Focus | Certifiable? |
|---|---|---|---|
| **NIST CSF 2.0** | NIST (US Dept. of Commerce) | Risk-based **cybersecurity program** across 6 core functions | No (voluntary framework) |
| **COBIT 2019** | ISACA | Enterprise **IT governance and management** aligning IT with business goals | No (framework) |
| **ISO/IEC 27001** | ISO / IEC | Establishing and auditing an **Information Security Management System (ISMS)** | **YES** (independent 3rd-party certification!) |
| **CIS Critical Security Controls v8.1** | Center for Internet Security | Prioritized, prescriptive **technical cyber defense safeguards** (18 controls, IG1–IG3) | No (benchmark) |
| **AICPA Trust Services Criteria (TSC)** | AICPA | Criteria for **SOC 2 / SOC 3** reports (Security, Availability, Processing Integrity, Confidentiality, Privacy) | Attestation report (CPA opinion) |

## 2. NIST Cybersecurity Framework (CSF 2.0)

Released in February 2024, **NIST CSF 2.0** expanded the original five functions to **six** by adding **Govern (GV)** at the center, elevating cybersecurity to a board-level enterprise risk issue:

| Function | Core Purpose | Concrete CPA ISC Examples |
|---|---|---|
| **1. Govern (GV)** | Establish and monitor cybersecurity risk management strategy, roles, policies, and supply-chain risk | Board oversight, CISO charter, third-party vendor risk policy |
| **2. Identify (ID)** | Understand current assets, data flows, business environment, and cybersecurity risks | Asset inventory, risk assessments, data classification |
| **3. Protect (PR)** | Deploy safeguards to prevent or reduce cybersecurity events | Access controls (MFA/RBAC), encryption, security awareness training, patching |
| **4. Detect (DE)** | Rapidly discover and analyze cybersecurity attacks and anomalies | SIEM log monitoring, Intrusion Detection Systems (IDS), continuous monitoring |
| **5. Respond (RS)** | Take action once a cybersecurity incident is detected | Incident response plan, containment, forensic analysis, breach notification |
| **6. Recover (RC)** | Restore impaired systems and data to normal operations | Restoring clean immutable backups, disaster recovery failover, lessons learned |

*Exam tip:* NIST CSF 2.0 also uses **Four Implementation Tiers** (Tier 1 Partial → Tier 2 Risk Informed → Tier 3 Repeatable → Tier 4 Adaptive) — remember these tiers describe **risk-management rigor**, NOT formal maturity certifications!

## 3. COBIT 2019: Governance vs Management

The single most tested COBIT concept on CPA ISC is the sharp boundary between **Governance** (Board of Directors) and **Management** (C-suite / IT leadership):
- **Governance Objective (1 domain — EDM):** **E**valuate stakeholder needs, **D**irect through prioritization and decision-making, and **M**onitor performance and compliance against agreed objectives.
- **Management Objectives (4 domains — PBRM / APO-BAI-DSS-MEA):**
  1. **APO** (Align, Plan, and Organize): IT strategy, enterprise architecture, budget, risk.
  2. **BAI** (Build, Acquire, and Implement): Software development, system acquisition, change management.
  3. **DSS** (Deliver, Service, and Support): Daily IT operations, help desk, security services, continuity.
  4. **MEA** (Monitor, Evaluate, and Assess): Internal control monitoring, compliance, external assurance.

## 4. ISO/IEC 27001 & ISO 27002

- **ISO/IEC 27001** defines the **requirements** for an **ISMS** — risk assessment, leadership commitment, Statement of Applicability (SoA), internal audits, management review, and continual improvement. Because it specifies auditable requirements, organizations can earn formal **ISO 27001 certification** from accredited registrars.
- **ISO/IEC 27002** is the companion **code of practice** providing detailed implementation guidance for the Annex A security controls (you certify to **27001**, NOT 27002!).

## 5. How CIS Controls & SOC 2 Fit Alongside

On ISC, questions often ask *which* framework fits a client's exact need:
- Need a **CPA attestation report** on security/availability controls for B2B SaaS customers? → **SOC 2** using AICPA Trust Services Criteria (see [SOC 1 vs SOC 2 Reports](/blog/soc-1-vs-soc-2-reports)).
- Need a **prioritized technical checklist** of concrete cyber hygiene actions for a small IT team? → **CIS Controls v8.1** Implementation Group 1 (see [CIS Critical Security Controls v8.1](/blog/cis-critical-security-controls-v8-1-cpa-isc)).
- Need **enterprise-wide IT governance** aligning IT investments with board strategy? → **COBIT**.
- Need an **internationally certifiable ISMS**? → **ISO/IEC 27001**.

## 6. Classic CPA ISC Exam Traps

1. **Governance vs Management in COBIT:** The Board **Evaluates, Directs, and Monitors (EDM)** — it does **not** manage daily operations (DSS) or write software change tickets (BAI)!
2. **NIST CSF 2.0 added Govern:** Old 2023 study notes list only 5 NIST CSF functions — always remember **Govern** is the sixth function in NIST CSF 2.0.
3. **ISO 27001 vs ISO 27002:** You get **certified** against **ISO 27001** (the ISMS standard), whereas ISO 27002 is purely a guidance catalog.

Pair this with [Cybersecurity Risks & Controls (CPA ISC)](/blog/cybersecurity-risks-controls-cpa-isc) and [Incident Response Phases (CPA ISC)](/blog/incident-response-phases-cpa-isc).

## Frequently asked questions

### What are the six core functions of the NIST Cybersecurity Framework (CSF 2.0)?

NIST CSF 2.0 consists of six core functions: Govern (added in version 2.0), Identify, Protect, Detect, Respond, and Recover.

### How does COBIT separate IT governance from IT management?

COBIT assigns Governance to the Board of Directors under the EDM domain (Evaluate, Direct, and Monitor), while Management executes strategy and operations across four domains: APO (Align, Plan, Organize), BAI (Build, Acquire, Implement), DSS (Deliver, Service, Support), and MEA (Monitor, Evaluate, Assess).

### Which cybersecurity framework offers formal third-party certification — NIST CSF, COBIT, or ISO 27001?

ISO/IEC 27001 is the international standard that provides formal third-party certification for an organization's Information Security Management System (ISMS). NIST CSF and COBIT are voluntary frameworks without formal certification.

### What is the difference between ISO 27001 and ISO 27002?

ISO 27001 sets the auditable requirements for building and certifying an Information Security Management System (ISMS), whereas ISO 27002 provides detailed best-practice guidance on implementing individual security controls.

## Sources

- [NIST — The NIST Cybersecurity Framework (CSF) 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf)
- [ISACA — COBIT 2019 Framework Overview](https://www.isaca.org/resources/cobit)
- [ISO — ISO/IEC 27001 Information Security Management](https://www.iso.org/standard/27001)
- [AICPA — Uniform CPA Examination Blueprints (ISC)](https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam)

## FAQPage JSON-LD

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What are the six core functions of the NIST Cybersecurity Framework (CSF 2.0)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NIST CSF 2.0 consists of six core functions: Govern (added in version 2.0), Identify, Protect, Detect, Respond, and Recover."
      }
    },
    {
      "@type": "Question",
      "name": "How does COBIT separate IT governance from IT management?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "COBIT assigns Governance to the Board of Directors under the EDM domain (Evaluate, Direct, and Monitor), while Management executes strategy and operations across four domains: APO (Align, Plan, Organize), BAI (Build, Acquire, Implement), DSS (Deliver, Service, Support), and MEA (Monitor, Evaluate, Assess)."
      }
    },
    {
      "@type": "Question",
      "name": "Which cybersecurity framework offers formal third-party certification — NIST CSF, COBIT, or ISO 27001?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ISO/IEC 27001 is the international standard that provides formal third-party certification for an organization's Information Security Management System (ISMS). NIST CSF and COBIT are voluntary frameworks without formal certification."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between ISO 27001 and ISO 27002?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ISO 27001 sets the auditable requirements for building and certifying an Information Security Management System (ISMS), whereas ISO 27002 provides detailed best-practice guidance on implementing individual security controls."
      }
    }
  ]
}
</script>
```

# Notes gap review, December 2026

A pass over the owner's archive of review-course material (`D:\CPA Notes - cpanotesandlectures`:
Ninja, Universal, Becker, Gleim and Miles notes from 2021–2024) to find what the site is missing.
Nothing was copied: the notes were used only to spot topics, and every addition was written fresh
and checked against official sources. The ACCA books were skipped (a different, non-US syllabus),
as were the practice-exam sets.

## Method

1. Extracted the text of 384 unique study PDFs (about 2.2 GB) with `pdftotext`.
2. Pulled headings and key terms from the notes and searched for each one in all site content
   (topic pages, articles, questions, glossary, simulations).
3. Checked each candidate gap against the **AICPA Blueprints effective January 1, 2026**
   (`CPA_Exam_Blueprints_2026.pdf`, linked from the AICPA's "Learn what is tested" page), so
   that only tested content was added.
4. Fact-checked anything that changes over time against the official source (US Code on Cornell
   LII, GAO, eCFR, CIS, NIST, COSO).

## What was added

| Gap (blueprint reference) | Added |
|---|---|
| BAR Area I.A.3 managerial and cost accounting: no topic page | New topic `bar/managerial-and-cost-accounting` (study page, revision sheet, topic blocks, 10 questions, 3 glossary terms) and the article on process costing |
| BAR Area I.B.4 risk management (COSO ERM, ESG) and I.B.5 economic and market influences (supply and demand, elasticity, inflation, SWOT): almost no coverage | New topic `bar/economic-concepts-and-risk-management` (study page, revision sheet, topic blocks, 12 questions, 5 glossary terms) and two articles |
| FAR special purpose frameworks: covered only on the AUD side | New section and revision bullets on the FAR conceptual framework page, 2 questions, an article |
| AUD independence rules of the Department of Labor and GAO, and members in business: one line each | New sections on the AUD ethics page, 2 questions, an article |
| AUD basic economic concepts in understanding the entity | New subsection on the AUD understanding-the-entity page |
| AUD reports on special purpose frameworks, AU-C 805 and 806 | 2 questions and the article |
| ISC CIS Controls v8.1 (named in the blueprint): one line | Expanded entry on the ISC security page, glossary term, question, article |
| TCP international: blueprint limits it to income sourcing and allocation, which had no table | Sourcing table and foreign tax credit example on the TCP page, glossary term, 2 questions, article |

## Facts in the notes that are out of date (do not reuse)

- **COSO ERM:** the Universal notes teach the 2004 framework. The current framework is the 2017
  "Integrating with Strategy and Performance" (five components, 20 principles), plus the 2018
  ESG guidance named in the BAR blueprint.
- **GILTI and FDII:** Public Law 119-21 renamed them "net CFC tested income" and "foreign-derived
  deduction eligible income" for tax years beginning after 2025 (section 250 deductions 40% and
  33.34%; QBAI removed; BEAT 10.5%; 90% deemed-paid credit). The site already used the new name;
  the article gives the detail.
- **Yellow Book:** the 2024 revision is effective for financial audits of periods beginning on or
  after December 15, 2025.
- **CIS Controls:** version 8.1 (adds the Govern function), not version 8.
- **Exam structure:** the notes still include BEC; it was replaced by the BAR, ISC and TCP
  Disciplines in 2024.
- Indexed dollar amounts in the tax notes (2023–2024 figures) were not used. The site's figures
  follow Rev. Proc. 2025-32 and the OBBBA, and the TCP blueprint says indexed amounts aren't tested.

## Checked and not added

- **Partnership accounting** (formation, bonus and goodwill methods, liquidation): in the Ninja
  FAR notes, but not in the 2026 FAR blueprint. Partnerships appear only in REG and TCP tax.
- **Personal financial statements** in FAR: not found in the blueprint as a FAR topic.
- **UCC Article 2, product liability, suretyship:** the site already covers sales and warranties
  on the REG contracts page and debtors, creditors and guarantors on the bankruptcy page; the
  blueprint names "guarantors", which is covered.

## Broken links fixed along the way

The per-section blueprint links (`/resources/download/<section>-cpa-exam-blueprint`) and the
SSARS and attestation-standards "currently effective" links on aicpa-cima.com now return 404.
They were replaced with the "Learn what is tested on the CPA Exam" page and the committee
landing pages for the Accounting and Review Services Committee and the Auditing Standards Board.

## Ideas for a later batch

- A BAR simulation on process costing or a sales price, mix and quantity variance.
- An AUD simulation on an employee benefit plan audit (Department of Labor independence and
  limited-scope audits).
- Compare the January 2027 blueprints (already published) with this list once they take effect.

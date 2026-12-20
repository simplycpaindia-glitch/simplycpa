import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";
import { USD_INR, formatInr, toInr } from "@/lib/india";

/**
 * December 2026 package: six 2027 guides for Indian candidates. Facts were re-read on
 * 20 December 2026 from AICPA, NASBA and Prometric pages listed at the end of each post.
 * Rupee figures use the shared FBIL rate in src/lib/india.ts. No India salary survey is
 * quoted, because none is published by a government or regulator.
 */

const REVIEWED = `<p class="text-sm"><em>Last reviewed: 20 December 2026. Confirm any fee, date or board rule on the official page before you pay or apply.</em></p>`;

const inr = (usd: number) => formatInr(Math.round(toInr(usd)));
const FX = `₹${USD_INR.rate} per US dollar (${USD_INR.source}, ${USD_INR.asOf})`;

const AICPA_SCORES: [string, string] = [
  "AICPA & CIMA — Find out when you'll get your CPA Exam score",
  "https://www.aicpa-cima.com/resources/article/find-out-when-youll-get-your-cpa-exam-score",
];
const AICPA_BLUEPRINTS: [string, string] = [
  "AICPA & CIMA — Learn what is tested on the CPA Exam (2027 Blueprints)",
  "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam",
];
const AICPA_BLUEPRINT_SUMMARY: [string, string] = [
  "AICPA — Summary of revisions to the CPA Exam Blueprints, effective 1 January 2027",
  "https://assets.ctfassets.net/rb9cdnjh59cm/5CsrSRU2mFGsmWEo9FqwLy/83e5ec97beab5daff376dba518589e75/Summary_of_Changes_to_the_Exam_Blueprints_effective_01012027.pdf",
];
const AICPA_UI: [string, string] = [
  "AICPA & CIMA — CPA Exam user-interface changes coming in 2027",
  "https://www.aicpa-cima.com/professional-insights/article/cpa-exam-user-interface-changes-coming-in-2027",
];
const NASBA_INTL: [string, string] = ["NASBA — CPA Exam international administration", "https://nasba.org/internationalexam/"];
const NASBA_INDIA: [string, string] = ["NASBA — CPA Exam available in India", "https://nasba.org/cpaexam-india/"];
const NASBA_FAQ: [string, string] = ["NASBA — CPA Exam FAQ", "https://nasba.org/exams/cpaexam/examfaq/"];
const NASBA_PATHWAYS: [string, string] = ["NASBA — New licensure pathways", "https://nasba.org/pathways/"];
const NASBA_UAA: [string, string] = [
  "NASBA — New CPA licensure pathways and CPA mobility",
  "https://nasba.org/blog/2025/12/23/new-cpa-licensure-pathways-and-cpa-mobility/",
];
const NASBA_LICENSE: [string, string] = ["NASBA — How to get licensed", "https://nasba.org/licensure/gettingacpalicense/howtogetlicensed/"];
const NASBA_NY: [string, string] = ["NASBA — New York CPA Exam requirements", "https://nasba.org/exams/cpaexam/new-york/"];
const NASBA_CO: [string, string] = ["NASBA — Colorado CPA Exam requirements", "https://nasba.org/exams/cpaexam/colorado/"];
const PROMETRIC: [string, string] = ["Prometric — CPA Exam scheduling", "https://www.prometric.com/exams/cpa/"];
const BLS: [string, string] = [
  "US Bureau of Labor Statistics — Accountants and Auditors",
  "https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm",
];
const NIES: [string, string] = [
  "NASBA International Evaluation Services (NIES)",
  "https://nasba.org/products/nasbainternationalevaluationservices/",
];

const ROADMAP = "/blog/how-to-do-us-cpa-in-2027-indian-candidates";

export const indiaPosts2027: BlogSeed[] = [
  {
    slug: "how-to-do-us-cpa-in-2027-indian-candidates",
    title: "How to Do US CPA in 2027: Roadmap for Indian Candidates",
    category: "Indian Students",
    excerpt:
      "A 2027 roadmap for Indian candidates: eligibility, evaluation, state board, NTS, Prometric India booking, four exam sections, ethics, experience and licensure.",
    crux: [
      "Start with eligibility: A US state board decides whether your evaluated education is enough to sit. CA/ICAI coursework does not add US CPA education credits on NASBA's pages for most boards.",
      "Then apply and book: Evaluation, board application, Notice to Schedule (NTS), NASBA's India fee, then a Prometric seat in India.",
      "Exam shape in 2027: Three Core sections (FAR, AUD, REG) plus one Discipline (BAR, ISC or TCP). The 2027 Blueprints apply from 1 January.",
      "Calendar risk: No testing from 1 to 11 July 2027. From 12 July, scores move to one release per testing window for 12 months.",
      "License is separate: Passing four sections is not a license. Most boards also need ethics (where required), verified experience and a licensure education rule.",
    ],
    content: `
${REVIEWED}
<p>If you are starting the US CPA from India in 2027, the sequence is the same as in 2026, with a tighter calendar. The American Institute of Certified Public Accountants (AICPA) applies revised Blueprints from 1 January 2027, pauses testing from 1 to 11 July 2027, and then releases scores once per testing window for 12 months. This roadmap walks through eligibility, evaluation, state-board choice, the Notice to Schedule (NTS), Prometric booking in India, the four-section exam, ethics, experience verification and licensure.</p>
<p>It sits beside our evergreen guides: <a href="/blog/us-cpa-in-india-complete-guide-for-beginners">the beginner guide</a>, <a href="/blog/how-to-become-us-cpa-from-india-step-by-step">the step-by-step process</a> and <a href="/roadmap">the short roadmap</a>. Use those for the standing process. Use this page for the 2027 dates and decisions.</p>

<h2>What “doing the US CPA” means</h2>
<p>The CPA is a license issued by a US state or territory board of accountancy. The Uniform CPA Examination has four 4-hour sections: Financial Accounting and Reporting (FAR), Auditing and Attestation (AUD), Regulation (REG), and one Discipline you choose — Business Analysis and Reporting (BAR), Information Systems and Controls (ISC), or Tax Compliance and Planning (TCP). A score of 75 on a 0–99 scale passes. Passing the exam is not the license. See <a href="/blog/passing-cpa-exam-vs-getting-cpa-licence">passing versus licensure</a>.</p>

<h2>Step 1: Check eligibility before you pick a board</h2>
<p>You do not need to live in the United States, and you do not need to live in the state whose board you apply through. Each board sets its own education rules. Most ask for at least 120 US semester hours to sit. For the license, the traditional route is 150 hours plus about one year of experience. NASBA’s Uniform Accountancy Act (UAA) model now also describes a bachelor’s degree (usually 120 hours) plus two years of experience. Boards adopt that model by their own laws, on their own dates.</p>
<p>A three-year Indian B.Com is often evaluated below 120 hours. An M.Com, MBA or other university credits often close that gap. Only a credential evaluation from an agency your board accepts settles the number. See <a href="/blog/us-cpa-eligibility-licensure-pathways-2027">eligibility and licensure pathways in 2027</a> and <a href="/us-cpa-eligibility-for-indian-students">eligibility for Indian students</a>.</p>
<div class="callout callout-important">
<p><strong>CA/ICAI coursework:</strong> NASBA’s pages for most state boards say education must come from academic coursework at an accredited institution, and that coursework completed as part of a Chartered Accountant or similar program is professional training and is not accepted toward the education requirements. Do not plan on CA papers adding US CPA education credits. See <a href="/ca-vs-cpa">CA vs CPA</a> and <a href="/blog/us-cpa-eligibility-for-indian-ca-students">eligibility for CA students</a>.</p>
</div>

<h2>Step 2: Get a credential evaluation</h2>
<p>Your board names the evaluators it accepts. Many boards Indian candidates use accept only NASBA International Evaluation Services (NIES). Others name specific agencies, and some accept any member of the National Association of Credential Evaluation Services (NACES). Order the report your board asks for, not a generic one. Documents usually have to come directly from your universities. See <a href="/blog/us-cpa-credential-evaluation-documents-process-timeline">evaluation documents, process and timeline</a> and <a href="/blog/nies-vs-other-credential-evaluation-agencies-cpa">NIES versus other agencies</a>.</p>

<h2>Step 3: Choose a state board that can test in India</h2>
<p>Pick a board whose education rules your evaluation can meet, which participates in international testing, and whose license pathway you can actually finish. NASBA lists Alabama, Idaho, North Carolina and the U.S. Virgin Islands as not participating in international administration. Compare boards on <a href="/state-boards">state boards</a> and <a href="/blog/which-us-state-is-best-for-indian-cpa-candidates">which state is best for Indian candidates</a>. Track 120-hour pathway dates on <a href="/cpa-licensure-pathways">120 vs 150 by state</a>.</p>
<p>Entering 2027, NASBA’s pathways list (current as of 1 October 2026 when we re-read it on 20 December 2026) shows California, Colorado, Illinois and Indiana with new-pathway laws taking effect on 1 January 2027. Arizona’s date is 31 December 2026, and New York’s is 21 November 2026. An effective date is when the law starts. Boards may still be finishing rules and forms, so read the board’s own page before you apply.</p>

<h2>Step 4: Apply and receive your NTS</h2>
<p>For boards that use NASBA’s CPA Examination Services, you apply through the NASBA CPA Portal: first an eligibility evaluation, then one exam section at a time. After approval you receive an NTS for that section. NTS validity varies by board. New York’s NASBA page, for example, says NTS validity moves from 6 months to 9 months for authorizations processed on or after 21 November 2026. Apply only for a section you can sit before the NTS expires. See <a href="/blog/cpa-notice-to-schedule-nts-explained">NTS explained</a> and <a href="/blog/how-to-apply-for-us-cpa-exam-through-nasba">how to apply through NASBA</a>.</p>
<p>Fees vary by board. On NASBA’s Colorado and New York pages, re-read on 20 December 2026, the exam section fee is $268.59 (about ${inr(268.59)}) and the education evaluation application fee is $96 (about ${inr(96)}). Confirm the figures on your own board’s page. Full rupee workings are on <a href="/us-cpa-fees-in-inr">US CPA fees in INR</a>. Rupee amounts on this page use ${FX}.</p>

<h2>Step 5: Pay the India fee and book Prometric</h2>
<p>Every NTS starts as a domestic NTS. To test in India you register for international administration and pay NASBA’s India fee of <strong>$460 per section</strong> (about ${inr(460)}), which NASBA lists in addition to the exam fee and describes as non-refundable. After that registration, NASBA says to wait at least 24 hours before scheduling with Prometric. Prometric requires a passport to test at an international location. NASBA’s FAQ says you must schedule at least five days ahead and recommends 45 days.</p>
<p>NASBA lists Prometric centers in Ahmedabad, Bangalore, Calcutta, Chennai, Hyderabad, Mumbai, New Delhi and Trivandrum. Check current seats on <a href="/cpa-exam-centres-india">CPA exam centers in India</a> and <a href="/blog/how-to-schedule-us-cpa-exam-prometric">how to schedule with Prometric</a>.</p>

<h2>Step 6: Pass four sections on the 2027 calendar</h2>
<p>Through June 2027, Core sections can be scheduled throughout the year, and Discipline sections are tested in January and April. There is no testing from 1 to 11 July 2027. Testing resumes on 12 July 2027 on a new delivery platform. After that, Core and Discipline sittings follow the AICPA’s published windows, with one score release per window. Full dates are in <a href="/blog/us-cpa-exam-dates-score-release-2027">US CPA exam dates and score release 2027</a>.</p>
<p>Most boards give a rolling 30-month window to pass the remaining sections, often measured from the score release of the first passed section. Washington’s NASBA page lists 36 months. Read your board’s credit-window rule, especially if a sitting falls after July 2027 when scores take longer. See <a href="/blog/cpa-exam-30-month-rule-explained">the 30-month rule</a>.</p>
<p>Study from material aligned with the 2027 Blueprints if you sit from January. The AICPA says the revisions are not meant to change the nature or scope of any section significantly. Details: <a href="/blog/us-cpa-exam-changes-2027-whats-new">US CPA exam changes in 2027</a>.</p>

<h2>Step 7: Ethics, experience and the license</h2>
<p>Many boards require an ethics exam, often the AICPA Professional Ethics exam, before they issue a license. See <a href="/blog/cpa-ethics-exam-for-licensure">the ethics exam for licensure</a>.</p>
<p>Experience is usually verified by a licensed CPA. Under a 150-hour route that is often one year; under a 120-hour route it is often two years. Indian candidates need a verifier who meets the board’s rules. See <a href="/blog/cpa-experience-verification-india">experience verification from India</a>.</p>
<p>Exam eligibility and license eligibility are not the same. New York’s NASBA page, for example, says NIES evaluates international education for the exam only, and that the board reviews education for licensure. Plan the license while you study, not after the fourth score.</p>

<h2>A 2027 checklist</h2>
<ol>
<li>Collect transcripts and degree certificates from every university.</li>
<li>Order the evaluation your target board accepts.</li>
<li>Choose a board that participates in international testing and whose rules you meet.</li>
<li>Apply, pay, and wait for the NTS.</li>
<li>Pay the $460 India fee, wait 24 hours, then book Prometric.</li>
<li>Sit Core sections around the 2027 score calendar; sit the Discipline in a published window.</li>
<li>Avoid 1–11 July 2027, and plan for slower scores after 12 July.</li>
<li>Finish ethics (if required), verified experience and the license application.</li>
</ol>

<p>Working while you study? Use <a href="/blog/us-cpa-2027-study-plan-working-professionals-india">the 2027 study plan for working professionals</a>. For roles after you qualify, see <a href="/blog/us-cpa-career-scope-salary-india-2027">career scope and salary in India in 2027</a>.</p>

<h2>Frequently asked questions</h2>
<h3>Can I start the US CPA from India in 2027 without visiting the US?</h3>
<p>Yes. You establish eligibility through a participating US board, receive an NTS, pay NASBA’s India international fee, and sit at a Prometric center in India. Scores for international candidates follow the same AICPA timeline as domestic scores.</p>
<h3>Does CA coursework count toward US CPA education credits?</h3>
<p>NASBA’s pages for most state boards say Chartered Accountant coursework is professional training and is not accepted toward the education requirements. Meet the hour and course rules with university degrees, then confirm with the evaluation your board accepts.</p>
<h3>When should I avoid booking an exam in 2027?</h3>
<p>Do not plan a sitting from 1 to 11 July 2027. The AICPA has published a testing blackout for those dates while the exam moves to a new delivery platform. Testing is scheduled to resume on 12 July 2027.</p>
<h3>How much is the India testing fee in 2027?</h3>
<p>NASBA’s international administration page, re-read on 20 December 2026, lists $460 per section for India, in addition to the exam fee, and says the fee is non-refundable. Confirm the figure on that page before you pay. At ${FX}, $460 is about ${inr(460)}.</p>
<h3>Is passing all four sections the same as becoming a CPA?</h3>
<p>No. A board issues the license after you meet its education, exam, experience and, where required, ethics rules. Passing the exam is one of those requirements.</p>
<h3>Where do I see 2027 score dates?</h3>
<p>Use the AICPA score-release page and our <a href="/cpa-score-release-dates">score release date finder</a>. The AICPA describes the published dates as targets that can change.</p>

${sources([AICPA_SCORES, AICPA_BLUEPRINTS, AICPA_UI, NASBA_INTL, NASBA_INDIA, NASBA_FAQ, NASBA_PATHWAYS, NASBA_UAA, NASBA_NY, NASBA_CO, PROMETRIC, NIES, NASBA_LICENSE])}
`,
  },
  {
    slug: "us-cpa-exam-changes-2027-whats-new",
    title: "US CPA Exam Changes in 2027: What's New and How to Prepare",
    category: "Exam Updates",
    excerpt:
      "Verified 2027 CPA Exam Blueprint updates, testing windows, score releases and licensure pathways, plus prep changes for Indian candidates sitting from January.",
    crux: [
      "Blueprints: From 1 January 2027, revised Blueprints apply to AUD, FAR, REG, BAR and ISC. TCP is unchanged. The AICPA says scope does not change significantly.",
      "AUD and technology: Evidence tasks now mention information generated using technology, including artificial intelligence, and add authenticity and management-bias checks.",
      "Platform: No testing 1–11 July 2027. Testing resumes 12 July on a new interface. Scores then come out once per window for 12 months.",
      "Licensure: More boards’ 120-hour pathways are in effect or take effect around 1 January 2027. The exam itself is the same on either pathway.",
      "Prep: If you sit from January, study to the 2027 Blueprints. If you sit after June, plan around the blackout and the slower score calendar.",
    ],
    content: `
${REVIEWED}
<p>2027 does not replace the CPA Evolution exam. It does change what you study from January, when you can sit in July, and how long you wait for a score after that. This page covers the verified 2027 AICPA Blueprint updates, testing and scoring rules, and the licensure-pathway landscape, then the prep adjustments that matter for Indian candidates. For the standing 2027 overview, also see <a href="/blog/cpa-exam-changes-2027">CPA exam changes in 2027</a>.</p>

<h2>1. Revised Blueprints from 1 January 2027</h2>
<p>The AICPA Board of Examiners approved revisions on 16 September 2026, effective for exams from 1 January 2027. The AICPA’s Blueprint page offers the 2027 Blueprints and a Summary of Changes. For every section that changes, the summary says the revision is not intended to significantly change the nature or scope of the content eligible for testing. The summary lists no changes to area weightings.</p>
<table>
<thead><tr><th>Section</th><th>What the AICPA summary records</th></tr></thead>
<tbody>
<tr><td>AUD</td><td>Area III tasks on reliability of data, sources of evidence, sampling, and investments in securities are clarified. Reliability now includes authenticity and susceptibility to management bias. Examples include validating search or query criteria, and information generated using technology, including artificial intelligence.</td></tr>
<tr><td>FAR</td><td>The section introduction adds a reference to National Council on Governmental Accounting (NCGA) Statements and Interpretations, to align with BAR. No task changes.</td></tr>
<tr><td>REG</td><td>The individual capital-gain task now gives examples of investments (stocks, bonds, digital assets) and clarifies how digital assets fall within the task.</td></tr>
<tr><td>BAR</td><td>The government other post-employment benefit (OPEB) task now covers plans administered through a trust and plans that are not.</td></tr>
<tr><td>ISC</td><td>Blockchain is narrowed. The task on using the COSO framework to evaluate blockchain risks is removed. Blockchain remains as an example of a system that ERP and accounting information systems interact with.</td></tr>
<tr><td>TCP</td><td>No revisions.</td></tr>
</tbody>
</table>
<p>The Blueprint that applies is the one in force on your exam date. If you sit on or after 1 January 2027, use 2027-aligned material. Read the Blueprints with <a href="/blog/how-to-use-aicpa-cpa-exam-blueprints">how to use the AICPA Blueprints</a> and the section notes on <a href="/pulse/2027-cpa-exam-blueprints-published">the 2027 Blueprint changes</a>.</p>

<h2>2. New pronouncements and tax law already on the 2027 clock</h2>
<p>Blueprint revisions are not the only content rule. The AICPA’s policy on new pronouncements says changes in accounting and auditing standards become eligible in the later of the first calendar quarter after the earliest mandatory effective date, or the first calendar quarter beginning six months after issuance. Federal tax law changes become eligible in the calendar quarter beginning six months after the later of the effective date or the enactment date.</p>
<p>The AICPA page also offers notes on testing QC 1000 and on testing H.R. 1. If you sit AUD or REG in 2027, check those notes and your review material rather than assuming 2026 wording still matches. See <a href="/blog/pcaob-qc-1000-quality-control-explained">QC 1000 explained</a> and <a href="/blog/one-big-beautiful-bill-tax-changes-explained">the 2025 federal tax law changes</a>.</p>

<h2>3. Testing windows and the July 2027 platform change</h2>
<p>Until June 2027, the AICPA still describes Core sections as available throughout the year, with rolling score releases. Discipline sections are administered in the first month of each quarter. The AICPA’s 2027 Discipline table lists January 1–31 and April 1–30 for the first half of the year.</p>
<p>On 19 August 2026 the AICPA announced that the exam will move to a new technology delivery platform beginning in July 2027, with user-interface changes. Current target dates:</p>
<ul>
<li><strong>1–11 July 2027:</strong> testing blackout. No appointments.</li>
<li><strong>12 July 2027:</strong> testing resumes on the new platform.</li>
</ul>
<p>The AICPA says interface changes can affect how questions perform, so items must be recalibrated on the new platform before scores are reported. For 12 months after launch, the score schedule is adjusted. From July 2027 the AICPA publishes fixed testing windows rather than the earlier rolling Core calendar. Dates: <a href="/blog/us-cpa-exam-dates-score-release-2027">2027 exam dates and score releases</a>.</p>

<h2>4. Score release slows after July 2027</h2>
<p>In the first half of 2027, Core scores still follow the date the AICPA receives your exam file. Example: a file received by 23 January 2027 has a target release of 9 February 2027. From 12 July 2027, Core exams taken through 30 September 2027 have a target release of 19 October 2027. A Core candidate who sits in late June can still be on the 13 July 2027 release if the AICPA receives the file by 30 June. The same section sat on 12 July waits until about 19 October.</p>
<p>That wait matters for retakes and for the 30-month credit window. Check how your board measures the window before you split sections across June and July.</p>

<h2>5. Licensure pathways entering 2027</h2>
<p>The exam is the same whichever license pathway you use. What changes is the education-and-experience mix for the license. NASBA’s UAA summary describes three model routes: a graduate degree plus one year of experience; 150 hours plus one year; and a bachelor’s (120 hours) plus two years. NASBA’s pathways list, current as of 1 October 2026, is the official tracker of laws already signed. California, Colorado, Illinois and Indiana are listed with a 1 January 2027 effective date. See <a href="/cpa-licensure-pathways">pathways by state</a> and <a href="/blog/us-cpa-eligibility-licensure-pathways-2027">eligibility pathways for Indian graduates</a>.</p>
<p>Exam eligibility is still a separate board rule. A 120-hour license pathway does not, by itself, make a three-year B.Com enough to sit.</p>

<h2>How Indian candidates should prepare</h2>
<ol>
<li><strong>Sitting from January 2027:</strong> switch to 2027 Blueprints. For AUD, practice evidence questions where the schedule or analysis was generated by software or an AI tool. The test is still relevance and reliability.</li>
<li><strong>REG:</strong> the revised capital-gain task now names investments such as stocks, bonds and digital assets, and still mentions virtual currencies. Practice classifying those gains as long-term or short-term.</li>
<li><strong>ISC:</strong> spend less time on blockchain control design. Know what a blockchain is and how it connects to accounting systems.</li>
<li><strong>BAR:</strong> know the difference between an OPEB liability for a plan with a trust and a plan without one.</li>
<li><strong>FAR and TCP:</strong> FAR’s change is a governmental reference; TCP has no Blueprint revision. Keep studying the existing task list.</li>
<li><strong>Calendar:</strong> if you can be ready, a Core sitting by late June 2027 stays on the faster score schedule. Do not book 1–11 July. After 12 July, expect one score per window.</li>
<li><strong>India logistics:</strong> NTS, $460 India fee, 24-hour wait, then Prometric. Passport required. See <a href="/cpa-exam-centres-india">centers in India</a>.</li>
<li><strong>Education:</strong> do not count CA/ICAI coursework toward US CPA credits. NASBA’s New York page, re-read on 20 December 2026, states that CA coursework is professional training and is not accepted.</li>
</ol>

<p>Build the year around work peaks with <a href="/blog/us-cpa-2027-study-plan-working-professionals-india">the 2027 study plan</a>, and start from <a href="${ROADMAP}">the 2027 roadmap</a> if you have not yet applied.</p>

<h2>Frequently asked questions</h2>
<h3>Do the 2027 Blueprints change the exam format?</h3>
<p>The AICPA summary of revisions does not change the Core-plus-Discipline structure, section length, or the mix of multiple-choice questions and task-based simulations. It revises selected tasks and references. Confirm item counts on the current Blueprint for your section.</p>
<h3>Is TCP changing in 2027?</h3>
<p>The AICPA summary says there are no revisions to the TCP section in the Blueprints effective 1 January 2027. Tax law can still become testable under the AICPA’s pronouncement policy, so check current REG and TCP material.</p>
<h3>Will the July 2027 platform change the syllabus?</h3>
<p>The AICPA’s August 2026 announcement describes a new delivery platform and user interface, a testing blackout, and a slower score schedule. It does not announce a syllabus rewrite. Practice the official sample tests once the new interface materials are published.</p>
<h3>Can I still take FAR, AUD or REG in any month in 2027?</h3>
<p>Through June 2027, the AICPA still describes Core testing as continuous, with rolling scores. From 12 July 2027 the AICPA publishes Core testing windows. There is no testing from 1 to 11 July 2027. Always confirm on the AICPA score-release page before you book.</p>
<h3>Do 120-hour license laws change exam eligibility?</h3>
<p>No. Pathway laws concern licensure. Each board still sets the education needed to sit. Get an evaluation before you assume a new license route lets you skip credits.</p>
<h3>Where should I read the official 2027 updates?</h3>
<p>Start with the AICPA Blueprint page, the 2027 summary of revisions, the AICPA score-release page, the AICPA platform announcement, and NASBA’s pathways list. Those links are in the sources below.</p>

${sources([AICPA_BLUEPRINTS, AICPA_BLUEPRINT_SUMMARY, AICPA_SCORES, AICPA_UI, NASBA_PATHWAYS, NASBA_UAA, NASBA_NY, NASBA_INTL])}
`,
  },
  {
    slug: "us-cpa-exam-dates-score-release-2027",
    title: "US CPA Exam Dates and Score Release Schedule 2027",
    category: "Exam Updates",
    excerpt:
      "Official 2027 CPA Exam testing windows for Core and Discipline sections, AICPA target score release dates, and Prometric India booking tips.",
    crux: [
      "First half of 2027: Core sections (FAR, AUD, REG) stay on continuous testing with rolling scores. Discipline sections test in January and April.",
      "July blackout: The AICPA lists no testing from 1 to 11 July 2027. Testing resumes 12 July on the new platform.",
      "Second half of 2027: Core windows are 12 July–30 September and 1 October–15 December. Discipline windows are 12 July–12 August and 1–31 October.",
      "Scores: AICPA dates are targets. Your Core score depends on when the AICPA receives your file, not only the day you sat.",
      "India: Same calendar as the US. Pay the $460 India fee, wait 24 hours, then book Prometric. Passport required.",
    ],
    content: `
${REVIEWED}
<p>This is the 2027 testing and score calendar for Indian candidates. It uses the AICPA’s official score-release page, re-read on 20 December 2026. Every date below is an AICPA <em>target</em> and can change. For a date finder that covers 2026 through mid-2028, use <a href="/cpa-score-release-dates">CPA score release dates</a>. For the combined 2026–2027 article, see <a href="/blog/cpa-exam-score-release-dates-2026-2027">score release dates 2026–2027</a>.</p>

<h2>How 2027 testing is organized</h2>
<ul>
<li><strong>Core sections (FAR, AUD, REG):</strong> Through June 2027 the AICPA says Core sections can be scheduled throughout the year, with scores released on a rolling basis. From 12 July 2027 the AICPA publishes Core testing windows.</li>
<li><strong>Discipline sections (BAR, ISC, TCP):</strong> In the first half of 2027 they are administered in the first month of the quarter (January and April). After the July blackout, the AICPA lists a Discipline window of 12 July–12 August 2027, then 1–31 October 2027.</li>
<li><strong>Blackout:</strong> 1–11 July 2027. No CPA Exam appointments.</li>
<li><strong>International scores:</strong> NASBA says scores for candidates testing internationally are released on the same timeline as domestic scores.</li>
</ul>

<h2>Core sections: first half of 2027</h2>
<p>Your batch depends on the date the AICPA receives your exam data file from Prometric, not only the day you sat. Testing on the cutoff day itself is risky.</p>
<table>
<thead><tr><th>If the AICPA receives your exam file by</th><th>Target score release</th></tr></thead>
<tbody>
<tr><td>23 January 2027</td><td>9 February 2027</td></tr>
<tr><td>14 February 2027</td><td>23 February 2027</td></tr>
<tr><td>9 March 2027</td><td>17 March 2027</td></tr>
<tr><td>31 March 2027</td><td>9 April 2027</td></tr>
<tr><td>23 April 2027</td><td>11 May 2027</td></tr>
<tr><td>16 May 2027</td><td>25 May 2027</td></tr>
<tr><td>8 June 2027</td><td>16 June 2027</td></tr>
<tr><td>30 June 2027</td><td>13 July 2027</td></tr>
</tbody>
</table>
<p>A Core file received by 31 December 2026 has a target release of 12 January 2027. That date matters if you sit in late December 2026 and start the 2027 credit-window clock in January.</p>

<h2>Discipline sections: first half of 2027</h2>
<table>
<thead><tr><th>Testing dates</th><th>Target score release</th></tr></thead>
<tbody>
<tr><td>1–31 January 2027</td><td>16 March 2027</td></tr>
<tr><td>1–30 April 2027</td><td>9 June 2027</td></tr>
</tbody>
</table>

<h2>July 2027 blackout and the new platform</h2>
<p>The AICPA’s current target dates are a testing blackout from 1 to 11 July 2027, with testing resuming on 12 July 2027. The last Core release on the old rolling schedule is 13 July 2027, for files received by 30 June 2027. See <a href="/pulse/cpa-exam-july-2027-new-platform-blackout">the July 2027 platform note</a>.</p>

<h2>Core sections: July to December 2027</h2>
<table>
<thead><tr><th>Testing dates</th><th>Target score release</th></tr></thead>
<tbody>
<tr><td>12 July 2027 – 30 September 2027</td><td>19 October 2027</td></tr>
<tr><td>1 October 2027 – 15 December 2027</td><td>28 December 2027</td></tr>
</tbody>
</table>
<p>The AICPA has not published Core testing dates for 16–31 December 2027 on the score-release page we re-read. Do not assume those days are open. Check the official page before you plan a late-December sitting.</p>

<h2>Discipline sections: second half of 2027</h2>
<table>
<thead><tr><th>Testing dates</th><th>Target score release</th></tr></thead>
<tbody>
<tr><td>12 July 2027 – 12 August 2027</td><td>28 September 2027</td></tr>
<tr><td>1–31 October 2027</td><td>17 December 2027</td></tr>
</tbody>
</table>
<p>The July Discipline window is shorter and later than a normal 1–31 July window because of the blackout. If your Discipline is BAR, ISC or TCP, do not book 1–11 July, and do not assume 13–31 August is open unless the AICPA later publishes those dates.</p>

<h2>Prometric India booking strategy for 2027</h2>
<ol>
<li>Get the NTS for one section. Do not pay the India fee until you are ready to sit inside the NTS validity period.</li>
<li>Register for international administration and pay NASBA’s India fee of $460 per section (about ${inr(460)} at ${FX}). The fee is non-refundable.</li>
<li>Wait at least 24 hours, as NASBA instructs, then schedule on Prometric.</li>
<li>NASBA recommends scheduling 45 days ahead; the minimum is five days. Popular Indian centers fill near window ends, especially January, April and October Discipline months.</li>
<li>Use Prometric’s seat-availability tool before you commit leave. Passport is required on exam day, and the name must match your NTS.</li>
<li>If you need a June Core score on the faster calendar, sit early enough that the AICPA can receive the file by 30 June 2027.</li>
<li>Do not book 1–11 July 2027. After 12 July, assume you will wait until the window’s single release date, so a retake cannot happen inside the same window.</li>
</ol>
<p>City list and booking notes: <a href="/cpa-exam-centres-india">CPA exam centers in India</a>. Process: <a href="/blog/how-to-schedule-us-cpa-exam-prometric">schedule with Prometric</a>. Fees: <a href="/us-cpa-fees-in-inr">fees in INR</a>.</p>

<h2>How to use the calendar with a 30-month window</h2>
<p>Most boards give 30 months from the score release of the first passed section. A later release after July 2027 starts that clock later, but it also delays the moment you know whether to retake. If your first pass is in the 12 July–30 September window, the target release is 19 October 2027. Plan the remaining sections from that date, not from exam day. See <a href="/blog/cpa-exam-30-month-rule-explained">the 30-month rule</a>.</p>

<p>Map the sittings onto a work calendar with <a href="/blog/us-cpa-2027-study-plan-working-professionals-india">the 2027 study plan</a>. If you have not yet applied, start with <a href="${ROADMAP}">the 2027 roadmap</a>.</p>

<h2>Frequently asked questions</h2>
<h3>Are Core sections still continuous throughout 2027?</h3>
<p>Through June 2027, yes: the AICPA still describes Core testing as available throughout the year, with rolling scores. From 12 July 2027 the AICPA publishes Core testing windows. There is no testing from 1 to 11 July 2027.</p>
<h3>When are Discipline exams offered in 2027?</h3>
<p>The AICPA lists 1–31 January, 1–30 April, 12 July–12 August, and 1–31 October 2027. Confirm on the AICPA score-release page before you book, because target dates can change.</p>
<h3>When will I get a Core score if I sit in August 2027?</h3>
<p>A Core exam taken between 12 July and 30 September 2027 has an AICPA target release of 19 October 2027. Testing on the last day of a window does not guarantee the file is received in time for that release.</p>
<h3>Do Indian candidates get scores on a different day?</h3>
<p>No. NASBA says scores for candidates testing at an international location are released on the same timeline as domestic scores. California, Illinois and Maryland candidates should follow their board’s score instructions.</p>
<h3>How far ahead should I book Prometric in India?</h3>
<p>NASBA’s FAQ says you must schedule at least five days in advance and recommends 45 days. After paying the India fee, wait at least 24 hours before scheduling.</p>
<h3>Where is the official 2027 calendar?</h3>
<p>The AICPA page “Find out when you’ll get your CPA Exam score” is the source for the tables above. Re-read it before you book travel or leave.</p>

${sources([AICPA_SCORES, AICPA_UI, NASBA_INTL, NASBA_FAQ, NASBA_INDIA, PROMETRIC])}
`,
  },
  {
    slug: "us-cpa-2027-study-plan-working-professionals-india",
    title: "US CPA 2027 Study Plan for Working Professionals in India",
    category: "Study Strategy",
    excerpt:
      "A 12-month US CPA study plan for working professionals in India, built around busy seasons, weekly hours, section order and 2027 testing windows.",
    crux: [
      "Year shape: Use January–June 2027 for Core sittings on the faster score calendar where you can. Keep July–December for remaining sections, with slower scores after 12 July.",
      "Busy seasons: Protect January–March for US audit work and January–April for US tax work. Put heavier study in May–June and August–September if those peaks apply to you.",
      "Hours: Pick a weekly budget you can keep for 12 months. Consistency beats a heroic month followed by a missed sitting.",
      "Section order: Most candidates start with a Core section that matches current work. Choose BAR, ISC or TCP for the Discipline, then sit it in a 2027 window.",
      "Milestones: Evaluation and NTS first, then one section at a time, with a revision block before each Prometric date.",
    ],
    content: `
${REVIEWED}
<p>This is a 12-month study plan for people in India who already work — Big 4, US audit or tax teams, global capability centers (GCCs), or industry — and want to finish the CPA Exam in 2027. It is a planning template, not an official AICPA timetable. Hour figures below are planning budgets you can scale. For a shorter standing plan, see <a href="/blog/us-cpa-study-plan-working-professionals-6-month">the 6-month working-professional plan</a> and <a href="/blog/how-to-prepare-for-cpa-exam-while-working-full-time">preparing while working full time</a>.</p>
<p>If you have not yet chosen a board or ordered an evaluation, do that first. Study time is wasted if the NTS cannot be issued. Start with <a href="${ROADMAP}">the 2027 roadmap</a>.</p>

<h2>The 2027 constraints that should drive the plan</h2>
<ul>
<li>2027 Blueprints apply from 1 January 2027. Study from 2027-aligned material.</li>
<li>Core sections can be sat throughout January–June. Discipline sections in the first half of 2027 are January and April.</li>
<li>No testing 1–11 July 2027. After 12 July, scores come once per window, so a failed section cannot be retaken in the same window.</li>
<li>Most boards use a 30-month credit window from the first passing score release. Do not start the clock until you can keep sitting.</li>
</ul>
<p>Dates: <a href="/blog/us-cpa-exam-dates-score-release-2027">2027 exam dates and score releases</a>. Changes: <a href="/blog/us-cpa-exam-changes-2027-whats-new">what’s new in 2027</a>.</p>

<h2>Weekly hour budgets that survive a full-time job</h2>
<p>Choose one budget and keep it. These are planning ranges, not official requirements.</p>
<table>
<thead><tr><th>Weekly study budget</th><th>Who it suits</th><th>What a 12-month year can usually cover</th></tr></thead>
<tbody>
<tr><td>8–10 hours</td><td>Heavy client weeks, long commute</td><td>One section every 3–4 months if you already know part of the material</td></tr>
<tr><td>12–15 hours</td><td>Typical Big 4 or GCC professional outside peak</td><td>Four sections in about 12 months, with lighter weeks in busy season</td></tr>
<tr><td>16–20 hours</td><td>Quieter industry role, or a planned study-leave block</td><td>Faster section cycle, still with revision before each sitting</td></tr>
</tbody>
</table>
<p>A practical week: four weekday sessions of 90 minutes, plus a longer weekend block for simulations. Track hours on the <a href="/study-planner">study planner</a>. See also <a href="/blog/how-many-hours-each-cpa-section-requires">how many hours each section requires</a>.</p>

<h2>Busy seasons: US audit, US tax, and Indian year-end</h2>
<p>US audit teams in India often have a heavy January–March stretch for calendar-year clients. US tax teams often have a heavy January–April stretch. Indian statutory work can add March–April pressure for people who also support local files. Your employer’s calendar wins over this template.</p>
<ul>
<li><strong>January–March:</strong> maintenance study only if you are in busy season. Do not book a first sitting in the worst two weeks unless you already finished revision in December.</li>
<li><strong>April:</strong> possible Discipline window, but only if tax busy season is over for you.</li>
<li><strong>May–June:</strong> the best Core window of 2027 for many working candidates, because scores still follow the rolling calendar and a June sitting can still make the 13 July release if the file arrives by 30 June.</li>
<li><strong>July:</strong> blackout 1–11 July. From 12 July you can sit, but the Core score target is 19 October.</li>
<li><strong>August–September:</strong> Core window continues. Discipline window closes 12 August.</li>
<li><strong>October:</strong> Discipline window. Core window runs 1 October–15 December.</li>
<li><strong>November–December:</strong> finish remaining Core sections before 15 December if you are in the October window. Do not assume 16–31 December is open.</li>
</ul>

<h2>Section order for 2027</h2>
<p>You may sit sections in any order. A practical order for working candidates:</p>
<ol>
<li><strong>Start with the Core section closest to your current work.</strong> Audit staff often start with AUD. Reporting staff often start with FAR. Tax staff often start with REG. See <a href="/blog/far-vs-aud-vs-reg-which-to-start-with">FAR vs AUD vs REG</a>.</li>
<li><strong>Take the second Core while the first is still fresh</strong>, especially if both draw on the same US GAAP or standards base.</li>
<li><strong>Leave the third Core for a quieter quarter</strong>, with a full revision block.</li>
<li><strong>Sit the Discipline in a published window</strong> after you know which career track you want. BAR suits reporting and analysis, ISC suits IT audit and SOC work, TCP suits tax. All three lead to the same license. See <a href="/blog/how-to-choose-your-cpa-discipline">how to choose a Discipline</a>.</li>
</ol>
<p>If you can finish two Core sections by June 2027, you keep more of the year on the faster score calendar. If you cannot, sit when you are ready. A failed attempt after July costs more calendar time because of the single release per window.</p>

<h2>A 12-month template (January to December 2027)</h2>
<table>
<thead><tr><th>Months</th><th>Focus</th><th>Milestone</th></tr></thead>
<tbody>
<tr><td>January</td><td>If not yet eligible: evaluation and board application. If eligible: first Core study, light hours if busy season.</td><td>NTS in hand, or evaluation submitted</td></tr>
<tr><td>February–March</td><td>Finish first Core content. Practice MCQs and simulations. Book Prometric 45 days ahead if ready.</td><td>First Core sitting, or a booked May/June date</td></tr>
<tr><td>April</td><td>Score wait if you sat in February/March. Start second Core. Optional Discipline only if you already chose one and are ready.</td><td>First score; second-section plan locked</td></tr>
<tr><td>May–June</td><td>Sit the next Core section or sections while rolling scores still apply.</td><td>At least one, preferably two, Core attempts before 30 June</td></tr>
<tr><td>July</td><td>No testing 1–11 July. Rest, then start the next section. Practice the new interface when AICPA sample tests are available.</td><td>No blackout booking</td></tr>
<tr><td>August–September</td><td>Sit remaining Core or the Discipline (Discipline window ends 12 August).</td><td>Window sitting booked</td></tr>
<tr><td>October</td><td>Discipline window if still open. Core window opens 1 October. First post-July Core scores targeted 19 October.</td><td>Retake decision after 19 October if needed</td></tr>
<tr><td>November–15 December</td><td>Last Core window of 2027. Revision and sit remaining sections.</td><td>All planned 2027 sittings done</td></tr>
<tr><td>After the fourth pass</td><td>Ethics if required, experience verification, license application.</td><td>License file started</td></tr>
</tbody>
</table>
<p>Shift the template if your evaluation finishes mid-year. The rule is the same: do not start the 30-month clock until the next two sittings are realistic.</p>

<h2>Revision milestones before each section</h2>
<ol>
<li>Finish the Blueprint topics for that section.</li>
<li>Build a one-page revision sheet. See <a href="/blog/how-to-build-cpa-revision-sheet">how to build a revision sheet</a>.</li>
<li>Do mixed MCQs, then simulations. Review every wrong answer. See <a href="/blog/how-to-review-cpa-mcqs-wrong-answers">how to review wrong answers</a>.</li>
<li>Sit a timed mini-mock in the last two weeks. Use <a href="/mini-mock">weekly mini-mocks</a>.</li>
<li>Stop new topics three to four days before the exam. Sleep, passport, NTS, and the Prometric confirmation matter as much as one more chapter.</li>
</ol>

<h2>India logistics that belong on the study calendar</h2>
<p>Put these dates on the same calendar as your study blocks: transcript requests, evaluation, NTS expiry, India fee payment, the 24-hour wait, and Prometric booking. A study plan that ignores NTS expiry wastes both fees and weeks. Fees: <a href="/us-cpa-fees-in-inr">US CPA fees in INR</a>. Centers: <a href="/cpa-exam-centres-india">exam centers in India</a>.</p>

<h2>Frequently asked questions</h2>
<h3>Can a working professional in India finish all four sections in 2027?</h3>
<p>Yes, if eligibility is already in place and you can keep a steady weekly budget. The 2027 calendar is tighter after July because scores come once per window, so start early enough to use the January–June Core calendar where you can.</p>
<h3>How many hours a week should I study?</h3>
<p>There is no official AICPA weekly hour rule. Pick a budget you can keep, often 12–15 hours outside busy season, and reduce it during peak client weeks rather than stopping entirely.</p>
<h3>Which section should I take first?</h3>
<p>Start with the Core section closest to your current work, then keep momentum. There is no required order. Discipline choice depends on career track, not on a harder or easier license.</p>
<h3>Should I sit a Discipline in January 2027 or wait?</h3>
<p>Sit in January only if you have already chosen the Discipline and finished revision. If you are still deciding between BAR, ISC and TCP, use January for a Core section and sit the Discipline in April or in the 12 July–12 August window.</p>
<h3>What if busy season collides with a score release?</h3>
<p>Plan the sitting, not the release party. After July 2027 you may wait several weeks for a score. Use that wait to start the next section’s content, and keep a retake slot in the following window.</p>
<h3>Where do I track 2027 dates while I study?</h3>
<p>Use <a href="/cpa-score-release-dates">the score release finder</a> and the AICPA score-release page. Re-check before you book leave.</p>

${sources([AICPA_SCORES, AICPA_BLUEPRINTS, AICPA_UI, NASBA_FAQ, NASBA_INTL, PROMETRIC])}
`,
  },
  {
    slug: "us-cpa-eligibility-licensure-pathways-2027",
    title: "US CPA Eligibility and Licensure Pathways in 2027",
    category: "Indian Students",
    excerpt:
      "US CPA eligibility in 2027 for B.Com, M.Com, MBA and CA graduates: 120 vs 150 hours, evaluation, and alternative licensure pathways by state board.",
    crux: [
      "Two different tests: Exam eligibility and license eligibility are set by the board and are not the same checklist.",
      "120 vs 150: Most boards still want about 120 evaluated semester hours to sit. The license is either 150 hours plus about one year of experience, or, where the new law is in effect, a bachelor’s plus two years.",
      "Indian degrees: A three-year B.Com is often evaluated below 120 hours. M.Com or MBA credits often close the exam gap. Only an evaluation settles it.",
      "CA/ICAI: NASBA’s pages for most boards say CA coursework is professional training and does not count toward US CPA education credits.",
      "2027 dates: NASBA’s pathways list, current as of 1 October 2026, shows California, Colorado, Illinois and Indiana taking effect on 1 January 2027.",
    ],
    content: `
${REVIEWED}
<p>Eligibility is the first 2027 decision for Indian graduates. This page separates exam eligibility from licensure, then maps B.Com, M.Com, MBA and CA profiles onto the 120-hour and 150-hour rules. It does not replace a credential evaluation. For the standing explainers, see <a href="/blog/us-cpa-120-credits-vs-150-credits">120 credits vs 150 credits</a>, <a href="/blog/cpa-three-licensure-pathways-explained">three licensure pathways</a> and <a href="/cpa-licensure-pathways">pathways by state</a>.</p>

<h2>Exam eligibility is not the license</h2>
<p>To sit, a board checks that you meet its education rules, usually including a minimum number of US semester hours and specific accounting and business courses. To be licensed, the same board checks exam passes, education for licensure, experience, and often ethics. NASBA’s “How to get licensed” page tells candidates to review both sets of rules, because they differ by state.</p>
<p>New York’s NASBA page, re-read on 20 December 2026, is a clear example: NIES evaluates international education for the exam only; the board reviews education for licensure. Plan both.</p>

<h2>The 120-hour and 150-hour rules in 2027</h2>
<p>NASBA’s December 2025 summary of the updated Uniform Accountancy Act describes three model license routes:</p>
<ul>
<li>Graduate degree in accounting, plus one year of experience, plus the CPA Exam.</li>
<li>Bachelor’s in accounting plus 30 additional semester hours (150 total), plus one year of experience, plus the exam.</li>
<li>Bachelor’s in accounting (120 semester hours), plus two years of experience, plus the exam.</li>
</ul>
<p>The UAA is a model. Each board must enact its own law. NASBA’s pathways page and the linked legislation list show which jurisdictions have signed a new pathway and the effective date. The list we re-read on 20 December 2026 said it was current as of 1 October 2026, and noted that forthcoming board rules will further define the requirements.</p>
<p>Verified dates around the turn of 2027 on that list:</p>
<table>
<thead><tr><th>Jurisdiction</th><th>New pathway effective (NASBA list)</th></tr></thead>
<tbody>
<tr><td>New York</td><td>21 November 2026</td></tr>
<tr><td>Arizona</td><td>31 December 2026</td></tr>
<tr><td>California</td><td>1 January 2027</td></tr>
<tr><td>Colorado</td><td>1 January 2027</td></tr>
<tr><td>Illinois</td><td>1 January 2027</td></tr>
<tr><td>Indiana</td><td>1 January 2027</td></tr>
</tbody>
</table>
<p>Many other jurisdictions already had a new pathway in effect during 2026. A few, including Florida, Massachusetts, Michigan and several territories, were not on the list as jurisdictions with a signed new pathway. Do not treat a missing row as a permanent “no”. Read NASBA’s list and the board page. Our tracker is at <a href="/cpa-licensure-pathways">/cpa-licensure-pathways</a>.</p>
<p>California’s NASBA list entry also notes that 31 December 2028 is the last day to apply under a legacy pathway. If you are aiming at California, read the California Board of Accountancy pages as well as NASBA’s list.</p>

<h2>Evaluation agencies</h2>
<p>International education must be evaluated by an agency the board accepts. Patterns on NASBA state pages include NIES only; NIES or named agencies; and NIES, NACES members, or the Association of International Credential Evaluators (AICE). Colorado’s NASBA page, for example, lists NIES, NACES members and AICE. New York’s page requires NIES for exam eligibility. Check the board page before you pay. See <a href="/blog/nies-vs-other-credential-evaluation-agencies-cpa">NIES vs other agencies</a>.</p>

<h2>B.Com graduates</h2>
<p>A three-year B.Com is often evaluated below the 120 semester hours many boards want to sit. That is a common outcome, not a universal conversion. Some boards write rules around accounting and business hours rather than a US bachelor’s label. Even then, you still need the course mix the board names, and you still need an evaluation.</p>
<p>A 120-hour license pathway does not repair a B.Com that evaluates below the board’s exam minimum. Add university credits first if the evaluation is short. See <a href="/blog/can-indian-bcom-degree-meet-us-cpa-requirements">can a B.Com meet the requirements?</a> and <a href="/blog/cpa-after-bcom-complete-roadmap">CPA after B.Com</a>.</p>

<h2>M.Com and MBA graduates</h2>
<p>B.Com plus M.Com, or B.Com plus MBA, often reaches 120 evaluated hours. That can be enough to sit, and in a board whose 120-hour license pathway is in effect it can also be enough education for the license, with two years of experience. It is often still short of 150 hours. Course mix still matters: some boards want a US auditing-standards course, upper-level accounting, or named business subjects. See <a href="/blog/us-cpa-eligibility-after-mcom-in-india">eligibility after M.Com</a>.</p>

<h2>CA candidates</h2>
<p>Indian CA is valuable professional training. It is not a substitute for the university credits US boards count. NASBA’s New York page states: “Coursework completed as part of a Chartered Accountant or similar program is considered professional training and is, therefore, not accepted toward the education requirements for the U.S. Uniform CPA Examination.” New Hampshire and New Jersey NASBA pages use the same wording. Missouri’s NASBA page says such training “may be considered professional training” and is not accepted. Plan eligibility from your B.Com, M.Com or other university degrees. See <a href="/blog/how-indian-ca-qualifications-are-evaluated-for-cpa">how CA qualifications are evaluated</a> and <a href="/ca-vs-cpa">CA vs CPA</a>.</p>
<div class="callout callout-important">
<p><strong>Do not add CA papers to your credit total.</strong> If a coaching page says ICAI articleship or CA Intermediate/Final papers fill the 30-hour gap to 150, treat that as unverified against NASBA’s board pages. Ask the evaluator and the board in writing if you are unsure.</p>
</div>

<h2>Boards that cannot test in India</h2>
<p>NASBA lists Alabama, Idaho, North Carolina and the U.S. Virgin Islands as not participating in international administration. A pathway law in one of those jurisdictions does not help an India-based candidate who needs to sit in India, unless that candidate can test in the United States.</p>

<h2>A 2027 decision sequence</h2>
<ol>
<li>List every university degree and the years attended.</li>
<li>Shortlist boards that participate in international testing.</li>
<li>Read each board’s exam education rule and license rule, including whether a 120-hour pathway is already in effect.</li>
<li>Order the evaluation that board accepts.</li>
<li>If hours or courses are short, add university credits. Do not add CA coursework to the total.</li>
<li>Apply only after the evaluation matches the board’s rule.</li>
<li>While you sit the exam, line up a licensed CPA who can verify experience under that board’s rules.</li>
</ol>
<p>Tools: <a href="/tools/cpa-eligibility-navigator">eligibility navigator</a>, <a href="/state-boards">state boards</a>, <a href="/blog/which-us-state-is-best-for-indian-cpa-candidates">choosing a state</a>. Full 2027 process: <a href="${ROADMAP}">the 2027 roadmap</a>.</p>

<h2>Frequently asked questions</h2>
<h3>Can I sit the CPA Exam in 2027 with only a three-year B.Com?</h3>
<p>Only if a board’s exam rule and your evaluation say you meet its education requirements. Many boards want at least 120 semester hours, and a three-year B.Com is often evaluated below that. Get the evaluation before you apply.</p>
<h3>Does the 120-hour license pathway let me skip the 150-hour rule?</h3>
<p>Where a board’s new pathway is in effect, a bachelor’s plus two years of experience can replace 150 hours plus one year for the license. Exam eligibility is a separate rule. Read both.</p>
<h3>Which boards get a new pathway on 1 January 2027?</h3>
<p>NASBA’s list, current as of 1 October 2026, shows California, Colorado, Illinois and Indiana with that effective date. Confirm on NASBA’s pathways page and the board’s own site, because rules can still be finalized after the law takes effect.</p>
<h3>Does CA or ICAI coursework add US CPA education credits?</h3>
<p>NASBA’s pages for most state boards say it does not. CA coursework is treated as professional training. Meet the credit rules with university education.</p>
<h3>Which evaluation agency should I use?</h3>
<p>The one your chosen board accepts. Some boards accept only NIES. Others accept NIES or named agencies, or NACES members. A report from the wrong agency can be rejected.</p>
<h3>Can I apply through a board that does not test in India?</h3>
<p>You can apply only if you can meet that board’s rules and sit where it allows. NASBA lists Alabama, Idaho, North Carolina and the U.S. Virgin Islands as not participating in international testing.</p>

${sources([NASBA_PATHWAYS, NASBA_UAA, NASBA_LICENSE, NASBA_NY, NASBA_CO, NASBA_INTL, NIES, AICPA_SCORES])}
`,
  },
  {
    slug: "us-cpa-career-scope-salary-india-2027",
    title: "US CPA Career Scope and Salary in India in 2027",
    category: "Career",
    excerpt:
      "US CPA career scope in India in 2027: Big 4 GCCs, US audit and tax teams, consulting and MNCs, role progression, and how to position the credential.",
    crux: [
      "Where the work sits: US-facing audit, tax, reporting, SOX and controllership roles in Big 4 networks, GCCs, outsourcing firms and MNCs in India.",
      "What the credential signals: US GAAP, US GAAS or PCAOB context, and US tax — the knowledge those teams use. It is not a substitute for Indian CA work.",
      "Pay in India: No government or regulator publishes a US CPA salary survey for India. Judge offers by role, city, employer type and license status.",
      "US reference only: The BLS median wage for accountants and auditors was $83,680 in May 2025. That is US pay, not Indian pay.",
      "2027 positioning: Finish sections, aim for the license where your board allows, and match the Discipline to the work you want.",
    ],
    content: `
${REVIEWED}
<p>US CPA demand in India is a labor-market fact of delivery centers, not a slogan. Big 4 networks, mid-tier firms, US tax outsourcing shops, global capability centers and multinational controllership teams do US-facing work from Indian cities. This 2027 guide covers where that work sits, how roles progress, and how to position the credential. It does not invent an India salary survey. For the standing pages, see <a href="/us-cpa-salary-in-india">US CPA salary in India</a>, <a href="/blog/us-cpa-salary-in-india-roles-experience">salary, roles and career paths</a> and <a href="/blog/us-cpa-jobs-in-india-roles">US CPA jobs in India</a>.</p>

<h2>Why US CPA work exists in India</h2>
<p>US companies and US audit firms need people who can prepare workpapers, test controls, prepare US tax returns, and support US GAAP reporting. Licensed US CPAs remain responsible for signing attest work. Indian teams support that work. The CPA Exam is the clearest third-party signal that a candidate has studied the US framework those teams use.</p>
<p>The credential is most useful when your next roles touch US clients, US subsidiaries, or US reporting. It is a complement to Indian CA, not a replacement. See <a href="/ca-vs-cpa">CA vs CPA</a> and <a href="/blog/is-us-cpa-worth-it-for-an-indian-ca">whether US CPA is worth it for an Indian CA</a>.</p>

<h2>Where US CPAs work in India in 2027</h2>
<table>
<thead><tr><th>Employer type</th><th>Typical US-facing work</th><th>Sections that map most closely</th></tr></thead>
<tbody>
<tr><td>Big 4 and mid-tier US audit / assurance teams</td><td>US GAAP audit support, PCAOB-related procedures, reviews, SOC reports</td><td>FAR, AUD, BAR or ISC</td></tr>
<tr><td>US tax teams and outsourcing firms</td><td>Individual, partnership and corporate returns; provisions support</td><td>REG, TCP</td></tr>
<tr><td>Risk, SOX and IT audit teams</td><td>Control testing, IT general controls, SOC 1 and SOC 2</td><td>AUD, ISC</td></tr>
<tr><td>GCC controllership and reporting</td><td>Close, consolidations, technical accounting, SEC reporting support</td><td>FAR, BAR</td></tr>
<tr><td>Consulting and deals support</td><td>Due diligence, accounting advisory, controls advisory</td><td>FAR, AUD, BAR</td></tr>
<tr><td>MNC industry finance</td><td>US GAAP reporting, internal audit, tax compliance support</td><td>FAR, REG, ISC depending on the seat</td></tr>
</tbody>
</table>
<p>Big 4 detail: <a href="/blog/us-cpa-career-opportunities-big-four-india">career opportunities in Big Four firms in India</a>.</p>

<h2>Role progression</h2>
<p>Titles differ by firm. A common ladder is analyst or associate, senior, assistant manager, manager, senior manager, then director or partner in firms, with similar bands in GCCs. Early roles execute procedures and prepare workpapers or returns. Later roles review, manage engagements, and own client or stakeholder communication. The CPA helps most when the work is US-facing and when the employer can use a licensed CPA on the team. Passing sections without a license is still a hiring signal in many India delivery roles; some employers distinguish exam-passed from licensed.</p>

<h2>Salary: what can be said without inventing a survey</h2>
<p>There is no official Government of India, ICAI, AICPA or NASBA survey of US CPA salaries in India. Job-site ranges and coaching-site figures are estimates, and they often disagree. We do not publish a single India number.</p>
<p>What you can use:</p>
<ul>
<li><strong>Compare like with like.</strong> Same city, same level, same service line. A US tax senior in a GCC is not the same market as a statutory audit senior.</li>
<li><strong>Ask about the work, not only the brand.</strong> US GAAP, US tax and SOX work usually pays differently from general accounting support.</li>
<li><strong>License versus exam-passed.</strong> Some employers pay or promote differently once you are licensed, because the license is what US boards issue.</li>
<li><strong>Total package.</strong> Exam-fee support, study leave, and whether the employer can verify experience for licensure are part of the offer.</li>
<li><strong>US reference, not an India conversion.</strong> The US Bureau of Labor Statistics reports a median annual wage of $83,680 for accountants and auditors in May 2025, with the lowest 10 percent below $56,020 and the highest 10 percent above $144,090. BLS also says a CPA license may improve job prospects. Those figures describe the US occupation. Converting them at ${FX} does not produce an Indian salary.</li>
</ul>
<p>Rupee conversions of US fees, if you need them for the exam budget, belong on <a href="/us-cpa-fees-in-inr">fees in INR</a>, not in a salary claim.</p>

<h2>How to position the credential in 2027</h2>
<ol>
<li><strong>Match the Discipline to the job you want.</strong> BAR for reporting and analysis, ISC for systems and SOC, TCP for tax. The license is the same.</li>
<li><strong>Show US-framework work, not only exam passes.</strong> Workpapers, returns, SOX testing, or US GAAP close experience travel well in interviews.</li>
<li><strong>Be precise about status.</strong> “Passed FAR and AUD” is different from “licensed CPA”. Recruiters notice the difference.</li>
<li><strong>If you are a CA, say what each credential does.</strong> CA covers Indian statute and audit. CPA covers the US framework. Together they fit US-facing audit and reporting teams.</li>
<li><strong>Plan licensure, not only the exam.</strong> Experience verification from India is a real constraint. Ask employers whether a licensed CPA can verify your work. See <a href="/blog/cpa-experience-verification-india">experience verification from India</a>.</li>
<li><strong>Watch 2027 pathway dates if you need the license with 120 hours.</strong> More boards have a bachelor’s-plus-two-years route in effect entering 2027. That can change who can finish the license, which is what some employers ultimately want. See <a href="/blog/us-cpa-eligibility-licensure-pathways-2027">eligibility and pathways in 2027</a>.</li>
</ol>

<h2>2027 exam timing and hiring cycles</h2>
<p>Campus and lateral hiring in India does not wait for a perfect exam calendar. Still, a passed section is easier to show than a planned sitting. If you can pass a Core section in the first half of 2027, you get a score on the faster release calendar. After July 2027, a sitting can wait until the window’s single release date, which can miss a hiring conversation. Dates: <a href="/blog/us-cpa-exam-dates-score-release-2027">2027 exam dates</a>. Study plan: <a href="/blog/us-cpa-2027-study-plan-working-professionals-india">2027 study plan</a>.</p>

<h2>What the CPA does not do</h2>
<ul>
<li>It does not authorize you to sign Indian statutory audits. That remains an Indian CA function.</li>
<li>It does not, by itself, give you the right to practice as a CPA in a US state. You need that board’s license.</li>
<li>It does not replace US work authorization if you later want to work in the United States. See <a href="/us-cpa-jobs-in-usa-for-indians">US CPA jobs in the USA for Indians</a>.</li>
</ul>

<p>If you are still deciding whether to start, use <a href="${ROADMAP}">the 2027 roadmap</a> and <a href="/blog/is-the-cpa-worth-it">whether the CPA is worth it</a>.</p>

<h2>Frequently asked questions</h2>
<h3>Is there demand for US CPAs in India in 2027?</h3>
<p>Yes, in US-facing audit, tax, SOX, reporting and GCC controllership roles. Demand is for the US framework those teams use, not for a generic accounting certificate. Fit depends on the role you want.</p>
<h3>What is the US CPA salary in India in 2027?</h3>
<p>No official survey publishes that figure. Pay depends on employer type, city, role, experience and whether you are licensed. Compare current offers in the same role rather than relying on a single published number.</p>
<h3>Do Big 4 firms in India hire people who have only passed some sections?</h3>
<p>Many US-facing teams hire candidates who are progressing through the exam, especially if the candidate already does US work. A completed exam and a license are stronger signals for roles that need sign-off support or promotion.</p>
<h3>Should I choose ISC or TCP for a career in India?</h3>
<p>Choose ISC if you want IT audit, controls or SOC work. Choose TCP if you want US tax. Choose BAR if you want reporting and analysis. All three Disciplines lead to the same CPA license.</p>
<h3>Does a US CPA increase pay automatically?</h3>
<p>No. The BLS says a CPA license may improve job prospects in the United States. In India, the credential mainly improves access to US-facing roles. Pay still follows the role and the employer.</p>
<h3>Can I use BLS US salary figures as an India benchmark?</h3>
<p>No. BLS figures are US wages for accountants and auditors. They are useful only if you are comparing a possible US move, and even then cost of living differs. They are not Indian market data.</p>

${sources([BLS, NASBA_LICENSE, NASBA_PATHWAYS, AICPA_BLUEPRINTS, NASBA_INTL])}
`,
  },
];

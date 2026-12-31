import type { BlogSeed } from "./blog";
import { sources } from "./blog-keywords";

/**
 * Search-led posts added in late November 2026, each answering a question candidates type
 * into Google ("how hard is the CPA exam", "30 month rule", "NTS"...). Figures come from
 * the site's own trackers (which copy the AICPA and NASBA) or from official pages listed
 * at the end of each post. No review-course sources.
 */

const AICPA_PASS_RATES = "https://www.aicpa-cima.com/resources/article/learn-more-about-cpa-exam-scoring-and-pass-rates";
const AICPA_BLUEPRINTS = "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam";
const NASBA_PATHWAYS = "https://nasba.org/pathways/";
const NASBA_EXAM = "https://nasba.org/exams/cpaexam/";

export const seoPostsNov: BlogSeed[] = [
  {
    slug: "how-hard-is-the-cpa-exam",
    title: "How Hard Is the CPA Exam? Pass Rates, Hardest Sections and What Makes It Tough",
    category: "CPA Basics",
    excerpt:
      "Roughly half of all section attempts fail. Here is what the official pass rates show, which sections are hardest, and the specific things that make the exam difficult.",
    crux: [
      "Short answer: It is hard. In 2026 (Q1–Q3) the pass rate ranged from about 44% for FAR and BAR to about 80% for TCP.",
      "Hardest sections: FAR and BAR have the lowest pass rates; AUD sits around 50%.",
      "Why it's hard: Breadth (four 4-hour sections), application-style questions, simulations worth half the score, and a 30-month window to pass all four.",
      "What helps most: Topic-by-topic study, thousands of practice MCQs, regular simulations, and reviewing every wrong answer.",
      "Passing score: 75 on a 0–99 scaled score in every section, not 75% correct.",
    ],
    content: `
<p>"How hard is the CPA exam?" is usually the first question candidates ask, and the honest answer is: hard enough that roughly half of all section attempts fail. But the difficulty is predictable. Once you know where it comes from, you can plan around it.</p>

<h2>What the official pass rates say</h2>
<p>The AICPA publishes pass rates for every section each quarter. These are the cumulative rates for the first three quarters of 2026, as published:</p>
<table>
<thead><tr><th>Section</th><th>Type</th><th>2026 pass rate (Q1–Q3)</th><th>2025 pass rate (full year)</th></tr></thead>
<tbody>
<tr><td>FAR</td><td>Core</td><td>43.54%</td><td>42.12%</td></tr>
<tr><td>BAR</td><td>Discipline</td><td>43.88%</td><td>41.94%</td></tr>
<tr><td>AUD</td><td>Core</td><td>50.03%</td><td>48.21%</td></tr>
<tr><td>REG</td><td>Core</td><td>66.32%</td><td>63.12%</td></tr>
<tr><td>ISC</td><td>Discipline</td><td>68.56%</td><td>67.79%</td></tr>
<tr><td>TCP</td><td>Discipline</td><td>79.75%</td><td>77.65%</td></tr>
</tbody>
</table>
<p>Every quarter is on our <a href="/cpa-exam-pass-rates">CPA Exam pass rates</a> page. Two cautions when reading these numbers: they include repeat takers, and the Discipline sections are chosen by candidates who already lean towards that subject, which pushes their rates up.</p>

<h2>Which section is the hardest?</h2>
<ul>
<li><strong>FAR</strong> is the section most candidates find hardest. It is the broadest: conceptual framework, financial statements, revenue, leases, bonds, pensions, deferred tax, consolidations and governmental and not-for-profit accounting, with a lot of calculation.</li>
<li><strong>BAR</strong> has a similar pass rate because it goes deeper into the hardest FAR areas (business combinations, derivatives, leases from the lessor side, governmental accounting) and adds cost accounting and data analysis.</li>
<li><strong>AUD</strong> is less about calculation and more about judgment and wording. Many candidates, especially those without audit experience, find the answer choices frustratingly close.</li>
<li><strong>REG</strong> is large but rule-based: individual, corporate and partnership tax, plus business law and ethics. Steady memorization and practice usually pays off.</li>
</ul>

<h2>Why the CPA exam feels hard</h2>
<ol>
<li><strong>Breadth.</strong> Four sections of four hours each, and each section covers an undergraduate course or more of material.</li>
<li><strong>Application, not recall.</strong> Most questions describe a situation and ask what follows from it. Knowing the definition is not enough.</li>
<li><strong>Simulations.</strong> Task-based simulations make up half the score in most sections (40% in ISC). They give you exhibits such as emails, invoices and trial balances and ask you to complete a task. Candidates who only practice MCQs often struggle here.</li>
<li><strong>Time pressure.</strong> Five testlets in four hours, with no going back once a testlet is submitted.</li>
<li><strong>The 30-month window.</strong> Most boards give you 30 months from your first passed section to pass the rest. Life, work and retakes eat into it. See <a href="/blog/cpa-exam-30-month-rule-explained">the 30-month rule explained</a>.</li>
<li><strong>Studying alongside a job.</strong> Most candidates work full time. Consistency matters more than intelligence.</li>
</ol>

<h2>How candidates who pass usually study</h2>
<ul>
<li><strong>One topic at a time:</strong> read the notes, then do that topic's MCQs straight away, while it is fresh.</li>
<li><strong>Review every wrong answer:</strong> write down why the right answer is right and why yours was wrong. This is where most of the learning happens. Our guide on <a href="/blog/how-to-review-cpa-mcqs-wrong-answers">reviewing wrong MCQ answers</a> shows a method.</li>
<li><strong>Simulations every week,</strong> not only in the final fortnight. Try our <a href="/free-cpa-simulators">free CPA simulators</a>, then a full timed sitting in the <a href="/exam-simulator">CPA exam simulators</a>.</li>
<li><strong>Short daily revision</strong> of earlier topics so they don't fade. Our <a href="/quick-sheets">quick sheets</a> are built for this.</li>
<li><strong>A timed mock before the exam,</strong> under real conditions, to practice pacing. Use the <a href="/mock-exam">free full mock exams</a> or the section <a href="/exam-simulator">exam simulator</a>.</li>
</ul>

<h2>Is it harder for Indian candidates?</h2>
<p>The exam is the same for everyone. Candidates from India usually find FAR and AUD familiar in structure (they resemble Ind AS and Standards on Auditing in many places) but need to learn the US-specific rules, and REG is entirely new because it tests US federal tax and US business law. Our <a href="/blog/us-gaap-vs-ind-as-key-differences">US GAAP vs Ind AS</a> guide lists the differences that catch people out.</p>

${sources([
  ["AICPA & CIMA: CPA Exam scoring and pass rates", AICPA_PASS_RATES],
  ["AICPA & CIMA: What is tested on the CPA Exam (Blueprints)", AICPA_BLUEPRINTS],
])}
`,
  },
  {
    slug: "cpa-exam-30-month-rule-explained",
    title: "The CPA Exam 30-Month Rule Explained (Credit Window, Expiry and Planning)",
    category: "Exam Updates",
    excerpt:
      "Most state boards now give you 30 months to pass all four sections. Here is when the clock starts, what happens if it runs out, and how to plan around it.",
    crux: [
      "The rule: At most boards, once you pass a section you have 30 months to pass the other three.",
      "When it starts: Usually the date the score for your first passed section is released, not the date you sat.",
      "If it runs out: Your oldest passed section expires and must be retaken, and the window rolls forward.",
      "It replaced: The older 18-month rule. Most jurisdictions moved to 30 months in 2023–2024.",
      "Check your board: A few boards measure the window differently, so read your board's own rule.",
    ],
    content: `
<p>The CPA exam has four sections, and you don't have to pass them all at once. But you can't take forever either. The rule that limits how long you have is usually called the <strong>credit window</strong>, or the 30-month rule.</p>

<h2>What the 30-month rule says</h2>
<p>When you pass your first section, you are given a fixed period to pass the remaining three. At most US boards of accountancy that period is now <strong>30 months</strong>. For many years it was 18 months; the National Association of State Boards of Accountancy (NASBA) and the AICPA changed their model rules in 2023, and most boards adopted 30 months soon after.</p>

<h2>When does the clock start?</h2>
<p>At most boards, the 30 months start on the date the score for your first passed section is <em>released</em>, not the day you sat the exam. A small number of boards use the exam date instead. This matters: for a Discipline section, the release can come six weeks or more after you tested.</p>

<h2>What happens if the window closes?</h2>
<ul>
<li>The credit for your oldest passed section expires, and you must pass that section again.</li>
<li>The window then rolls forward, counting from your next-oldest passed section.</li>
<li>Failed attempts don't stop or reset the clock. Only passing sections matters.</li>
</ul>

<h2>A worked example</h2>
<p>Suppose your FAR score is released on 10 March 2026 and it is a pass. Your window runs to 10 September 2028. If you pass AUD and REG in 2027 but have not passed your Discipline by 10 September 2028, the FAR credit expires. Your window then runs 30 months from your AUD release date, and you need to pass FAR again and your Discipline within it.</p>

<h2>How to plan around it</h2>
<ol>
<li><strong>Don't sit your first section until you can keep going.</strong> The clock starts with your first pass, so line up your study plan for all four first. Our <a href="/study-planner">study planner</a> builds a week-by-week plan.</li>
<li><strong>Keep your NTS valid.</strong> A Notice to Schedule expires if you don't sit in time, and reapplying costs fees and weeks. See <a href="/blog/cpa-notice-to-schedule-nts-explained">the NTS explained</a>.</li>
<li><strong>Plan Discipline windows early.</strong> BAR, ISC and TCP are only offered in January, April, July and October, so a missed window costs three months of your 30.</li>
<li><strong>Allow for a retake.</strong> With pass rates around 40–80% depending on the section, building in room for one retake is realistic, not pessimistic.</li>
<li><strong>Track your dates.</strong> The <a href="/tools/cpa-exam-countdown">exam countdown</a> shows when your score is due, and the <a href="/cpa-score-release-dates">score release finder</a> gives the AICPA's target date for any test date.</li>
</ol>

<h2>Does it apply to candidates testing from India?</h2>
<p>Yes. The rule belongs to your state board, not to where you sit the exam, so it applies in exactly the same way at Prometric centers in India.</p>

${sources([
  ["NASBA: CPA Examination", NASBA_EXAM],
  ["AICPA & CIMA: Find out when you'll get your CPA Exam score", "https://www.aicpa-cima.com/resources/article/find-out-when-youll-get-your-cpa-exam-score"],
])}
`,
  },
  {
    slug: "cpa-notice-to-schedule-nts-explained",
    title: "CPA Exam Notice to Schedule (NTS): What It Is, How Long It Lasts and What to Do",
    category: "Indian Students",
    excerpt:
      "The NTS is the document that lets you book a Prometric seat. How you get one, how long it stays valid, what happens if it expires, and the mistakes that cost candidates money.",
    crux: [
      "What it is: Your authorization to book a CPA exam appointment for the sections you've paid for.",
      "How you get it: Apply to your state board (usually via NASBA), get approved, pay the section fees, then the NTS is issued.",
      "How long it lasts: It varies by board; commonly around six months, and some boards allow longer.",
      "If it expires: The fees for unsat sections are generally lost and you must reapply and pay again.",
      "Tip: Only pay for sections you will actually sit before the NTS expires.",
    ],
    content: `
<p>Once your state board accepts that you're eligible, you can't simply book an exam. You first need a <strong>Notice to Schedule (NTS)</strong>. This guide explains what it is and how to avoid the most expensive mistake candidates make with it.</p>

<h2>What is an NTS?</h2>
<p>An NTS is the official notice that you are authorized to schedule specific CPA exam sections. It lists the sections you've paid for and carries the details you need to book with Prometric, the company that runs the test centers. Without a valid NTS for a section, you can't book it.</p>

<h2>How you get one: the usual sequence</h2>
<ol>
<li><strong>Credential evaluation</strong> (for degrees from India or elsewhere outside the US), by an agency your board accepts.</li>
<li><strong>Apply to your state board</strong>, usually through NASBA's CPA Exam Services, and pay the application fee.</li>
<li><strong>Approval</strong>: the board confirms you meet its requirements to sit.</li>
<li><strong>Pay the section fees</strong> for the sections you want to take now (and the international testing fee if you'll sit outside the US).</li>
<li><strong>NTS issued</strong>: you can now book your appointment on Prometric's site.</li>
</ol>
<p>Our step-by-step guide on <a href="/blog/how-to-apply-for-us-cpa-exam-through-nasba">applying through NASBA</a> covers each step, and <a href="/blog/how-to-schedule-us-cpa-exam-prometric">scheduling at Prometric</a> covers booking.</p>

<h2>How long is an NTS valid?</h2>
<p>NTS validity is set by each board. A period of around six months is common, and some boards allow longer. Your NTS shows its expiry date. You must <em>sit</em> the exam (not just book it) before that date.</p>

<h2>What happens if your NTS expires?</h2>
<ul>
<li>Fees paid for sections you didn't sit are generally not refunded.</li>
<li>You must request a new NTS and pay the section fees again.</li>
<li>Some boards also charge a fresh application or re-exam fee.</li>
</ul>
<p>For a candidate in India paying international testing fees, an expired NTS can easily cost more than a month's study budget, so it is worth planning carefully.</p>

<h2>Five practical tips</h2>
<ol>
<li><strong>Pay for one or two sections at a time,</strong> not all four, unless you are sure you'll sit all of them before expiry.</li>
<li><strong>Book early.</strong> Popular centers and weekend slots in Indian cities fill up, especially near quarter-ends.</li>
<li><strong>Remember the Discipline windows.</strong> BAR, ISC and TCP can only be sat in January, April, July or October, so the NTS must cover one of those months.</li>
<li><strong>Keep your name identical</strong> on the NTS and your passport. A mismatch can mean being turned away on exam day.</li>
<li><strong>Know the rescheduling rules.</strong> Prometric's reschedule and cancellation fees depend on how close to the appointment you change it.</li>
</ol>

<h2>Where to see your fees</h2>
<p>Exam, application and international testing fees vary by board and change from time to time. Our <a href="/fees">fee estimator</a> and <a href="/us-cpa-fees-in-inr">fees in rupees</a> page show current, dated figures.</p>

${sources([
  ["NASBA: CPA Examination", NASBA_EXAM],
  ["NASBA: International administration of the CPA Exam", "https://nasba.org/internationalexam/"],
])}
`,
  },
  {
    slug: "can-you-become-a-cpa-without-an-accounting-degree",
    title: "Can You Become a CPA Without an Accounting Degree?",
    category: "CPA Basics",
    excerpt:
      "Yes, at most boards, as long as you complete enough accounting and business credits. What boards actually require, how non-accounting graduates close the gap, and what it means for Indian degrees.",
    crux: [
      "Short answer: Usually yes. Boards require a degree plus a set number of accounting and business credits, not a degree titled 'accounting'.",
      "Typical requirement: A bachelor's degree plus a minimum of accounting credits and business credits; the exact numbers vary by board.",
      "Closing the gap: Accredited college courses, community college credits or a master's in accounting can add the missing credits.",
      "For licensure: You also need 120 or 150 total semester hours (by pathway) and supervised experience.",
      "From India: B.Tech, BBA or B.Sc graduates must check how their courses are evaluated; a formal credential evaluation decides it.",
    ],
    content: `
<p>Engineers, economics graduates, MBAs and science graduates often ask whether the CPA is closed to them. At most boards it isn't. What boards look at is <em>which courses you have taken</em>, not the name of your degree.</p>

<h2>What boards actually require</h2>
<p>Each US board of accountancy sets its own education rules, but they share the same shape:</p>
<ul>
<li><strong>A bachelor's degree</strong> (or equivalent) from an accredited institution, in any subject at many boards.</li>
<li><strong>A minimum number of accounting credits</strong>, often covering financial accounting, auditing, tax and cost or management accounting.</li>
<li><strong>A minimum number of business credits</strong>, such as economics, finance, business law, statistics and information systems.</li>
<li><strong>Total semester hours</strong>: some boards let you sit the exam at 120 hours; licensure needs 150 hours, or 120 hours plus two years' experience at boards with the new pathway.</li>
</ul>
<p>Our <a href="/blog/us-cpa-education-requirements-by-state">education requirements by state</a> guide and the <a href="/state-boards">state boards comparison</a> show the differences between boards.</p>

<h2>How non-accounting graduates close the gap</h2>
<ol>
<li><strong>Get an evaluation first.</strong> Find out exactly which accounting and business credits you're missing before paying for any course.</li>
<li><strong>Take the missing courses</strong> through an accredited college or university. Many offer online, credit-bearing accounting courses.</li>
<li><strong>Consider a master's in accounting</strong> if you need many credits; it can cover both the accounting credits and the extra hours.</li>
<li><strong>Check the board accepts the provider.</strong> Not all online courses count as college credit. Ask before you enroll.</li>
</ol>

<h2>Will it be harder to pass without an accounting degree?</h2>
<p>You will usually need more study time for FAR and AUD, because accounting degrees cover much of that ground. Many non-accounting candidates start with the section closest to their background (for example ISC for IT graduates) to build confidence, though FAR first is also common. See <a href="/blog/far-vs-aud-vs-reg-which-to-start-with">which section to start with</a>.</p>

<h2>For Indian graduates</h2>
<ul>
<li><strong>B.Tech / B.E.</strong>: a four-year engineering degree may reach 120 semester hours in total, but usually has few or no accounting credits, so extra accounting courses are typically needed.</li>
<li><strong>BBA / BMS</strong>: some accounting and business content, but often not enough accounting credits on its own.</li>
<li><strong>B.Com</strong>: plenty of accounting content, but a three-year B.Com is commonly evaluated at about 90 semester hours, short of 120. See <a href="/blog/can-indian-bcom-degree-meet-us-cpa-requirements">can a B.Com meet the requirements</a>.</li>
</ul>
<p>Our <a href="/tools/cpa-eligibility-navigator">eligibility navigator</a> gives a quick first view, but only a formal credential evaluation tells you where you stand.</p>

${sources([
  ["NASBA: CPA licensure pathways", NASBA_PATHWAYS],
  ["NASBA: CPA Examination", NASBA_EXAM],
])}
`,
  },
  {
    slug: "cpa-exam-changes-2027",
    title: "CPA Exam Changes in 2027: Blueprints, New Platform, Score Releases and Pathways",
    category: "Exam Updates",
    excerpt:
      "Everything changing for CPA candidates in 2027: revised Blueprints from 1 January, a July platform blackout, slower score releases, pathway dates, and prep notes for Indian candidates.",
    crux: [
      "1 January 2027: Revised Blueprints for AUD, FAR, REG, BAR and ISC. TCP is unchanged. The AICPA says scope does not change significantly.",
      "1–11 July 2027: No testing while the exam moves to a new delivery platform; testing resumes 12 July.",
      "Score releases: For 12 months after the launch, scores come out once per testing window instead of about twice a month.",
      "Licensure: More boards' 120-hour pathways take effect, including New York, California, Illinois, Colorado, Indiana and Arizona around the turn of the year.",
      "India prep: Study to the 2027 Blueprints from January, keep the $460 India fee and passport rules in view, and do not count CA/ICAI coursework as US CPA credits.",
    ],
    content: `
<p>2027 does not replace the CPA Evolution exam. It does change what you study from January, when you can sit in July, and how long you wait for a score after that. This page is the standing 2027 overview, including the prep adjustments that matter for Indian candidates. Dates and Blueprint notes were re-read against AICPA and NASBA pages on 21 December 2026.</p>

<h2>1. Revised Blueprints from 1 January 2027</h2>
<p>The AICPA's Board of Examiners approved revisions to the CPA Exam Blueprints on 16 September 2026, effective for exams from 1 January 2027. The AICPA's Blueprint page offers the 2027 Blueprints and a Summary of Changes. The changes touch AUD, FAR, REG, BAR and ISC. TCP is unchanged. For every changed section, the AICPA says the revision is not meant to change the nature or scope of the content significantly, and it lists no changes to the area weightings.</p>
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
<p>The Blueprint that applies is the one in force on your exam date. If you sit on or after 1 January 2027, use 2027-aligned material. Our <a href="/pulse/2027-cpa-exam-blueprints-published">2027 Blueprint changes</a> story lists each change by section, and our guide to <a href="/blog/how-to-use-aicpa-cpa-exam-blueprints">using the Blueprints</a> explains how to read them. ISC's narrower blockchain scope is covered in <a href="/blog/isc-blockchain-2027-blueprint-change">ISC blockchain in 2027</a>.</p>

<h2>2. New pronouncements already on the 2027 clock</h2>
<p>Blueprint revisions are not the only content rule. The AICPA's policy on new pronouncements says changes in accounting and auditing standards become eligible in the later of the first calendar quarter after the earliest mandatory effective date, or the first calendar quarter beginning six months after issuance. Federal tax law changes become eligible in the calendar quarter beginning six months after the later of the effective date or the enactment date.</p>
<p>New auditing and quality control standards take effect in late 2026, including the PCAOB's QC 1000. If you sit AUD or REG in 2027, check the AICPA notes and your review material rather than assuming 2026 wording still matches. See <a href="/blog/pcaob-qc-1000-quality-control-explained">QC 1000 explained</a>.</p>

<h2>3. A new exam platform and an 11-day blackout in July 2027</h2>
<ul>
<li><strong>1–11 July 2027:</strong> no testing appointments.</li>
<li><strong>12 July 2027:</strong> testing resumes on the new platform, with changes to the user interface.</li>
<li><strong>13 July 2027:</strong> the last score release on the old schedule, for Core exam files received by 30 June 2027.</li>
</ul>
<p>Until June 2027, the AICPA still describes Core sections as available throughout the year, with rolling score releases. Discipline sections are administered in the first month of each quarter. From 12 July 2027 the AICPA publishes fixed testing windows. Dates: <a href="/blog/us-cpa-exam-dates-score-release-2027">2027 exam dates and score releases</a> and <a href="/cpa-score-release-dates">the score-release finder</a>.</p>
<p>The AICPA says the platform change will not affect Blueprint content. A sample test for the updated interface is planned for spring 2027; access details were not published as of 21 December 2026. See <a href="/blog/cpa-exam-new-platform-sample-test-2027">the new platform sample test</a>.</p>

<h2>4. Slower score releases for a year</h2>
<p>Because a new interface can change how questions perform, the AICPA needs to recalibrate questions using responses from the new platform. For 12 months after launch, Core sections get one score release per testing window. For example, Core exams taken between 12 July and 30 September 2027 have a target release of 19 October 2027. A Core candidate who sits in late June can still be on the 13 July 2027 release if the AICPA receives the file by 30 June. The same section sat on 12 July waits until about 19 October. See <a href="/blog/2027-cpa-score-release-retake-timing">2027 score waits and retakes</a>.</p>
<p>This matters for your 30-month credit window: a later score release means a later start to the clock in some boards, but also a longer wait before you know whether to plan a retake. Check how your board measures the window before you split sections across June and July.</p>

<h2>5. More 120-hour licensure pathways</h2>
<p>Most jurisdictions have passed laws allowing licensure with a bachelor's degree (usually 120 semester hours) plus two years of experience, as an alternative to 150 hours plus one year. According to NASBA's list, New York's pathway took effect on 21 November 2026, Arizona's on 31 December 2026, and California, Colorado, Illinois and Indiana's on 1 January 2027. Track every state on our <a href="/cpa-licensure-pathways">120 vs 150 by state</a> page.</p>
<p>The exam itself is the same whichever pathway you use, and the pathway concerns the license, not exam eligibility. A 120-hour license pathway does not, by itself, make a three-year B.Com enough to sit.</p>

<h2>How Indian candidates should prepare</h2>
<ol>
<li><strong>Sitting from January 2027:</strong> switch to 2027 Blueprints. For AUD, practice evidence questions where the schedule or analysis was generated by software or an AI tool. The test is still relevance and reliability.</li>
<li><strong>REG:</strong> the revised capital-gain task now names investments such as stocks, bonds and digital assets. Practice classifying those gains as long-term or short-term.</li>
<li><strong>ISC:</strong> spend less time on blockchain control design. Know what a blockchain is and how it connects to accounting systems.</li>
<li><strong>BAR:</strong> know the difference between an OPEB liability for a plan with a trust and a plan without one.</li>
<li><strong>FAR and TCP:</strong> FAR's change is a governmental reference; TCP has no Blueprint revision. Keep studying the existing task list.</li>
<li><strong>Calendar:</strong> if you can be ready, a Core sitting by late June 2027 stays on the faster score schedule. Do not book 1–11 July. After 12 July, expect one score per window.</li>
<li><strong>India logistics:</strong> NTS, $460 India fee, 24-hour wait, then Prometric. Passport required. See <a href="/cpa-exam-centres-india">centers in India</a>.</li>
<li><strong>Education:</strong> do not count CA/ICAI coursework toward US CPA credits. NASBA's New York page states that CA coursework is professional training and is not accepted. See <a href="/blog/does-indian-ca-count-for-cpa-credits">whether your CA counts for CPA credits</a>.</li>
</ol>
<p>Build the year around work peaks with <a href="/blog/us-cpa-2027-study-plan-working-professionals-india">the 2027 study plan</a>, and start from <a href="/blog/how-to-do-us-cpa-in-2027-indian-candidates">the 2027 roadmap</a> if you have not yet applied.</p>

<h2>Frequently asked questions</h2>
<h3>Do the 2027 Blueprints change the exam format?</h3>
<p>The AICPA summary of revisions does not change the Core-plus-Discipline structure, section length, or the mix of multiple-choice questions and task-based simulations. It revises selected tasks and references. Confirm item counts on the current Blueprint for your section.</p>
<h3>Is TCP changing in 2027?</h3>
<p>The AICPA summary says there are no revisions to the TCP section in the Blueprints effective 1 January 2027. Tax law can still become testable under the AICPA's pronouncement policy, so check current REG and TCP material.</p>
<h3>Will the July 2027 platform change the syllabus?</h3>
<p>The AICPA describes a new delivery platform and user interface, a testing blackout, and a slower score schedule. It does not announce a syllabus rewrite. Practice the official sample tests, including the spring 2027 sample once it is published.</p>
<h3>Can I still take FAR, AUD or REG in any month in 2027?</h3>
<p>Through June 2027, the AICPA still describes Core testing as continuous, with rolling scores. From 12 July 2027 the AICPA publishes Core testing windows. There is no testing from 1 to 11 July 2027. Always confirm on the AICPA score-release page before you book.</p>
<h3>Do 120-hour license laws change exam eligibility?</h3>
<p>No. Pathway laws concern licensure. Each board still sets the education needed to sit. Get an evaluation before you assume a new license route lets you skip credits.</p>

${sources([
  ["AICPA & CIMA: What is tested on the CPA Exam (Blueprints)", AICPA_BLUEPRINTS],
  ["AICPA: Summary of revisions to the CPA Exam Blueprints, effective 1 January 2027", "https://assets.ctfassets.net/rb9cdnjh59cm/5CsrSRU2mFGsmWEo9FqwLy/83e5ec97beab5daff376dba518589e75/Summary_of_Changes_to_the_Exam_Blueprints_effective_01012027.pdf"],
  ["AICPA & CIMA: CPA Exam user interface changes coming in 2027", "https://www.aicpa-cima.com/professional-insights/article/cpa-exam-user-interface-changes-coming-in-2027"],
  ["AICPA & CIMA: Find out when you'll get your CPA Exam score", "https://www.aicpa-cima.com/resources/article/find-out-when-youll-get-your-cpa-exam-score"],
  ["NASBA: CPA licensure pathways", NASBA_PATHWAYS],
  ["NASBA: New York CPA Exam requirements", "https://nasba.org/exams/cpaexam/new-york/"],
])}
`,
  },
  {
    slug: "pcaob-qc-1000-quality-control-explained",
    title: "PCAOB QC 1000 Explained: The New Quality Control Standard for Audit Firms",
    category: "Auditing",
    excerpt:
      "QC 1000 replaces the PCAOB's old quality control standards with a risk-based system every registered firm must design, run and evaluate each year. What it requires, in plain English.",
    crux: [
      "What it is: The PCAOB's standard for an audit firm's system of quality control, replacing the older QC sections.",
      "Approach: Risk-based. Firms set quality objectives, identify risks to them and design responses.",
      "Eight components: Governance and leadership, ethics and independence, acceptance and continuance, engagement performance, resources, information and communication, monitoring and remediation, and the risk assessment process.",
      "Annual evaluation: Firms must evaluate their system each year and report it to the PCAOB on a new form.",
      "Timing: The SEC approved targeted amendments in November 2026; firms are preparing for the standard's effective date.",
    ],
    content: `
<p>Quality control is what an audit firm does to make sure every engagement is done properly, not just the one a reviewer happens to inspect. The Public Company Accounting Oversight Board (PCAOB), which regulates auditors of US public companies, has replaced its decades-old quality control standards with <strong>QC 1000, A Firm's System of Quality Control</strong>.</p>

<h2>Why a new standard?</h2>
<p>The PCAOB's previous quality control standards were inherited from the AICPA in 2003. QC 1000 moves to a risk-based model, similar in approach to the AICPA's SQMS No. 1 and the IAASB's ISQM 1, so that firms design their system around the specific risks to audit quality they face.</p>

<h2>How the system works</h2>
<ol>
<li><strong>Set quality objectives</strong>: what the firm must achieve, for example that engagement teams are independent.</li>
<li><strong>Identify and assess quality risks</strong>: what could stop the firm achieving each objective.</li>
<li><strong>Design and implement responses</strong>: policies and procedures that address those risks.</li>
<li><strong>Monitor and remediate</strong>: test whether the responses work, find deficiencies and fix their root causes.</li>
<li><strong>Evaluate annually</strong>: conclude each year whether the system gives reasonable assurance that its objectives are met.</li>
</ol>

<h2>The eight components</h2>
<table>
<thead><tr><th>Component</th><th>What it covers</th></tr></thead>
<tbody>
<tr><td>Risk assessment process</td><td>Setting objectives and identifying risks to them</td></tr>
<tr><td>Governance and leadership</td><td>Tone at the top, accountability, firm culture</td></tr>
<tr><td>Ethics and independence</td><td>Compliance with independence and ethical requirements</td></tr>
<tr><td>Acceptance and continuance</td><td>Which clients and engagements the firm takes on or keeps</td></tr>
<tr><td>Engagement performance</td><td>Direction, supervision, review and consultation on audits</td></tr>
<tr><td>Resources</td><td>People, technology and intellectual resources, including those from outside the firm</td></tr>
<tr><td>Information and communication</td><td>Getting the right information to the right people</td></tr>
<tr><td>Monitoring and remediation</td><td>Finding deficiencies and fixing them</td></tr>
</tbody>
</table>

<h2>What changed in November 2026</h2>
<p>On 2 November 2026 the SEC issued an order (Release No. 34-106791) approving targeted amendments to QC 1000 and related rules and forms, following a PCAOB proposal responding to implementation questions. Read the order on the SEC's site for the detail of each amendment.</p>

<h2>How it is tested on the CPA exam</h2>
<p>Quality control appears in AUD's first area (ethics, professional responsibilities and general principles). Expect questions on the risk-based approach, the components, and the difference between firm-level quality management and engagement-level quality review. New standards become testable some time after their effective date, so check the AICPA's policy on new pronouncements for your exam date. Practice with our <a href="/cpa/aud">AUD topics</a> and <a href="/cpa/aud/simulations">AUD simulations</a>.</p>

${sources([
  ["SEC: Order granting approval of amendments to QC 1000 (Release No. 34-106791, 2 November 2026)", "https://www.sec.gov/files/rules/pcaob/2026/34-106791.pdf"],
  ["SEC: PCAOB rulemaking", "https://www.sec.gov/rules-regulations/public-company-accounting-oversight-board-rulemaking"],
  ["PCAOB: Auditing standards", "https://pcaobus.org/oversight/standards/auditing-standards"],
])}
`,
  },
];

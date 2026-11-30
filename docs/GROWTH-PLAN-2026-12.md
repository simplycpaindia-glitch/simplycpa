# SimplyCPA growth plan: December 2026 onward

Prepared 29 November 2026. Builds on `docs/STRATEGY-2026-11.md` (most of its 90-day list is done).
Goal: move from a niche "US CPA for Indians" site to a free accounting-and-CPA library that
also pulls US students, career changers and working accountants, without losing what makes
it trustworthy (free, sourced, no upsell).

What I could and could not check:

- **Not available:** Search Console, analytics, or any keyword-volume tool. Keyword priorities
  below are judged by intent and by what competitors rank for, not by measured volume. The one
  volume figure found (a public keyword tool) put "cpa eligibility" at about 1,000 US searches a
  month, and eligibility/requirements variants were the strongest signal.
- **Not readable:** Reddit and LinkedIn block automated reading. Section 2 is from search
  summaries of those communities and from what review-course blogs say candidates ask. Paste a
  few top r/CPA threads in a later session and I will turn them into posts and FAQs.

---

## 1. The three things that matter most

1. **The domain.** `simplycpa.in` is an Indian country-code domain. Google treats `.in` as
   aimed at India, so even perfect US content starts behind. Every other step in this plan
   helps, but this one sets the ceiling for US traffic.
   - Free option (now): keep `.in`, write US-intent content anyway, earn US links (section 5).
     India traffic keeps growing; US traffic grows slowly.
   - Best option (costs about $10–12 a year, so an exception to the free-only rule, or wait
     for Aug 2027): register a `.com` (or `.org`), make it the main domain on Netlify, 301
     every `.in` URL to the same path on the new domain, and add the new property in Search
     Console with the Change of Address tool. Netlify domain aliases and redirects are free.
     Do this early: the longer you wait, the more links point at the old domain.
2. **Search Console and Bing Webmaster Tools** (both free). Without them every decision here
   is a guess. Verify the www property, submit `sitemap.xml`, and check "Pages → Not indexed"
   weekly. Bing also feeds ChatGPT search and Copilot, and IndexNow (already set up) pings it.
3. **Breadth with the same quality bar.** The CPA exam alone is a small market. Accounting
   fundamentals, accounting careers, tax-season explainers and free calculators are each
   bigger than "CPA for Indians", and every one of them leads naturally back to the CPA pages.

---

## 2. What the communities are asking (Reddit, LinkedIn, Quora, YouTube)

From search summaries of r/CPA and r/Accounting, Quora, LinkedIn creator lists and review-
course FAQ pages:

| Theme | Typical question | We have | Gap to fill |
|---|---|---|---|
| Section order and difficulty | "FAR first?", "Is BAR harder than FAR?" | Section order planner, how-hard post | BAR vs FAR head-to-head; "FAR in 8 weeks" plan |
| Study volume | "How many MCQs before FAR?", "How many hours?" | Hours post | Benchmarks table per section (MCQs, sims, hours) |
| Score anxiety | "Scored 72, retake strategy", "score release delay" | Retake post, score dates | "What your score means" (scaled 75 explained) |
| Licensing changes | "Does my state have the 120-hour pathway?" | Pathways tracker | US-student explainer of the three pathways (written in this batch) |
| Non-accounting majors | "Can I become a CPA with a finance/ business degree?" | One post | Credit-planning post for US students |
| Careers and pay | "Big 4 vs industry", "Is accounting dying with AI?" | India-focused career posts | US career path, AI and accounting jobs (written in this batch) |
| Tax season | "What changed for 2025 returns?" (no tax on tips/overtime, SALT) | REG/TCP topic pages | Plain-English OBBBA guide citing IRS (written in this batch) |
| Fundamentals | "Debits and credits finally explained" | Concept posts at CPA level | Beginner accounting cluster (started in this batch) |

**What performs on LinkedIn** (vendor research, treat as hypotheses): myth-busting posts,
"common mistakes" posts, 6–10 slide carousels on one topic, and posts from a personal profile
rather than a company page. Tax content does noticeably better January–April.

**How to use the communities without getting banned:**

- Reddit (r/CPA, r/Accounting, r/accountingstudents, r/IndiaCareers): answer questions in full
  in the comment itself; link only when a page genuinely answers more (a calculator, a
  tracker). One link-free helpful comment a day for a month before ever linking. Never post
  the site as a submission. r/CPA bans selling; free is fine but self-promotion still annoys.
- LinkedIn (owner's personal profile): three posts a week. Monday: one concept carousel from a
  quick sheet. Wednesday: a myth or mistake ("No, 75 does not mean 75%"). Friday: a Pulse
  summary. Put the link in the first comment, not the post.
- Quora: answer eligibility and cost questions for Indian candidates (Quora ranks very well in
  India). Each answer ends with one relevant tool link.
- YouTube Shorts / Instagram Reels (free): 30-second "one concept" clips read off a quick
  sheet. Low effort, and short video now appears in Google results.
- Telegram/WhatsApp groups (India): share Question of the Day daily. This builds the habit loop.
- Discord: the existing r/CPA-adjacent Discord servers; same rules as Reddit.

---

## 3. What other sites do that we can copy

| Site | What drives its traffic | What we take |
|---|---|---|
| AccountingCoach | Hundreds of beginner explanations, Q&A pages, quizzes, a paid PRO layer | A beginner "Accounting Basics" cluster; short Q&A pages; quizzes per concept |
| Investopedia | A term page for everything, heavy internal linking, "key takeaways" box | Our 973-term glossary already copies this. Add a "key takeaways" line and links from every article to terms |
| NerdWallet / Bankrate | Calculators, and programmatic pages (one per state) | Accounting calculators (built in this batch); per-state CPA requirement pages from the pathways data |
| Khan Academy / Duolingo | Habit loops: streaks, daily lesson, progress | Question of the Day streak exists; add a "daily 5" and a weekly email later |
| Quizlet | Flashcards indexed per topic | Flashcard mode from quick sheets (later deploy) |
| Wall Street Prep / Corporate Finance Institute | Free Excel and modelling guides that rank well, then a course | Excel-for-accountants cluster (one post exists) |
| Ahrefs free tools | Each free tool targets one search ("bond amortization calculator") | One calculator per searched task, each with a written explanation under it |
| Another71 / This Way To CPA | Forum and official checklists | Our study wall; state checklists |

The common recipe: **one page per question people search, a tool wherever a calculation is
involved, a glossary term behind every piece of jargon, internal links everywhere, and a reason
to come back daily.** We already have the last three; this plan adds breadth and tools.

---

## 4. Keyword clusters to own (US and India)

One URL per intent. Before writing, check this table so two pages never compete.

| Cluster | Example searches | Owner URL | Status |
|---|---|---|---|
| Calculators | bond amortization schedule calculator, depreciation calculator, lease liability calculator, NPV IRR calculator, break-even calculator, financial ratio calculator | `/tools/<calculator>` | **Built in this batch** |
| CPA credit window | cpa 30 month rule calculator | `/tools/cpa-credit-window-calculator` | **Built in this batch** |
| Accounting basics | debits and credits, journal entries examples, adjusting entries, trial balance, accounting equation, closing entries, bank reconciliation | `/blog/<post>` (new "Accounting Basics" category) | **7 posts in this batch**; more in later deploys |
| US careers | how long to become a CPA, CPA salary US, Big 4 vs industry, accounting and AI | `/blog/<post>` | **3 posts in this batch** |
| US licensing | 120 hour CPA pathway, CPA requirements by state, CPA without accounting degree | `/cpa-licensure-pathways`, `/blog/cpa-three-licensure-pathways-explained` | **Post in this batch**; state pages later |
| Tax season | one big beautiful bill tax changes, no tax on tips, standard deduction 2026 | `/blog/one-big-beautiful-bill-tax-changes-explained` | **Post in this batch** |
| Other exams | EA exam, CMA exam guide, CIA exam | `/blog/<post>` | EA vs CPA exists; CMA and EA guides later |
| India | us cpa in india, cpa after bcom, cpa fees in rupees | Existing pages | Keep updating |

---

## 5. Links (the factor we have least of)

All free:

1. **Calculators earn links.** Accounting professors and student societies link to free tools.
   Email ten university accounting clubs (US and India) a short note listing the calculators,
   simulators and the question bank. No ask beyond "if it helps your members".
2. **Beta Alpha Psi chapters, ICAI student branches, commerce colleges:** offer the mock exams
   free for their members. Their resources pages are high-authority links.
3. **Original data:** each quarter, publish "CPA pass rates, explained" with our own chart from
   AICPA data. Data pages get cited by bloggers and journalists.
4. **HARO-style requests** (Qwoted and Featured are free tiers): answer journalist questions
   about the CPA exam and accounting careers.
5. **Resource lists:** suggest the site for "awesome accounting" lists on GitHub and for the
   free-resource lists that subreddit wikis link. Skip paid directories and Google Business
   Profile (there is no office).

---

## 6. Technical and on-page checklist

Done already: canonical www host, sitemap with real dates, RSS, IndexNow, Article,
Breadcrumb, NewsArticle and FAQ structured data, OG images, static pages.

In this batch:

- [x] Six accounting calculators plus the 30-month window calculator, each with explanation text, worked examples, breadcrumb and `WebApplication` structured data.
- [x] New "Calculators" group on `/tools`; new tools enter the sitemap automatically.
- [x] New "Accounting Basics" category with description and "use this next" links.
- [x] Default Open Graph locale changed from `en_IN` to `en_US` with `en_IN` as an alternate, so shares and previews do not label the site India-only.

Next deploys:

- [x] Per-state CPA requirement pages for all 55 jurisdictions (deploy 2). 19 boards whose NASBA page lists nothing are noindex until their own sites are read.
- [ ] Rewrite titles and descriptions of pages that get impressions but few clicks (needs Search Console).
- [ ] Glossary auto-linking: first mention of a glossary term in an article links to its page.
- [ ] Core Web Vitals: check the field data in Search Console once it has 28 days of data.

---

## 7. The 14 deploys before 3 December

The Netlify cycle resets on the 3rd/4th. Each push to `main` costs 15 of 300 credits. Plan:

| # | Contents | Status |
|---|---|---|
| 1 | **This batch**: growth plan, 7 calculators, Calculators group, Accounting Basics category, 12 new articles, OG locale | Live (pushed 29 Nov) |
| 2 | **Per-state CPA requirement pages**: all 55 jurisdictions at `/state-boards/<state>`, 27 new full pages read from NASBA, 19 board-direct pages (noindex), an all-jurisdictions table on `/state-boards`, menus renamed "CPA Requirements by State" | Live (pushed 29 Nov) |
| 2b | **Board websites read**: California, Illinois, Virginia, North Carolina, Nevada, North Dakota, South Dakota and Kentucky promoted to full, indexable pages (44 of 55 now full). Still short and noindex: Texas, Arizona, Idaho, Mississippi, Oklahoma, West Virginia (sites refused automated reading), Alabama, Arkansas, Wyoming, U.S. Virgin Islands (fees only or outdated), Northern Mariana Islands (not accepting applicants). Owner can paste the Texas and Arizona board pages to finish them | Live (pushed 29 Nov) |
| 3 | **Accounting Basics part 2**: accounting cycle, T-accounts, chart of accounts, AR vs AP, inventory entries (perpetual vs periodic), payroll entries, accruals vs deferrals, how the statements connect; all linked from the beginner overview | Live (pushed 29 Nov) |
| 4 | **Careers part 2**: accountant salary (BLS data), what a staff accountant does, accounting interview questions, internships guide, CMA exam guide (IMA sources), enrolled agent exam guide (IRS sources) | Live (pushed 30 Nov) |
| 5 | **Exam guides**: BAR vs FAR, CIA exam guide (IIA sources), "Is the CPA worth it?" for US readers. (A score explainer was dropped: the existing passing-score article already covers it.) | Live (pushed 30 Nov) |
| 6 | **Tax-season pack** (2026 returns, filed 2027): 2026 brackets and standard deduction, 2027 filing deadlines, Form W-4 (2026 version), 1099 vs W-2 with the new $2,000 1099-NEC and $20,000/200 1099-K thresholds. All IRS sources. Update the figures each autumn rather than writing new posts | In the final batch (30 Nov) |
| 7 | **Glossary links and flashcards**: first mention of glossary terms in every article links to the term page (about 400 links across 104 articles; multi-word terms only, never in headings, summaries or sources). Flashcards from the glossary, one deck per section, at `/glossary/flashcards` | In the final batch (30 Nov) |
| 8 | **Five more calculators**: loan amortization, basic and diluted EPS, FIFO/LIFO/weighted average, present and future value, cash conversion cycle (12 calculators in total). Plus a home-page band for the beginner series and calculators, menu and footer links, and a site search box for Google (SearchAction) | In the final batch (30 Nov) |
| 9 | **Pulse**: IRS interest rates for Q1 2027, FIRE retired in favour of IRIS for information returns, the 24 November Core score release. Not run (couldn't read at source): New York's NTS extension, the SEC order approving QC 1000 amendments | In the final batch (30 Nov) |
| 10–14 | Not used: deploys 6–9 went out together as one push to save credits. Keep the remaining credits for urgent fixes until the cycle resets | |

Push a deploy only when its whole row is ready. If a row slips, merge it into the next one
rather than deploying half.

---

### Owner to-do after the 30 November deploy

1. Google Search Console: resubmit `sitemap.xml`, then use URL Inspection → Request indexing on the five most important new pages (the beginner guide, `/state-boards`, `/tools`, `/glossary/flashcards`, `/blog/tax-brackets-2026`).
2. Bing Webmaster Tools: add the site and import from Search Console (free, two minutes).
3. Paste the exam-requirements text from the Texas (tsbpa.texas.gov) and Arizona board sites so those pages can become full pages.
4. Start the LinkedIn rhythm in section 2: the calculators and flashcards make good first posts.
5. Decide on the `.com` domain (section 1).

## 8. Weekly rhythm after December

| Day | Task | Time |
|---|---|---|
| Mon | Search Console: queries with impressions but low clicks → rewrite those titles and descriptions | 30 min |
| Tue | One new article from the cluster table | 1–2 h with Claude |
| Wed | LinkedIn post, five Reddit/Quora answers | 45 min |
| Thu | One new calculator or tool improvement | 1–2 h |
| Fri | Pulse stories; LinkedIn post | 1 h |
| Sat | `docs/SATURDAY-CHECKLIST.md`; batch everything into one deploy | 30 min |

Measure monthly: impressions, clicks, pages indexed, top 20 queries, and the share of clicks
from the US. Expect 3–6 months before new US content ranks; tools and long-tail basics move
first.

Sources consulted for this plan (research only, not linked from the site):
Ahrefs, "The free tools SEO strategy" and "8 websites driving traffic using calculators";
Bloomberg Law and CFO Dive on 120-hour pathways and AI in accounting; AICPA "State policy
trends shaping accounting in 2026"; public keyword-tool data for "cpa eligibility".

export type BlogToolCta = {
  href: string;
  label: string;
  blurb: string;
  tool: string;
};

const FAR: BlogToolCta = {
  href: "/cpa/far",
  label: "Practice FAR",
  blurb: "Work FAR notes, questions and simulations on the topic you just read.",
  tool: "far_practice",
};
const AUD: BlogToolCta = {
  href: "/cpa/aud",
  label: "Practice AUD",
  blurb: "Drill AUD questions on assertions, evidence and the rest of the audit.",
  tool: "aud_practice",
};
const REG: BlogToolCta = {
  href: "/cpa/reg",
  label: "Practice REG",
  blurb: "Practice REG tax and business-law questions after this article.",
  tool: "reg_practice",
};
const SCORES: BlogToolCta = {
  href: "/cpa-score-release-dates",
  label: "Find your score release date",
  blurb: "Enter a section and test date to see the AICPA target release.",
  tool: "score_release_finder",
};
const PLANNER: BlogToolCta = {
  href: "/tools",
  label: "Open the study tools",
  blurb: "Build a study plan, countdown or section order from the tools hub.",
  tool: "tools_hub",
};
const FEES: BlogToolCta = {
  href: "/us-cpa-fees-in-inr",
  label: "See CPA fees in INR",
  blurb: "The India exam-cost hub, with every fee in dollars and rupees.",
  tool: "fees_in_inr",
};
const ELIGIBILITY: BlogToolCta = {
  href: "/tools/cpa-eligibility-navigator",
  label: "Check eligibility",
  blurb: "See roughly where your education stands against 120 and 150 hours.",
  tool: "eligibility_navigator",
};
const SIMS: BlogToolCta = {
  href: "/free-cpa-simulators",
  label: "Try free CPA simulators",
  blurb: "Sit an exam-style task-based simulation and get it graded instantly.",
  tool: "free_simulators",
};

/** Pick the interactive tool that best matches a blog article's slug, title and category. */
export function blogToolCta(post: { slug: string; title: string; category: string }): BlogToolCta {
  const hay = `${post.slug} ${post.title} ${post.category}`.toLowerCase();

  if (/\b(fees?|cost|inr|rupees?|nts)\b/.test(hay)) return FEES;
  if (/eligib|state boards?|licen[cs]e|120-hour|150-hour|credit hours?/.test(hay)) return ELIGIBILITY;
  if (/score release|exam dates?|study plans?|study planner|countdown/.test(hay)) {
    return /study plan|planner/.test(hay) ? PLANNER : SCORES;
  }
  if (/\b(aud|audit|auditing|assertions?|subsequent events?)\b/.test(hay) || post.category === "Auditing") return AUD;
  if (/\b(reg|tax|taxation|business law)\b/.test(hay) || post.category === "Tax") return REG;
  if (
    /\b(far|leases?|materiality|gaap|accounting)\b/.test(hay) ||
    post.category === "Accounting Basics" ||
    post.category === "Concepts Explained"
  ) {
    return FAR;
  }
  return SIMS;
}

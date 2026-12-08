import Link from "next/link";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Study",
    links: [
      { label: "FAR", href: "/cpa/far" },
      { label: "AUD", href: "/cpa/aud" },
      { label: "REG", href: "/cpa/reg" },
      { label: "Disciplines", href: "/cpa" },
    ],
  },
  {
    title: "Practice",
    links: [
      { label: "Free Simulators", href: "/free-cpa-simulators" },
      { label: "Practice Questions", href: "/cpa-practice-questions" },
      { label: "Question of the Day", href: "/question-of-the-day" },
      { label: "Full Mock Exams", href: "/mock-exam" },
      { label: "Weekly Mini-Mocks", href: "/mini-mock" },
      { label: "Readiness Check", href: "/tools/cpa-readiness-check" },
      { label: "Quick Sheets", href: "/quick-sheets" },
      { label: "Flashcards", href: "/glossary/flashcards" },
      { label: "Study Wall", href: "/what-i-studied" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Start Here", href: "/start-here" },
      { label: "CPA for Indians", href: "/indian-candidates" },
      { label: "CPA Requirements by State", href: "/state-boards" },
      { label: "CPA Fees in INR", href: "/us-cpa-fees-in-inr" },
      { label: "Exam Centers in India", href: "/cpa-exam-centres-india" },
      { label: "Eligibility for Indians", href: "/us-cpa-eligibility-for-indian-students" },
      { label: "CA vs CPA", href: "/ca-vs-cpa" },
      { label: "US CPA Salary", href: "/us-cpa-salary-in-india" },
      { label: "CPA Jobs in the USA", href: "/us-cpa-jobs-in-usa-for-indians" },
      { label: "Articles", href: "/blog" },
      { label: "The CPA Pulse", href: "/pulse" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "All Tools", href: "/tools" },
      { label: "Eligibility Navigator", href: "/tools/cpa-eligibility-navigator" },
      { label: "Discipline Selector", href: "/tools/cpa-discipline-selector" },
      { label: "Study Planner", href: "/study-planner" },
      { label: "Exam Countdown", href: "/tools/cpa-exam-countdown" },
      { label: "Fee Estimator", href: "/fees" },
      { label: "Accounting Calculators", href: "/tools#calculate" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Accounting Basics", href: "/blog/accounting-for-beginners-complete-guide" },
      { label: "CPA Glossary", href: "/glossary" },
      { label: "FAQs", href: "/faq" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Free CPA Resources", href: "/free-cpa-resources" },
      { label: "Pass Rates", href: "/cpa-exam-pass-rates" },
      { label: "Score Release Dates", href: "/cpa-score-release-dates" },
      { label: "120 vs 150 by State", href: "/cpa-licensure-pathways" },
      { label: "FASB ASU Tracker", href: "/fasb-asu-updates" },
      { label: "Official Sources", href: "/sources" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Editorial Standards", href: "/editorial-standards" },
      { label: "Changelog", href: "/changelog" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-paper-50/10 bg-ink-950 text-paper-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-paper-50/50">
                {col.title}
              </p>
              <ul className="flex flex-col lg:gap-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={false} className="inline-flex min-h-11 items-center text-sm text-paper-50/80 hover:text-paper-50 lg:min-h-0">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-paper-50/10 pt-8">
          <p className="font-display text-lg mb-2">
            Simply<span className="text-gold-400">CPA</span>
          </p>
          <p className="max-w-3xl text-xs leading-relaxed text-paper-50/50">
            SimplyCPA is an independent educational resource and is not affiliated with or
            endorsed by AICPA, NASBA, Prometric, or any State Board of Accountancy unless
            explicitly stated. CPA Exam eligibility, fees, deadlines, and licensing requirements
            can change — always verify current details with the relevant official authority
            before making decisions based on this content. Nothing on this site is personalized
            investment, financial, tax, or legal advice, and no outcome (including exam success)
            is guaranteed.
          </p>
          <p className="mt-4 text-xs text-paper-50/40">
            © {new Date().getFullYear()} SimplyCPA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

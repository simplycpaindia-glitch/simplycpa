import Link from "next/link";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Study",
    links: [
      { label: "Start Here", href: "/start-here" },
      { label: "FAR", href: "/cpa/far" },
      { label: "AUD", href: "/cpa/aud" },
      { label: "REG", href: "/cpa/reg" },
      { label: "BAR", href: "/cpa/bar" },
      { label: "ISC", href: "/cpa/isc" },
      { label: "TCP", href: "/cpa/tcp" },
      { label: "All sections", href: "/cpa" },
      { label: "Quick Sheets", href: "/quick-sheets" },
    ],
  },
  {
    title: "Practice",
    links: [
      { label: "Free Simulators", href: "/free-cpa-simulators" },
      { label: "Practice Questions", href: "/cpa-practice-questions" },
      { label: "Question of the Day", href: "/question-of-the-day" },
      { label: "Exam Simulators", href: "/exam-simulator" },
      { label: "Full Mock Exams", href: "/mock-exam" },
      { label: "Weekly Mini-Mocks", href: "/mini-mock" },
      { label: "Readiness Check", href: "/tools/cpa-readiness-check" },
      { label: "Flashcards", href: "/glossary/flashcards" },
      { label: "Study Wall", href: "/what-i-studied" },
    ],
  },
  {
    title: "India",
    links: [
      { label: "CPA for Indians", href: "/indian-candidates" },
      { label: "CPA Requirements by State", href: "/state-boards" },
      { label: "CPA Fees in INR", href: "/us-cpa-fees-in-inr" },
      { label: "Exam Centers in India", href: "/cpa-exam-centres-india" },
      { label: "Eligibility for Indians", href: "/us-cpa-eligibility-for-indian-students" },
      { label: "CA vs CPA", href: "/ca-vs-cpa" },
      { label: "US CPA Salary", href: "/us-cpa-salary-in-india" },
      { label: "CPA Jobs in the USA", href: "/us-cpa-jobs-in-usa-for-indians" },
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
    title: "Blog",
    links: [
      { label: "Articles", href: "/blog" },
      { label: "The CPA Pulse", href: "/pulse" },
      { label: "Accounting Basics", href: "/blog/accounting-for-beginners-complete-guide" },
      { label: "CPA Glossary", href: "/glossary" },
      { label: "FAQs", href: "/faq" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Free CPA Resources", href: "/free-cpa-resources" },
      { label: "Pass Rates", href: "/cpa-exam-pass-rates" },
      { label: "Score Release Dates", href: "/cpa-score-release-dates" },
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
    <footer className="site-footer mt-24 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl tracking-tight">
              Simply<span className="text-gold-400">CPA</span>
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--footer-muted)]">
              Free US CPA study notes, practice questions and India-specific tools. Independent, sourced, and written for candidates in India.
            </p>
          </div>
          <Link
            href="/start-here"
            className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 text-sm font-medium text-[var(--footer-fg)] hover:bg-white/10"
          >
            Start here
          </Link>
        </div>

        <nav aria-label="Footer">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--footer-fg)]">{col.title}</p>
                <ul className="flex flex-col lg:gap-1">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false} className="inline-flex min-h-11 items-center text-sm text-[var(--footer-muted)] hover:text-[var(--footer-fg)]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-[var(--footer-muted)]">
            SimplyCPA is an independent educational resource and is not affiliated with or
            endorsed by AICPA, NASBA, Prometric, or any State Board of Accountancy unless
            explicitly stated. CPA Exam eligibility, fees, deadlines, and licensing requirements
            can change — always verify current details with the relevant official authority
            before making decisions based on this content. Nothing on this site is personalized
            investment, financial, tax, or legal advice, and no outcome (including exam success)
            is guaranteed.
          </p>
          <p className="mt-4 text-xs text-[var(--footer-muted)]">
            © {new Date().getFullYear()} SimplyCPA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

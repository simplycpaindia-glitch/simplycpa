import Link from "next/link";

/** Deploy-time links from an existing page to a new article. */
const RELATED: Record<string, { href: string; label: string }[]> = {
  "/cpa/aud/simulations/vouching-and-tracing": [{ href: "/blog/vouching-vs-tracing", label: "Vouching vs tracing" }],
  "/cpa/aud/written-representations-and-completing-the-audit": [
    { href: "/blog/management-representation-letter", label: "Management representation letter" },
  ],
  "/cpa/isc/incident-response": [{ href: "/blog/incident-response-phases-cpa-isc", label: "Incident response phases" }],
  "/cpa/far/inventory": [{ href: "/blog/lower-of-cost-and-net-realizable-value", label: "Lower of cost and net realizable value" }],
  "/cpa/far/simulations/lower-of-cost-and-nrv": [
    { href: "/blog/lower-of-cost-and-net-realizable-value", label: "Lower of cost and net realizable value" },
  ],
  "/cpa/far/current-liabilities-contingencies-and-commitments": [
    { href: "/blog/loss-contingencies-probable-reasonably-possible-remote", label: "Loss contingencies" },
  ],
  "/cpa/far/simulations/loss-contingencies": [
    { href: "/blog/loss-contingencies-probable-reasonably-possible-remote", label: "Loss contingencies" },
  ],
  "/quick-sheets": [{ href: "/blog/cpa-exam-formula-sheet", label: "CPA exam formula sheet" }],
  "/quick-sheets/far/leases": [{ href: "/blog/cpa-exam-formula-sheet", label: "CPA exam formula sheet" }],
  "/quick-sheets/far/equity-and-earnings-per-share": [{ href: "/blog/cpa-exam-formula-sheet", label: "CPA exam formula sheet" }],
  "/tools/eps-calculator": [{ href: "/blog/cpa-exam-formula-sheet", label: "CPA exam formula sheet" }],
  "/tools/lease-liability-calculator": [{ href: "/blog/cpa-exam-formula-sheet", label: "CPA exam formula sheet" }],
  "/tools/bond-amortization-calculator": [{ href: "/blog/cpa-exam-formula-sheet", label: "CPA exam formula sheet" }],
  "/tools/present-value-calculator": [{ href: "/blog/cpa-exam-formula-sheet", label: "CPA exam formula sheet" }],
  "/tools/npv-irr-calculator": [{ href: "/blog/cpa-exam-formula-sheet", label: "CPA exam formula sheet" }],
  "/cpa/tcp/entity-choice-and-structuring": [
    { href: "/blog/choosing-an-entity-c-corp-s-corp-partnership-llc", label: "Choosing an entity" },
  ],
  "/free-cpa-resources": [{ href: "/blog/free-cpa-study-material", label: "How to use free CPA study material" }],
  "/blog/cybersecurity-risks-controls-cpa-isc": [{ href: "/blog/incident-response-phases-cpa-isc", label: "Incident response phases" }],
  "/blog/c-corporation-taxation-taxable-income-distributions": [
    { href: "/blog/choosing-an-entity-c-corp-s-corp-partnership-llc", label: "Choosing an entity" },
  ],
  "/roadmap": [{ href: "/blog/how-to-do-us-cpa-in-2027-indian-candidates", label: "2027 roadmap for Indian candidates" }],
  "/indian-candidates": [{ href: "/blog/how-to-do-us-cpa-in-2027-indian-candidates", label: "2027 roadmap for Indian candidates" }],
  "/start-here": [{ href: "/blog/how-to-do-us-cpa-in-2027-indian-candidates", label: "2027 roadmap for Indian candidates" }],
  "/cpa-score-release-dates": [{ href: "/blog/us-cpa-exam-dates-score-release-2027", label: "US CPA exam dates and score release 2027" }],
  "/cpa-licensure-pathways": [{ href: "/blog/us-cpa-eligibility-licensure-pathways-2027", label: "US CPA eligibility and licensure pathways in 2027" }],
  "/blog/cpa-exam-changes-2027": [
    { href: "/blog/us-cpa-exam-changes-2027-whats-new", label: "US CPA exam changes in 2027: what's new and how to prepare" },
    { href: "/blog/how-to-do-us-cpa-in-2027-indian-candidates", label: "2027 roadmap for Indian candidates" },
  ],
  "/blog/how-to-become-us-cpa-from-india-step-by-step": [
    { href: "/blog/how-to-do-us-cpa-in-2027-indian-candidates", label: "2027 roadmap for Indian candidates" },
  ],
  "/us-cpa-salary-in-india": [{ href: "/blog/us-cpa-career-scope-salary-india-2027", label: "US CPA career scope and salary in India in 2027" }],
  "/blog/tax-planning-partnerships-distributions-basis": [
    { href: "/blog/partnership-taxation-basis-contributions-distributions", label: "Partnership basis, contributions and distributions" },
  ],
};

export function RelatedReading({ path }: { path: string }) {
  const links = RELATED[path];
  if (!links?.length) return null;
  return (
    <nav aria-label="Related reading" className="mt-10 rounded-xl border border-ink-950/10 p-5">
      <p className="text-sm font-semibold text-ink-950">Related reading</p>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-gold-700 underline underline-offset-2">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

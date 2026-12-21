"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SearchLauncher } from "@/components/site/SearchLauncher";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { lockBodyScroll, trapTabKey } from "@/lib/a11y";

type SubjectLink = { slug: string; shortName: string; name: string };

export function MobileNav({
  core,
  discipline,
}: {
  core: SubjectLink[];
  discipline: SubjectLink[];
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const unlock = lockBodyScroll();
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (panel) trapTabKey(e, panel);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div className="flex items-center gap-1 lg:hidden">
      <SearchLauncher compact />
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 items-center justify-center rounded-md text-ink-950 hover:bg-ink-950/5"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      {open &&
        createPortal(
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-ink-950/10 bg-paper-50/95 px-4 py-6 backdrop-blur-xl"
        >
          <ThemeToggle withLabel className="-ml-3 mb-4" />
          <MobileSection title="Start">
            <MobileLink href="/start-here" onClick={close}>Start Here</MobileLink>
            <MobileLink href="/exam-simulator" onClick={close}>Exam Simulators</MobileLink>
            <MobileLink href="/roadmap" onClick={close}>Roadmap</MobileLink>
          </MobileSection>
          <MobileSection title="Study notes and sections">
            {core.map((s) => (
              <MobileLink key={s.slug} href={`/cpa/${s.slug}`} onClick={close}>
                {s.shortName} — {s.name}
              </MobileLink>
            ))}
            {discipline.map((s) => (
              <MobileLink key={s.slug} href={`/cpa/${s.slug}`} onClick={close}>
                {s.shortName} — {s.name}
              </MobileLink>
            ))}
            <MobileLink href="/cpa" onClick={close}>All sections</MobileLink>
            <MobileLink href="/quick-sheets" onClick={close}>Quick Sheets</MobileLink>
            <MobileLink href="/glossary" onClick={close}>CPA Glossary</MobileLink>
          </MobileSection>
          <MobileSection title="Practice and mocks">
            <MobileLink href="/exam-simulator" onClick={close}>Exam Simulators</MobileLink>
            <MobileLink href="/exam-simulator/far" onClick={close}>FAR simulator</MobileLink>
            <MobileLink href="/exam-simulator/aud" onClick={close}>AUD simulator</MobileLink>
            <MobileLink href="/exam-simulator/reg" onClick={close}>REG simulator</MobileLink>
            <MobileLink href="/exam-simulator/bar" onClick={close}>BAR simulator</MobileLink>
            <MobileLink href="/exam-simulator/isc" onClick={close}>ISC simulator</MobileLink>
            <MobileLink href="/exam-simulator/tcp" onClick={close}>TCP simulator</MobileLink>
            <MobileLink href="/free-cpa-simulators" onClick={close}>Free Simulators</MobileLink>
            <MobileLink href="/cpa-practice-questions" onClick={close}>Practice Questions</MobileLink>
            <MobileLink href="/question-of-the-day" onClick={close}>Question of the Day</MobileLink>
            <MobileLink href="/mock-exam" onClick={close}>Full Mock Exams</MobileLink>
            <MobileLink href="/mini-mock" onClick={close}>Weekly Mini-Mocks</MobileLink>
            <MobileLink href="/tools/cpa-readiness-check" onClick={close}>Readiness Check</MobileLink>
            <MobileLink href="/glossary/flashcards" onClick={close}>Flashcards</MobileLink>
          </MobileSection>
          <MobileSection title="Calculators and tools">
            <MobileLink href="/tools" onClick={close}>All tools</MobileLink>
            <MobileLink href="/tools/cpa-eligibility-navigator" onClick={close}>Eligibility Navigator</MobileLink>
            <MobileLink href="/tools/cpa-discipline-selector" onClick={close}>Discipline Selector</MobileLink>
            <MobileLink href="/fees" onClick={close}>Fee Estimator</MobileLink>
            <MobileLink href="/study-planner" onClick={close}>Study Planner</MobileLink>
            <MobileLink href="/tools/cpa-exam-countdown" onClick={close}>Exam Countdown</MobileLink>
            <MobileLink href="/tools#calculate" onClick={close}>Accounting Calculators</MobileLink>
            <MobileLink href="/cpa-score-release-dates" onClick={close}>Score Release Dates</MobileLink>
          </MobileSection>
          <MobileSection title="India and eligibility">
            <MobileLink href="/indian-candidates" onClick={close}>Eligibility, Cost and Process</MobileLink>
            <MobileLink href="/state-boards" onClick={close}>CPA Requirements by State</MobileLink>
            <MobileLink href="/us-cpa-fees-in-inr" onClick={close}>CPA Fees in INR</MobileLink>
            <MobileLink href="/cpa-exam-centres-india" onClick={close}>Exam Centers in India</MobileLink>
            <MobileLink href="/ca-vs-cpa" onClick={close}>CA vs CPA</MobileLink>
            <MobileLink href="/us-cpa-jobs-in-usa-for-indians" onClick={close}>CPA Jobs in the USA</MobileLink>
          </MobileSection>
          <MobileSection title="Blog and news">
            <MobileLink href="/blog" onClick={close}>Articles</MobileLink>
            <MobileLink href="/faq" onClick={close}>FAQs</MobileLink>
            <MobileLink href="/pulse" onClick={close}>The CPA Pulse</MobileLink>
            <MobileLink href="/cpa-exam-pass-rates" onClick={close}>Pass Rates</MobileLink>
            <MobileLink href="/free-cpa-resources" onClick={close}>Free CPA Resources</MobileLink>
          </MobileSection>

          <div className="mt-6 flex flex-col gap-2">
            <Button href="/dashboard" variant="outline" onClick={close}>
              My Progress
            </Button>
            <Button href="/start-here" variant="primary" onClick={close}>
              Start here
            </Button>
          </div>
        </div>,
          document.body,
        )}
    </div>
  );
}

function MobileSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-400">{title}</p>
      <div className="flex flex-col divide-y divide-ink-950/5 rounded-2xl border border-ink-950/10 bg-paper-100/60 px-3">{children}</div>
    </div>
  );
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link href={href} prefetch={false} onClick={onClick} className="flex min-h-11 items-center py-3 text-base font-medium text-ink-950">
      {children}
    </Link>
  );
}

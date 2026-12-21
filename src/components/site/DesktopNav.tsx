"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export type NavSubject = { slug: string; shortName: string; name: string };

export function DesktopNav({ core, discipline }: { core: NavSubject[]; discipline: NavSubject[] }) {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
      <NavLink href="/start-here">Start Here</NavLink>
      <NavLink href="/exam-simulator">Exam Simulators</NavLink>

      <NavGroup label="Study">
        <NavSection title="Core sections">
          {core.map((s) => (
            <DropdownLink key={s.slug} href={`/cpa/${s.slug}`} label={s.shortName} sub={s.name} />
          ))}
        </NavSection>
        <NavSection title="Discipline — choose one">
          {discipline.map((s) => (
            <DropdownLink key={s.slug} href={`/cpa/${s.slug}`} label={s.shortName} sub={s.name} />
          ))}
          <DropdownLink href="/cpa" label="All sections" sub="FAR, AUD, REG and the Disciplines" />
          <DropdownLink href="/quick-sheets" label="Quick Sheets" sub="5-minute revision sheets" />
          <DropdownLink href="/glossary" label="CPA Glossary" sub="Key terms in plain English" />
        </NavSection>
      </NavGroup>

      <NavGroup label="Practice" wide={false}>
        <DropdownLink href="/exam-simulator" label="Exam Simulators" sub="Full 4-hour sittings for all six sections" />
        <DropdownLink href="/exam-simulator/far" label="FAR simulator" sub="50 MCQs, 7 TBS, 4 hours" />
        <DropdownLink href="/exam-simulator/aud" label="AUD simulator" sub="78 MCQs, 7 TBS, 4 hours" />
        <DropdownLink href="/exam-simulator/reg" label="REG simulator" sub="72 MCQs, 8 TBS, 4 hours" />
        <DropdownLink href="/exam-simulator/bar" label="BAR simulator" sub="50 MCQs, 7 TBS, 4 hours" />
        <DropdownLink href="/exam-simulator/isc" label="ISC simulator" sub="82 MCQs, 6 TBS, 4 hours" />
        <DropdownLink href="/exam-simulator/tcp" label="TCP simulator" sub="68 MCQs, 7 TBS, 4 hours" />
        <DropdownLink href="/free-cpa-simulators" label="Free Simulators" sub="Exam-style task-based simulations" />
        <DropdownLink href="/cpa-practice-questions" label="Practice Questions" sub="A free set for every section" />
        <DropdownLink href="/question-of-the-day" label="Question of the Day" sub="One question, every day" />
        <DropdownLink href="/mock-exam" label="Full Mock Exams" sub="4 hours, real exam structure" />
        <DropdownLink href="/mini-mock" label="Weekly Mini-Mocks" sub="30 questions, 45 minutes" />
        <DropdownLink href="/tools/cpa-readiness-check" label="Readiness Check" sub="Find your weak areas" />
        <DropdownLink href="/glossary/flashcards" label="Flashcards" sub="One deck per section" />
      </NavGroup>

      <NavGroup label="Tools">
        <NavSection title="Decide and plan">
          <DropdownLink href="/tools/cpa-eligibility-navigator" label="Eligibility Navigator" sub="Where your education stands" />
          <DropdownLink href="/tools/cpa-discipline-selector" label="Discipline Selector" sub="BAR, ISC or TCP?" />
          <DropdownLink href="/fees" label="Fee Estimator" sub="What the exam will cost" />
          <DropdownLink href="/study-planner" label="Study Planner" sub="A week-by-week plan to your exam" />
          <DropdownLink href="/tools/cpa-exam-countdown" label="Exam Countdown" sub="Days left and score dates" />
        </NavSection>
        <NavSection title="Calculators and trackers">
          <DropdownLink href="/tools#calculate" label="Accounting Calculators" sub="Bonds, leases, depreciation, NPV, EPS" />
          <DropdownLink href="/cpa-score-release-dates" label="Score Release Dates" sub="When you'll get your score" />
          <DropdownLink href="/cpa-licensure-pathways" label="120 vs 150 by State" sub="New licensure pathways" />
          <DropdownLink href="/fasb-asu-updates" label="FASB ASU Tracker" sub="Every 2025–2026 update and when it applies" />
          <DropdownLink href="/tools" label="All tools →" />
        </NavSection>
      </NavGroup>

      <NavGroup label="India" wide={false}>
        <DropdownLink href="/indian-candidates" label="CPA for Indians" sub="Eligibility, cost and process" />
        <DropdownLink href="/us-cpa-eligibility-for-indian-students" label="Eligibility for Indian graduates" />
        <DropdownLink href="/state-boards" label="Requirements by State" sub="All 55 jurisdictions" />
        <DropdownLink href="/us-cpa-fees-in-inr" label="CPA Fees in INR" />
        <DropdownLink href="/cpa-exam-centres-india" label="Exam Centers in India" />
        <DropdownLink href="/ca-vs-cpa" label="CA vs CPA" />
        <DropdownLink href="/us-cpa-jobs-in-usa-for-indians" label="CPA Jobs in the USA" />
      </NavGroup>

      <NavGroup label="Blog" align="right" wide={false}>
        <DropdownLink href="/blog" label="All articles" sub="Concepts, strategy and careers" />
        <DropdownLink href="/blog/accounting-for-beginners-complete-guide" label="Accounting Basics" sub="Learn accounting from zero" />
        <DropdownLink href="/faq" label="FAQs" sub="Short answers, searchable" />
        <DropdownLink href="/pulse" label="The CPA Pulse" sub="Exam news and updates" />
        <DropdownLink href="/cpa-exam-pass-rates" label="Pass Rates" sub="Every section, every quarter" />
        <DropdownLink href="/free-cpa-resources" label="Free CPA Resources" />
      </NavGroup>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      prefetch={false}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 text-sm font-medium xl:px-3",
        active ? "bg-brand-soft text-brand-soft-text" : "text-ink-800 hover:bg-ink-950/5 hover:text-ink-950",
      )}
    >
      {children}
    </Link>
  );
}

function NavGroup({
  label,
  children,
  wide = true,
  align = "left",
}: {
  label: string;
  children: React.ReactNode;
  wide?: boolean;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const groupActive =
    (label === "Study" &&
      (pathname === "/cpa" ||
        pathname.startsWith("/cpa/") ||
        pathname.startsWith("/quick-sheets") ||
        (pathname.startsWith("/glossary") && !pathname.startsWith("/glossary/flashcards")))) ||
    (label === "Practice" &&
      ["/free-cpa-simulators", "/cpa-practice-questions", "/question-of-the-day", "/mock-exam", "/mini-mock", "/glossary/flashcards"].some(
        (p) => pathname === p || pathname.startsWith(`${p}/`),
      )) ||
    (label === "Tools" && (pathname.startsWith("/tools") || pathname === "/fees" || pathname === "/study-planner" || pathname.startsWith("/cpa-score-release-dates") || pathname.startsWith("/cpa-licensure-pathways") || pathname.startsWith("/fasb-asu-updates"))) ||
    (label === "India" &&
      ["/indian-candidates", "/us-cpa-eligibility-for-indian-students", "/state-boards", "/us-cpa-fees-in-inr", "/cpa-exam-centres-india", "/ca-vs-cpa", "/us-cpa-jobs-in-usa-for-indians"].some(
        (p) => pathname === p || pathname.startsWith(`${p}/`),
      )) ||
    (label === "Blog" && (pathname.startsWith("/blog") || pathname.startsWith("/faq") || pathname.startsWith("/pulse") || pathname.startsWith("/cpa-exam-pass-rates") || pathname.startsWith("/free-cpa-resources")));
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="true"
        className={cn(
          "inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 text-sm font-medium xl:px-3",
          open || groupActive ? "bg-brand-soft text-brand-soft-text" : "text-ink-800 hover:bg-ink-950/5 hover:text-ink-950",
        )}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {label}
      </button>
      <div
        id={id}
        hidden={!open}
        className={`absolute ${align === "right" ? "right-0" : "left-0"} top-[calc(100%+0.4rem)] z-50 flex gap-6 rounded-2xl border border-ink-950/10 bg-paper-50/95 p-5 shadow-[var(--shadow-menu)] backdrop-blur-xl ${wide ? "w-[560px]" : "w-72 flex-col"}`}
        onClick={() => setOpen(false)}
      >
        {children}
      </div>
    </div>
  );
}

function NavSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex-1">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-400">{title}</p>
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  );
}

function DropdownLink({ href, label, sub }: { href: string; label: string; sub?: string }) {
  return (
    <Link href={href} prefetch={false} className="rounded-lg px-2 py-2 hover:bg-ink-950/5">
      <span className="block text-sm font-medium text-ink-950">{label}</span>
      {sub && <span className="block text-xs text-ink-400">{sub}</span>}
    </Link>
  );
}

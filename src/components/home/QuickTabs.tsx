import Link from "next/link";
import { BookOpen, CalendarCheck, ClipboardList, FileText, Gauge, Newspaper, PenSquare, Wrench } from "lucide-react";

/**
 * The home page's "tabs": one row that takes a visitor straight to the part of the site they
 * came for, so the page itself can stay short. Every destination is free.
 */
const tabs = [
  { icon: BookOpen, label: "Study by section", href: "/cpa" },
  { icon: Gauge, label: "Free simulators", href: "#free-simulators", tag: "Free" },
  { icon: PenSquare, label: "Practice questions", href: "/cpa-practice-questions" },
  { icon: ClipboardList, label: "Mock exams", href: "/mock-exam" },
  { icon: FileText, label: "Quick Sheets", href: "/quick-sheets" },
  { icon: Wrench, label: "Tools", href: "/tools" },
  { icon: Newspaper, label: "CPA news", href: "/pulse" },
  { icon: CalendarCheck, label: "Question of the Day", href: "/question-of-the-day" },
];

export function QuickTabs() {
  return (
    <nav aria-label="Jump to" className="mx-auto mt-8 max-w-4xl">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tabs.map((t) => (
          <li key={t.href}>
            <Link
              href={t.href}
              className="flex h-full items-center gap-2 rounded-lg border border-ink-950/10 bg-paper-50 px-3 py-2.5 text-left text-sm font-medium text-ink-800 transition-colors hover:border-ink-950/30 hover:text-ink-950"
            >
              <t.icon className="size-4 shrink-0 text-gold-700" aria-hidden="true" />
              <span className="flex-1">{t.label}</span>
              {t.tag && <span className="rounded-full bg-gold-500/15 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-gold-700">{t.tag}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

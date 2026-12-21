import Link from "next/link";
import { ChartNoAxesColumn } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/Button";
import { DesktopNav } from "@/components/site/DesktopNav";
import { MobileNav } from "@/components/site/MobileNav";
import { SearchLauncher } from "@/components/site/SearchLauncher";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export async function Navbar() {
  const subjects = await prisma.subject.findMany({ orderBy: { order: "asc" } });

  const core = subjects.filter((s) => s.type === "CORE");
  const discipline = subjects.filter((s) => s.type === "DISCIPLINE");

  return (
    <header className="sticky top-0 z-40 border-b border-ink-950/10 bg-paper-50/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" prefetch={false} className="inline-flex min-h-11 shrink-0 items-center font-display text-xl font-semibold tracking-tight">
          Simply<span className="text-gold-700">CPA</span>
        </Link>

        <DesktopNav
          core={core.map((s) => ({ slug: s.slug, shortName: s.shortName, name: s.name }))}
          discipline={discipline.map((s) => ({ slug: s.slug, shortName: s.shortName, name: s.name }))}
        />

        <div className="hidden flex-1 items-center justify-end gap-2 lg:flex">
          <SearchLauncher shortcut />
          <ThemeToggle />
          <Button href="/dashboard" size="sm" variant="outline" className="min-h-11 whitespace-nowrap" aria-label="My Progress" title="My Progress">
            <ChartNoAxesColumn className="size-4" aria-hidden="true" />
            <span className="hidden xl:inline">My Progress</span>
          </Button>
          <Button href="/start-here" size="sm" variant="primary" className="hidden min-h-11 whitespace-nowrap xl:inline-flex">
            Start here
          </Button>
        </div>

        <MobileNav
          core={core.map((s) => ({ slug: s.slug, shortName: s.shortName, name: s.name }))}
          discipline={discipline.map((s) => ({ slug: s.slug, shortName: s.shortName, name: s.name }))}
        />
      </div>
    </header>
  );
}

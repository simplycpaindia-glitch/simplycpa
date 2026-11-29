import Link from "next/link";
import { cn } from "@/lib/utils";

/** Shown in place of community features when they're switched off or can't be reached. */
export function CommunityNotice({ kind, className }: { kind: "off" | "error"; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-ink-950/10 bg-paper-50 p-6 text-sm text-ink-800", className)}>
      <p className="font-medium text-ink-950">
        {kind === "off" ? "The study wall is opening soon" : "The study wall is taking a short break"}
      </p>
      <p className="mt-1 text-ink-400">
        {kind === "off"
          ? "We're getting it ready. In the meantime, everything else on SimplyCPA works as usual."
          : "We couldn't load posts just now. Please try again in a few minutes. Everything else on SimplyCPA works as usual."}
      </p>
      <p className="mt-3">
        <Link href="/cpa" className="font-medium text-gold-700 hover:underline">Keep studying →</Link>
      </p>
    </div>
  );
}

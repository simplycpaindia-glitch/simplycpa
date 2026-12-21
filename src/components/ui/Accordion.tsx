"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({
  items,
  className,
}: {
  items: { id: string; question: string; answer: React.ReactNode }[];
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="rounded-2xl border border-ink-950/10 bg-paper-50 px-4 py-2">
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-between gap-4 text-left"
              aria-expanded={isOpen}
              aria-controls={`acc-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span className="font-medium text-ink-950">{item.question}</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 shrink-0 text-ink-400 transition-transform",
                  isOpen && "rotate-180"
                )}
              />
            </button>
            {/* Always rendered, only hidden: every answer is in the server HTML for readers without JS and for search engines. */}
            <div id={`acc-${item.id}`} hidden={!isOpen} className="mt-3 text-ink-400 leading-relaxed text-sm">
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs,
  defaultTab,
  keepMounted = false,
}: {
  tabs: { id: string; label: string; content: React.ReactNode }[];
  defaultTab?: string;
  /** Render every panel (inactive ones hidden), so all of the content is in the page's HTML for readers and search engines. */
  keepMounted?: boolean;
}) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  const activeTab = tabs.find((t) => t.id === active) ?? tabs[0];

  // Respect a URL hash (e.g. #mcqs) so links from other pages can open the right tab.
  // Deliberately set after mount (not a lazy useState initializer) so the server-rendered
  // default tab matches the client's first paint and only switches once hydrated,
  // avoiding a hydration mismatch.
  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && tabs.some((t) => t.id === hash)) setActive(hash);
    };
    fromHash();
    // Also follow in-page links such as "Practice 10 MCQs" (href="#mcqs").
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div
        role="tablist"
        className="flex gap-1 overflow-x-auto border-b border-ink-950/10"
        onKeyDown={(e) => {
          const ids = tabs.map((t) => t.id);
          const i = ids.indexOf(active ?? ids[0]);
          let next = i;
          if (e.key === "ArrowRight") next = (i + 1) % ids.length;
          else if (e.key === "ArrowLeft") next = (i - 1 + ids.length) % ids.length;
          else if (e.key === "Home") next = 0;
          else if (e.key === "End") next = ids.length - 1;
          else return;
          e.preventDefault();
          const id = ids[next];
          setActive(id);
          window.history.replaceState(null, "", `#${id}`);
          document.getElementById(id)?.focus();
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            id={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`${tab.id}-panel`}
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => {
              setActive(tab.id);
              // Keep the URL in sync so a specific tab (e.g. #mcqs) can be shared or bookmarked.
              window.history.replaceState(null, "", `#${tab.id}`);
            }}
            className={cn(
              "min-h-11 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors",
              active === tab.id
                ? "border-gold-500 text-ink-950"
                : "border-transparent text-ink-400 hover:text-ink-800"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {keepMounted ? (
        tabs.map((tab) => (
          <div key={tab.id} role="tabpanel" id={`${tab.id}-panel`} aria-labelledby={tab.id} hidden={tab.id !== activeTab?.id} className="pt-6">
            {tab.content}
          </div>
        ))
      ) : (
        <div role="tabpanel" id={`${activeTab?.id}-panel`} aria-labelledby={activeTab?.id} className="pt-6">
          {activeTab?.content}
        </div>
      )}
    </div>
  );
}

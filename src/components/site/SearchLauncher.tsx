"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { lockBodyScroll, trapTabKey } from "@/lib/a11y";
import { matchSearchHits, type SearchHit } from "@/lib/search-match";
import { cn } from "@/lib/utils";

let cachedIndex: SearchHit[] | null = null;
let indexPromise: Promise<SearchHit[]> | null = null;

function loadIndex() {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  if (!indexPromise) {
    indexPromise = fetch("/api/search-index")
      .then((r) => {
        if (!r.ok) throw new Error("Search index unavailable");
        return r.json() as Promise<SearchHit[]>;
      })
      .then((items) => {
        cachedIndex = items;
        return items;
      })
      .catch((err) => {
        indexPromise = null;
        throw err;
      });
  }
  return indexPromise;
}

/**
 * Header search: a compact button that opens a quick-jump dialog. Also opens with
 * Ctrl+K / ⌘K or "/" (when not typing in a field). The index loads on first open.
 */
export function SearchLauncher({
  className,
  compact = false,
  shortcut = false,
}: {
  className?: string;
  compact?: boolean;
  /** Only one launcher on the page should listen for Ctrl+K and "/". */
  shortcut?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchHit[] | null>(cachedIndex);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const router = useRouter();

  const hits = useMemo(() => (index ? matchSearchHits(index, query) : []), [index, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
    buttonRef.current?.focus();
  }, []);

  const openSearch = useCallback(() => {
    setOpen(true);
    if (!cachedIndex) {
      setStatus("loading");
      loadIndex()
        .then((items) => {
          setIndex(items);
          setStatus("idle");
        })
        .catch(() => setStatus("error"));
    } else {
      setIndex(cachedIndex);
    }
  }, []);

  useEffect(() => {
    if (!shortcut) return;
    function onKey(e: KeyboardEvent) {
      const typing =
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut, openSearch]);

  useEffect(() => {
    if (!open) return;
    const unlock = lockBodyScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (dialogRef.current) trapTabKey(e, dialogRef.current);
    };
    window.addEventListener("keydown", onKey);
    inputRef.current?.focus();
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  function go(href: string) {
    close();
    router.push(href);
  }

  function submitFullSearch() {
    const q = query.trim();
    close();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={openSearch}
        aria-label="Search the site"
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn(
          "flex min-h-11 items-center gap-2 rounded-xl border border-ink-950/12 bg-paper-50/80 text-sm text-ink-700 hover:border-ink-950/30 hover:text-ink-950",
          compact ? "size-11 justify-center" : "h-11 whitespace-nowrap px-3",
          className,
        )}
      >
        <Search className="size-4" aria-hidden="true" />
        {!compact && (
          <>
            <span>Search</span>
            <kbd className="ml-2 hidden whitespace-nowrap rounded border border-ink-950/15 px-1.5 font-sans text-xs text-ink-400 xl:inline">
              Ctrl K
            </kbd>
          </>
        )}
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 bg-ink-950/45 p-4 pt-[10vh] backdrop-blur-sm" onClick={close}>
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Search SimplyCPA"
              className="mx-auto flex max-w-2xl flex-col overflow-hidden rounded-2xl border border-ink-950/10 bg-paper-50 shadow-[var(--shadow-menu)]"
              onClick={(e) => e.stopPropagation()}
            >
              <form
                className="flex items-center gap-2 border-b border-ink-950/10 p-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (hits[active]) go(hits[active].href);
                  else submitFullSearch();
                }}
              >
                <Search className="ml-2 size-5 shrink-0 text-ink-400" aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setActive((i) => Math.min(hits.length - 1, i + 1));
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setActive((i) => Math.max(0, i - 1));
                    }
                  }}
                  type="search"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={hits[active] ? `${listId}-${active}` : undefined}
                  placeholder="Search the site"
                  aria-label="Search sections, tools, states and articles"
                  className="min-h-11 min-w-0 flex-1 bg-transparent px-1 py-2.5 text-base text-ink-950 outline-none"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close search"
                  className="flex size-11 items-center justify-center rounded-md text-ink-700 hover:text-ink-950"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </form>

              <div className="max-h-[min(24rem,60vh)] overflow-y-auto p-2">
                {status === "loading" && <p className="px-3 py-4 text-sm text-ink-400">Loading search…</p>}
                {status === "error" && (
                  <p className="px-3 py-4 text-sm text-ink-400">
                    Quick jump is unavailable. Press Enter to search the full site.
                  </p>
                )}
                {status !== "loading" && (
                  <ul id={listId} role="listbox" aria-label="Search suggestions">
                    {hits.map((hit, i) => (
                      <li key={hit.href} role="presentation">
                        <button
                          type="button"
                          id={`${listId}-${i}`}
                          role="option"
                          aria-selected={i === active}
                          className={cn(
                            "flex min-h-11 w-full flex-col items-start rounded-md px-3 py-2 text-left",
                            i === active ? "bg-ink-950 text-paper-50" : "hover:bg-ink-950/5",
                          )}
                          onMouseEnter={() => setActive(i)}
                          onClick={() => go(hit.href)}
                        >
                          <span className="text-sm font-medium">{hit.title}</span>
                          <span className={cn("text-xs", i === active ? "text-paper-50/80" : "text-ink-400")}>{hit.group}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {status === "idle" && query.trim() && hits.length === 0 && (
                  <p className="px-3 py-4 text-sm text-ink-400">No quick matches. Press Enter to search the full site.</p>
                )}
              </div>
              <div className="border-t border-ink-950/10 px-3 py-2 text-xs text-ink-400">
                Enter opens the highlighted page. Use the full search for MCQs and FAQ answers.
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

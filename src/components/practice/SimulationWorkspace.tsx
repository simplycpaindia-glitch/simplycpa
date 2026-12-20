"use client";

import { useEffect, useState } from "react";
import { Calculator, Pause, Play, RotateCcw, Sheet, Timer, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SimulationExhibits } from "@/components/practice/SimulationExhibits";
import { SimulationPlayer } from "@/components/practice/SimulationPlayer";
import { SimCalculator } from "@/components/practice/SimCalculator";
import { SimSpreadsheet } from "@/components/practice/SimSpreadsheet";
import type { PublicSimulation } from "@/lib/tbs/types";
import { trackEvent } from "@/lib/analytics/track";

/**
 * An exam-like screen for one simulation: the scenario and each exhibit on tabs at the left,
 * the answer sheet at the right, each scrolling on its own. On phones the two sides become
 * tabs. An optional countdown uses the simulation's suggested time.
 */
export function SimulationWorkspace({ sim }: { sim: PublicSimulation }) {
  const docs = [
    { id: "scenario", title: "Scenario" },
    ...(sim.exhibits ?? []).map((ex, i) => ({ id: `ex-${i}`, title: ex.title })),
  ];
  const [doc, setDoc] = useState(docs[0].id);
  const [pane, setPane] = useState<"docs" | "answer">("docs");
  const [tool, setTool] = useState<"calc" | "sheet" | null>(null);

  useEffect(() => {
    trackEvent("tool_interaction", { tool_name: "simulator", action: "start" });
  }, []);

  const exhibitIndex = doc.startsWith("ex-") ? Number(doc.slice(3)) : -1;
  const exhibit = exhibitIndex >= 0 ? sim.exhibits?.[exhibitIndex] : undefined;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        {/* Phones and tablets: one side at a time. */}
        <div role="tablist" aria-label="Simulation view" className="inline-flex rounded-lg border border-ink-950/15 p-0.5 lg:hidden">
          {(
            [
              ["docs", "Scenario and exhibits"],
              ["answer", "Answer sheet"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={pane === id}
              onClick={() => setPane(id)}
              className={cn(
                "min-h-11 rounded-md px-3 text-sm font-medium",
                pane === id ? "bg-ink-950 text-paper-50" : "text-ink-800 hover:bg-ink-950/5"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ToolButton icon={Calculator} label="Calculator" open={tool === "calc"} onClick={() => setTool((t) => (t === "calc" ? null : "calc"))} />
          <ToolButton icon={Sheet} label="Spreadsheet" open={tool === "sheet"} onClick={() => setTool((t) => (t === "sheet" ? null : "sheet"))} />
          <CountdownTimer minutes={sim.minutes} />
        </div>
      </div>

      {/* Both stay mounted while hidden, so numbers survive switching between them. */}
      <ToolPanel title="Calculator" id="sim-tool-calc" open={tool === "calc"} onClose={() => setTool(null)}>
        <SimCalculator />
      </ToolPanel>
      <ToolPanel title="Spreadsheet" id="sim-tool-sheet" open={tool === "sheet"} onClose={() => setTool(null)}>
        <SimSpreadsheet />
      </ToolPanel>

      <div className="grid gap-4 lg:grid-cols-2">
        <section
          aria-label="Scenario and exhibits"
          className={cn(
            "flex min-w-0 flex-col rounded-xl border border-ink-950/10 bg-paper-50 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]",
            pane !== "docs" && "hidden lg:flex"
          )}
        >
          <div role="tablist" aria-label="Documents" className="flex shrink-0 gap-1 overflow-x-auto border-b border-ink-950/10 px-2 pt-2">
            {docs.map((d) => (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={doc === d.id}
                aria-controls="sim-doc"
                onClick={() => setDoc(d.id)}
                className={cn(
                  "min-h-11 shrink-0 rounded-t-md border-b-2 px-3 text-sm font-medium lg:min-h-9",
                  doc === d.id ? "border-ink-950 text-ink-950" : "border-transparent text-ink-400 hover:text-ink-950"
                )}
              >
                {d.title}
              </button>
            ))}
          </div>
          <div id="sim-doc" role="tabpanel" className="min-h-0 flex-1 overflow-y-auto p-4">
            {exhibit ? (
              <SimulationExhibits exhibits={[exhibit]} />
            ) : (
              <div className="flex flex-col gap-3">
                {sim.scenario.map((p, i) => (
                  <p key={i} className="leading-relaxed text-ink-800">
                    {p}
                  </p>
                ))}
                {docs.length > 1 && (
                  <p className="text-sm text-ink-400">
                    {docs.length - 1 === 1 ? "There is 1 exhibit" : `There are ${docs.length - 1} exhibits`} on the tabs above.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        <section aria-label="Answer sheet" className={cn("min-w-0", pane !== "answer" && "hidden lg:block")}>
          <SimulationPlayer sim={sim} />
        </section>
      </div>
    </div>
  );
}

function ToolButton({ icon: Icon, label, open, onClick }: { icon: typeof Calculator; label: string; open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={open}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-md border px-3 text-sm font-medium lg:min-h-9",
        open ? "border-ink-950 bg-ink-950 text-paper-50" : "border-ink-950/20 text-ink-950 hover:bg-ink-950/5"
      )}
    >
      <Icon className="size-4" aria-hidden /> {label}
    </button>
  );
}

/** Floats at the bottom right on large screens; a sheet across the bottom on phones. */
function ToolPanel({ title, id, open, onClose, children }: { title: string; id: string; open: boolean; onClose: () => void; children: React.ReactNode }) {
  return (
    <div
      id={id}
      role="dialog"
      aria-label={title}
      hidden={!open}
      className="fixed inset-x-0 bottom-0 z-40 max-h-[85vh] overflow-y-auto rounded-t-xl border border-ink-950/15 bg-paper-50 p-3 shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:rounded-xl"
    >
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold text-ink-950">{title}</p>
        <button type="button" aria-label={`Close ${title.toLowerCase()}`} onClick={onClose} className="flex size-11 items-center justify-center rounded-md text-ink-400 hover:bg-ink-950/5 hover:text-ink-950 sm:size-8">
          <X className="size-4" />
        </button>
      </div>
      {children}
    </div>
  );
}

/** Optional: counts down from the suggested time. Never submits for you. */
function CountdownTimer({ minutes }: { minutes: number }) {
  const total = minutes * 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const over = started && left === 0;
  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, "0");

  if (!started) {
    return (
      <button
        type="button"
        onClick={() => {
          setStarted(true);
          setRunning(true);
        }}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-ink-950/20 px-3 text-sm font-medium text-ink-950 hover:bg-ink-950/5 lg:min-h-9"
      >
        <Timer className="size-4" aria-hidden /> Start {minutes}-minute timer
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <span
        role="timer"
        aria-label={over ? "Time is up" : `${mm} minutes ${ss} seconds left`}
        className={cn(
          "min-w-20 rounded-md px-3 py-1.5 text-center font-display text-lg tabular-nums",
          over ? "bg-signal-red/10 text-signal-red" : left <= 60 ? "bg-gold-500/15 text-gold-700" : "bg-paper-100 text-ink-950"
        )}
      >
        {over ? "Time's up" : `${mm}:${ss}`}
      </span>
      {!over && (
        <button
          type="button"
          aria-label={running ? "Pause timer" : "Resume timer"}
          onClick={() => setRunning((r) => !r)}
          className="flex size-11 items-center justify-center rounded-md text-ink-800 hover:bg-ink-950/5 lg:size-9"
        >
          {running ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      )}
      <button
        type="button"
        aria-label="Reset timer"
        onClick={() => {
          setLeft(total);
          setRunning(false);
          setStarted(false);
        }}
        className="flex size-11 items-center justify-center rounded-md text-ink-800 hover:bg-ink-950/5 lg:size-9"
      >
        <RotateCcw className="size-4" />
      </button>
    </div>
  );
}

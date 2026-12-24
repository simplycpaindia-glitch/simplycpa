"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { Calculator, Check, Clock, Coffee, Flag, Pause, Play, Sheet, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { SimulationExhibits } from "@/components/practice/SimulationExhibits";
import { SimCalculator } from "@/components/practice/SimCalculator";
import { SimSpreadsheet } from "@/components/practice/SimSpreadsheet";
import { gradeExamSimulator, gradeTutorMcq, gradeTutorSim } from "@/lib/actions/exam-simulator";
import {
  BREAK_AFTER_TESTLET,
  BREAK_MINUTES,
  SCORE_DISCLAIMER,
  areaBreakdown,
  examMinutes,
  formatClock,
  mcqPercent,
  pacingGuide,
  readinessBand,
  targetSeconds,
  tbsPercent,
  weightedPercent,
} from "@/lib/exam-simulator";
import { clearAttempt, loadAttempt, recordHistory, saveAttempt, type AttemptSave } from "@/lib/exam-simulator-store";
import type { ExamForm, SimMcq } from "@/lib/exam-simulator-types";
import type { GradeResult, PublicCell, PublicSimulation } from "@/lib/tbs/types";
import type { Raw } from "@/lib/tbs/sheet";

type Phase = "intro" | "running" | "break-offer" | "break" | "done";
type Results = Awaited<ReturnType<typeof gradeExamSimulator>>;
type TutorMcq = Awaited<ReturnType<typeof gradeTutorMcq>>;

export function ExamSimulatorRunner({ form }: { form: ExamForm }) {
  const minutes = examMinutes(form.mode);
  const pace = pacingGuide(form.subject.slug, form.mode);
  const [phase, setPhase] = useState<Phase>("intro");
  const [state, setState] = useState<AttemptSave | null>(null);
  const [now, setNow] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [results, setResults] = useState<Results | null>(null);
  const [tutorMcq, setTutorMcq] = useState<Record<string, TutorMcq>>({});
  const [tutorSim, setTutorSim] = useState<Record<string, GradeResult>>({});
  const [tool, setTool] = useState<"calc" | "sheet" | null>(null);
  const [reviewFilter, setReviewFilter] = useState<"all" | "incorrect" | "flagged">("all");
  const [error, setError] = useState(false);
  const [isPending, startTransition] = useTransition();
  const submitted = useRef(false);
  const itemStarted = useRef(Date.now());

  const allMcqs = useMemo(() => form.testlets.flatMap((t) => (t.kind === "mcq" ? t.mcqs : [])), [form.testlets]);
  const allSims = useMemo(() => form.testlets.flatMap((t) => (t.kind === "tbs" ? t.sims : [])), [form.testlets]);

  const persist = (s: AttemptSave | null) => {
    if (s) saveAttempt(s);
    else clearAttempt(form.subject.slug, form.mode);
  };
  const update = (fn: (s: AttemptSave) => AttemptSave) =>
    setState((prev) => {
      if (!prev) return prev;
      const next = fn(prev);
      persist(next);
      return next;
    });

  useEffect(() => {
    const saved = loadAttempt(form.subject.slug, form.mode);
    if (saved && saved.seed === form.seed) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring browser-only state once on mount
      setState(saved);
      setNow(Date.now());
      setPhase(saved.breakEndsAt ? "break" : "running");
    }
  }, [form.subject.slug, form.mode, form.seed]);

  const recordItemTime = (key: string) => {
    const spent = Math.max(0, Date.now() - itemStarted.current);
    itemStarted.current = Date.now();
    update((s) => ({ ...s, times: { ...s.times, [key]: (s.times[key] ?? 0) + spent } }));
  };

  const submitAll = useCallback(() => {
    if (submitted.current || !state) return;
    submitted.current = true;
    setConfirmOpen(false);
    startTransition(async () => {
      try {
        const res = await gradeExamSimulator({
          subjectId: form.subject.id,
          subject: form.subject.slug,
          mcqAnswers: allMcqs.map((q) => ({ mcqId: q.id, selectedOptionId: state.mcq[q.id] ?? null })),
          simAnswers: allSims.map((s) => ({ slug: s.slug, answers: state.sims[s.slug] ?? [] })),
        });
        const mcqRight = res.mcq.results.filter((r) => r.isCorrect).length;
        const tbsRight = res.sims.reduce((n, s) => n + s.result.correct, 0);
        const tbsRows = res.sims.reduce((n, s) => n + s.result.total, 0);
        const weighted = weightedPercent(mcqRight, allMcqs.length, tbsRight, tbsRows, form.mcqWeight);
        const areas = areaBreakdown(
          allMcqs.map((q) => ({
            area: q.area,
            correct: !!res.mcq.results.find((r) => r.mcqId === q.id)?.isCorrect,
          })),
        );
        const usedMs = Date.now() - state.startedAt;
        recordHistory({
          id: `${form.subject.slug}-${Date.now()}`,
          section: form.subject.slug,
          mode: form.mode,
          at: new Date().toISOString(),
          mcqPct: mcqPercent(mcqRight, allMcqs.length),
          tbsPct: tbsPercent(tbsRight, tbsRows),
          weighted,
          minutesUsed: Math.round(usedMs / 60000),
          weakAreas: areas.filter((a) => a.total && a.right / a.total < 0.7).map((a) => a.area),
        });
        setResults(res);
        setPhase("done");
        persist(null);
      } catch {
        submitted.current = false;
        setError(true);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, allMcqs, allSims, form]);

  useEffect(() => {
    if (phase !== "running" && phase !== "break" && phase !== "break-offer") return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (!state) return;
    if ((phase === "running" || phase === "break-offer") && !state.paused && state.endsAt && now >= state.endsAt) submitAll();
    if (phase === "break" && state.breakEndsAt && now >= state.breakEndsAt) endBreak();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, now, state, submitAll]);

  const start = () => {
    const mins = minutes ?? 0;
    const s: AttemptSave = {
      seed: form.seed,
      mode: form.mode,
      section: form.subject.slug,
      endsAt: minutes ? Date.now() + mins * 60_000 : null,
      pausedLeft: null,
      paused: false,
      breakEndsAt: null,
      breakOffered: false,
      testlet: 0,
      index: 0,
      startedAt: Date.now(),
      mcq: {},
      sims: {},
      flags: {},
      struck: {},
      times: {},
      sheet: {},
    };
    setState(s);
    persist(s);
    setNow(Date.now());
    setPhase("running");
    itemStarted.current = Date.now();
  };

  const finishTestlet = () => {
    if (!state) return;
    setConfirmOpen(false);
    const next = state.testlet + 1;
    if (next >= form.testlets.length) return submitAll();
    const offerBreak = form.mode === "full" && next === BREAK_AFTER_TESTLET && !state.breakOffered;
    update((s) => ({ ...s, testlet: next, index: 0, breakOffered: s.breakOffered || offerBreak }));
    if (offerBreak) setPhase("break-offer");
    window.scrollTo({ top: 0 });
  };

  const takeBreak = () => {
    update((s) => ({
      ...s,
      pausedLeft: s.endsAt ? Math.max(0, s.endsAt - Date.now()) : null,
      breakEndsAt: Date.now() + BREAK_MINUTES * 60_000,
      paused: true,
    }));
    setNow(Date.now());
    setPhase("break");
  };
  function endBreak() {
    update((s) => ({
      ...s,
      endsAt: s.pausedLeft != null ? Date.now() + s.pausedLeft : s.endsAt,
      pausedLeft: null,
      breakEndsAt: null,
      paused: false,
    }));
    setNow(Date.now());
    setPhase("running");
  }

  const togglePause = () => {
    if (!state || form.mode === "full") return;
    if (state.paused) {
      update((s) => ({ ...s, paused: false, endsAt: s.pausedLeft != null ? Date.now() + s.pausedLeft : s.endsAt, pausedLeft: null }));
    } else {
      update((s) => ({ ...s, paused: true, pausedLeft: s.endsAt ? Math.max(0, s.endsAt - Date.now()) : null }));
    }
    setNow(Date.now());
  };

  if (phase === "intro") {
    return (
      <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-6">
        <h2 className="font-display text-xl font-medium text-ink-950">{form.subject.shortName} simulator</h2>
        <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-ink-800">
          <li>
            {allMcqs.length} multiple-choice questions and {allSims.length} task-based simulations, drawn from SimplyCPA&apos;s original bank.
          </li>
          <li>
            {form.mode === "full"
              ? "Five testlets and a four-hour clock. Submit a testlet to lock it, as on the exam."
              : form.mode === "mini"
                ? "Two testlets and a 60-minute clock: multiple choice, then simulations."
                : "Untimed tutor mode: check each item and read the explanation before you move on."}
          </li>
          <li>Calculator, spreadsheet, flags, strikethrough and auto-save are available throughout.</li>
          <li>{SCORE_DISCLAIMER}</li>
        </ul>
        {!form.complete && (
          <p className="mt-3 text-sm text-signal-red">
            This form has {allMcqs.length} questions and {allSims.length} simulations from a bank of {form.availableMcq} and {form.availableTbs}.
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={start}>Start {form.subject.shortName}</Button>
          <Button href={`/exam-simulator/${form.subject.slug}`} variant="outline">
            Change mode
          </Button>
        </div>
      </div>
    );
  }

  if (phase === "done" && results && state) {
    return (
      <ScoreReport
        form={form}
        results={results}
        state={state}
        filter={reviewFilter}
        onFilter={setReviewFilter}
      />
    );
  }

  if (!state) return null;

  if (phase === "break-offer" || phase === "break") {
    const examLeft = state.pausedLeft ?? (state.endsAt ? state.endsAt - now : 0);
    return (
      <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-6 text-center">
        <Coffee className="mx-auto size-8 text-gold-700" aria-hidden />
        {phase === "break-offer" ? (
          <>
            <h2 className="mt-3 font-display text-2xl font-medium text-ink-950">Standard break</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-800">
              You finished testlet {BREAK_AFTER_TESTLET}. You may take a {BREAK_MINUTES}-minute break that does not count against exam time.
              Exam time left: <span className="font-mono tabular-nums">{formatClock(examLeft)}</span>.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button onClick={takeBreak}>Take the break</Button>
              <Button variant="outline" onClick={() => setPhase("running")}>
                Continue without a break
              </Button>
            </div>
          </>
        ) : (
          <>
            <h2 className="mt-3 font-display text-2xl font-medium text-ink-950">On break</h2>
            <p className="mt-2 font-mono text-3xl tabular-nums text-ink-950" role="timer">
              {formatClock((state.breakEndsAt ?? now) - now)}
            </p>
            <Button className="mt-5" onClick={endBreak}>
              End the break and continue
            </Button>
          </>
        )}
      </div>
    );
  }

  const testlet = form.testlets[state.testlet];
  const left = state.paused ? (state.pausedLeft ?? 0) : state.endsAt ? state.endsAt - now : null;
  const items = testlet.kind === "mcq" ? testlet.mcqs.length : testlet.sims.length;
  const currentKey =
    testlet.kind === "mcq" ? `mcq:${testlet.mcqs[state.index]?.id}` : `tbs:${testlet.sims[state.index]?.slug}`;
  const answered =
    testlet.kind === "mcq"
      ? testlet.mcqs.filter((q) => state.mcq[q.id]).length
      : testlet.sims.filter((s) => (state.sims[s.slug] ?? []).some((r) => r.some((v) => v.trim() !== ""))).length;
  const last = state.testlet === form.testlets.length - 1;
  const lockTestlets = form.mode !== "tutor";

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-ink-950/10 bg-paper-50/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-lg sm:border">
        <p className={cn("flex min-w-[6.5rem] items-center gap-1.5 font-mono text-lg tabular-nums", left != null && left < 15 * 60_000 ? "text-signal-red" : "text-ink-950")} role="timer" aria-label="Time left">
          <Clock className="size-4" aria-hidden /> {left == null ? "Untimed" : formatClock(left)}
        </p>
        {pace[state.testlet] != null && (
          <p className="text-xs text-ink-400">Pacing guide: about {pace[state.testlet]} min for this testlet</p>
        )}
        <p className="text-sm text-ink-400">
          Testlet {state.testlet + 1} of {form.testlets.length} · {answered} of {items} answered
        </p>
        <div className="flex flex-wrap gap-2">
          {form.mode !== "full" && minutes != null && (
            <Button size="sm" variant="outline" onClick={togglePause}>
              {state.paused ? <Play className="size-4" /> : <Pause className="size-4" />}
              {state.paused ? "Resume" : "Pause"}
            </Button>
          )}
          <Button size="sm" variant="outline" aria-pressed={tool === "calc"} onClick={() => setTool((t) => (t === "calc" ? null : "calc"))}>
            <Calculator className="size-4" /> Calculator
          </Button>
          <Button size="sm" variant="outline" aria-pressed={tool === "sheet"} onClick={() => setTool((t) => (t === "sheet" ? null : "sheet"))}>
            <Sheet className="size-4" /> Spreadsheet
          </Button>
          <Button size="sm" onClick={() => setConfirmOpen(true)} disabled={isPending}>
            {isPending ? "Submitting…" : last || form.mode === "tutor" ? (last ? "Submit exam" : "Next testlet") : "Submit testlet"}
          </Button>
        </div>
      </div>

      {tool && (
        <div className="fixed inset-x-4 bottom-4 z-40 max-h-[80vh] overflow-auto rounded-xl border border-ink-950/15 bg-paper-50 p-4 shadow-[var(--shadow-menu)] sm:inset-x-auto sm:right-4 sm:max-w-[min(36rem,calc(100vw-2rem))]">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-ink-950">{tool === "calc" ? "Calculator" : "Spreadsheet"}</p>
            <button type="button" className="min-h-11 text-sm underline underline-offset-2" onClick={() => setTool(null)}>
              Close
            </button>
          </div>
          {tool === "calc" ? <SimCalculator /> : <SimSpreadsheet initialRaw={state.sheet as Raw} onRawChange={(sheet) => update((s) => ({ ...s, sheet }))} />}
        </div>
      )}

      <nav aria-label="Question navigator" className="mb-5 flex flex-wrap gap-1.5">
        {Array.from({ length: items }, (_, i) => {
          const id = testlet.kind === "mcq" ? testlet.mcqs[i].id : testlet.sims[i].slug;
          const done =
            testlet.kind === "mcq"
              ? !!state.mcq[id]
              : (state.sims[id] ?? []).some((r) => r.some((v) => v.trim() !== ""));
          const flagged = !!state.flags[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                recordItemTime(currentKey);
                update((s) => ({ ...s, index: i }));
              }}
              aria-current={i === state.index ? "step" : undefined}
              aria-label={`${testlet.kind === "mcq" ? "Question" : "Simulation"} ${i + 1}${done ? ", answered" : ", unanswered"}${flagged ? ", flagged" : ""}`}
              className={cn(
                "flex h-9 min-w-9 items-center justify-center rounded-md border px-2 text-xs font-medium",
                i === state.index && "border-brand bg-brand-soft text-brand-soft-text",
                i !== state.index && done && "border-signal-green/40 bg-signal-green/10 text-signal-green",
                i !== state.index && !done && "border-ink-950/10 text-ink-400",
                flagged && "ring-2 ring-gold-500",
              )}
            >
              {testlet.kind === "mcq" ? i + 1 : `TBS ${i + 1}`}
            </button>
          );
        })}
      </nav>
      <p className="mb-4 text-xs text-ink-400">Answered items are green. Flagged items have a gold ring. Use the navigator or Previous / Next.</p>

      {testlet.kind === "mcq" ? (
        <McqPane
          q={testlet.mcqs[state.index]}
          n={state.index + 1}
          total={testlet.mcqs.length}
          chosen={state.mcq[testlet.mcqs[state.index].id]}
          struck={state.struck[testlet.mcqs[state.index].id] ?? []}
          flagged={!!state.flags[testlet.mcqs[state.index].id]}
          tutor={form.mode === "tutor" ? tutorMcq[testlet.mcqs[state.index].id] : undefined}
          onChoose={(oid) => update((s) => ({ ...s, mcq: { ...s.mcq, [testlet.mcqs[state.index].id]: oid } }))}
          onStrike={(oid) =>
            update((s) => {
              const id = testlet.mcqs[state.index].id;
              const cur = s.struck[id] ?? [];
              return { ...s, struck: { ...s.struck, [id]: cur.includes(oid) ? cur.filter((x) => x !== oid) : [...cur, oid] } };
            })
          }
          onFlag={() =>
            update((s) => {
              const id = testlet.mcqs[state.index].id;
              return { ...s, flags: { ...s.flags, [id]: !s.flags[id] } };
            })
          }
          onCheck={
            form.mode === "tutor"
              ? () => {
                  const q = testlet.mcqs[state.index];
                  const chosen = state.mcq[q.id];
                  if (!chosen) return;
                  startTransition(async () => {
                    const g = await gradeTutorMcq({ mcqId: q.id, selectedOptionId: chosen });
                    setTutorMcq((prev) => ({ ...prev, [q.id]: g }));
                  });
                }
              : undefined
          }
        />
      ) : (
        <SimPane
          sim={testlet.sims[state.index]}
          values={state.sims[testlet.sims[state.index].slug]}
          flagged={!!state.flags[testlet.sims[state.index].slug]}
          tutor={form.mode === "tutor" ? tutorSim[testlet.sims[state.index].slug] : undefined}
          onChange={(values) => update((s) => ({ ...s, sims: { ...s.sims, [testlet.sims[state.index].slug]: values } }))}
          onFlag={() =>
            update((s) => {
              const id = testlet.sims[state.index].slug;
              return { ...s, flags: { ...s.flags, [id]: !s.flags[id] } };
            })
          }
          onCheck={
            form.mode === "tutor"
              ? () => {
                  const sim = testlet.sims[state.index];
                  startTransition(async () => {
                    const g = await gradeTutorSim({ subject: form.subject.slug, slug: sim.slug, answers: state.sims[sim.slug] ?? [] });
                    if (g) setTutorSim((prev) => ({ ...prev, [sim.slug]: g }));
                  });
                }
              : undefined
          }
        />
      )}

      <div className="mt-5 flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          disabled={state.index === 0}
          onClick={() => {
            recordItemTime(currentKey);
            update((s) => ({ ...s, index: s.index - 1 }));
          }}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={state.index === items - 1}
          onClick={() => {
            recordItemTime(currentKey);
            update((s) => ({ ...s, index: s.index + 1 }));
          }}
        >
          Next
        </Button>
      </div>

      {error && <p className="mt-4 text-sm text-signal-red">Couldn&apos;t submit. Your answers are saved; check your connection and try again.</p>}

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="w-full max-w-sm rounded-xl bg-paper-50 p-6">
            <h3 id="confirm-title" className="font-semibold text-ink-950">
              {last ? "Submit the exam?" : `Submit testlet ${state.testlet + 1}?`}
            </h3>
            <p className="mt-2 text-sm text-ink-400">
              {answered} of {items} answered.
              {lockTestlets ? " You cannot return to this testlet once you submit it." : " Tutor mode still lets you review explanations after the sitting."}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmOpen(false)}>
                Keep working
              </Button>
              <Button size="sm" onClick={finishTestlet}>
                Submit
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function McqPane({
  q,
  n,
  total,
  chosen,
  struck,
  flagged,
  tutor,
  onChoose,
  onStrike,
  onFlag,
  onCheck,
}: {
  q: SimMcq;
  n: number;
  total: number;
  chosen?: string;
  struck: string[];
  flagged: boolean;
  tutor?: TutorMcq;
  onChoose: (id: string) => void;
  onStrike: (id: string) => void;
  onFlag: () => void;
  onCheck?: () => void;
}) {
  return (
    <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink-400">
          Question {n} of {total} · {q.topic.title}
        </p>
        <button type="button" onClick={onFlag} aria-pressed={flagged} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-ink-800">
          <Flag className={cn("size-4", flagged && "fill-gold-500 text-gold-700")} /> {flagged ? "Flagged" : "Flag for review"}
        </button>
      </div>
      <p className="mt-2 text-base font-medium leading-relaxed text-ink-950">{q.question}</p>
      <div className="mt-5 flex flex-col gap-2">
        {q.options.map((o) => {
          const isStruck = struck.includes(o.id);
          const graded = tutor?.options.find((x) => x.id === o.id);
          return (
            <div key={o.id} className="flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => onChoose(o.id)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onStrike(o.id);
                }}
                aria-pressed={chosen === o.id}
                className={cn(
                  "flex min-h-11 flex-1 items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm",
                  chosen === o.id ? "border-brand bg-brand-soft" : "border-ink-950/10",
                  isStruck && "opacity-50 line-through",
                  graded?.isCorrect && "border-signal-green/50 bg-signal-green/5",
                  tutor && chosen === o.id && !graded?.isCorrect && "border-signal-red/50 bg-signal-red/5",
                )}
              >
                <span className="mt-0.5 font-semibold text-ink-400">{o.label}.</span>
                <span className="flex-1 text-ink-800">{o.text}</span>
              </button>
              <button type="button" aria-pressed={isStruck} aria-label={`${isStruck ? "Remove strikethrough from" : "Strike through"} option ${o.label}`} onClick={() => onStrike(o.id)} className="min-h-11 rounded-lg border border-ink-950/10 px-2 text-xs text-ink-400">
                {isStruck ? "Unstrike" : "Strike"}
              </button>
            </div>
          );
        })}
      </div>
      {onCheck && (
        <Button className="mt-4" size="sm" onClick={onCheck} disabled={!chosen}>
          Check answer
        </Button>
      )}
      {tutor && (
        <div className="mt-4 rounded-lg bg-paper-100 p-3 text-sm leading-relaxed text-ink-800">
          <p className="font-medium text-ink-950">{tutor.isCorrect ? "Correct" : "Not quite"}</p>
          <p className="mt-1">{tutor.explanation}</p>
        </div>
      )}
    </div>
  );
}

function SimPane({
  sim,
  values,
  flagged,
  tutor,
  onChange,
  onFlag,
  onCheck,
}: {
  sim: PublicSimulation;
  values?: string[][];
  flagged: boolean;
  tutor?: GradeResult;
  onChange: (v: string[][]) => void;
  onFlag: () => void;
  onCheck?: () => void;
}) {
  const answers = values ?? sim.rows.map((r) => r.cells.map(() => ""));
  const set = (r: number, c: number, v: string) => onChange(answers.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row)));
  const docs = [{ id: "scenario", title: "Scenario" }, ...(sim.exhibits ?? []).map((ex, i) => ({ id: `ex-${i}`, title: ex.title }))];
  const [doc, setDoc] = useState(docs[0].id);
  const [pane, setPane] = useState<"docs" | "answer">("docs");
  const exhibitIndex = doc.startsWith("ex-") ? Number(doc.slice(3)) : -1;
  const exhibit = exhibitIndex >= 0 ? sim.exhibits?.[exhibitIndex] : undefined;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-xl font-medium text-ink-950">{sim.title}</h2>
        <button type="button" onClick={onFlag} aria-pressed={flagged} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium">
          <Flag className={cn("size-4", flagged && "fill-gold-500 text-gold-700")} /> {flagged ? "Flagged" : "Flag for review"}
        </button>
      </div>
      <div role="tablist" aria-label="Simulation view" className="mb-3 inline-flex rounded-lg border border-ink-950/15 p-0.5 lg:hidden">
        {(
          [
            ["docs", "Exhibits"],
            ["answer", "Answer sheet"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={pane === id} onClick={() => setPane(id)} className={cn("min-h-11 rounded-md px-3 text-sm font-medium", pane === id ? "bg-brand text-on-brand" : "text-ink-800")}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section aria-label="Scenario and exhibits" className={cn("min-w-0 overflow-hidden rounded-xl border border-ink-950/10 bg-paper-50", pane !== "docs" && "hidden lg:block")}>
          <div role="tablist" aria-label="Documents" className="flex max-w-full gap-1 overflow-x-auto border-b border-ink-950/10 px-2 pt-2">
            {docs.map((d) => (
              <button key={d.id} type="button" role="tab" aria-selected={doc === d.id} onClick={() => setDoc(d.id)} className={cn("min-h-11 shrink-0 rounded-t-md border-b-2 px-3 text-sm font-medium", doc === d.id ? "border-brand text-ink-950" : "border-transparent text-ink-400")}>
                {d.title}
              </button>
            ))}
          </div>
          <div className="p-4">
            {exhibit ? (
              <SimulationExhibits exhibits={[exhibit]} />
            ) : (
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-ink-800">
                {sim.scenario.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
          </div>
        </section>
        <section aria-label="Answer sheet" className={cn("min-w-0 rounded-xl border border-ink-950/10 bg-paper-50 p-4", pane !== "answer" && "hidden lg:block")}>
          <p className="text-sm font-medium text-ink-950">{sim.instructions}</p>
          <ol className="mt-3 flex flex-col gap-3">
            {sim.rows.map((row, r) => (
              <li key={r} className="rounded-lg border border-ink-950/10 p-3">
                <p className="mb-2 text-sm font-medium text-ink-950">
                  {r + 1}. {row.label}
                </p>
                <div className={cn("grid gap-2", row.cells.length > 1 && "sm:grid-cols-2")}>
                  {row.cells.map((cell, c) => (
                    <label key={c} className="flex flex-col gap-1 text-xs text-ink-400">
                      {sim.columns[c + 1]}
                      <CellInput cell={cell} value={answers[r]?.[c] ?? ""} onChange={(v) => set(r, c, v)} subject={sim.subject} />
                    </label>
                  ))}
                </div>
                {tutor && (
                  <p className="mt-2 text-xs text-ink-800">
                    {tutor.rows[r]?.correct ? "Correct. " : `Correct: ${tutor.rows[r]?.cells.map((c) => c.expected).join(" · ")}. `}
                    {tutor.rows[r]?.explanation}
                  </p>
                )}
              </li>
            ))}
          </ol>
          {onCheck && (
            <Button className="mt-4" size="sm" onClick={onCheck}>
              Check simulation
            </Button>
          )}
          {tutor && (
            <p className="mt-3 text-sm text-ink-800">
              <span className="font-medium">Key point:</span> {tutor.takeaway}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

function CellInput({ cell, value, onChange, subject }: { cell: PublicCell; value: string; onChange: (v: string) => void; subject: string }) {
  const cls = "w-full rounded-md border border-ink-950/20 bg-paper-50 px-2.5 py-2 text-sm text-ink-950";
  if (cell.kind === "select")
    return (
      <select className={cls} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select…</option>
        {cell.options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    );
  return (
    <input
      className={cn(cls, cell.kind === "number" && "text-right tabular-nums")}
      inputMode={cell.kind === "number" ? "decimal" : "text"}
      placeholder={cell.kind === "research" ? (subject === "far" ? "e.g. 606-10-25-1" : subject === "aud" ? "e.g. AU-C 500" : "e.g. 1031") : undefined}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function ScoreReport({
  form,
  results,
  state,
  filter,
  onFilter,
}: {
  form: ExamForm;
  results: Results;
  state: AttemptSave;
  filter: "all" | "incorrect" | "flagged";
  onFilter: (f: "all" | "incorrect" | "flagged") => void;
}) {
  const allMcqs = form.testlets.flatMap((t) => (t.kind === "mcq" ? t.mcqs : []));
  const allSims = form.testlets.flatMap((t) => (t.kind === "tbs" ? t.sims : []));
  const mcqRight = results.mcq.results.filter((r) => r.isCorrect).length;
  const tbsRight = results.sims.reduce((n, s) => n + s.result.correct, 0);
  const tbsRows = results.sims.reduce((n, s) => n + s.result.total, 0);
  const weighted = weightedPercent(mcqRight, allMcqs.length, tbsRight, tbsRows, form.mcqWeight);
  const band = readinessBand(weighted);
  const areas = areaBreakdown(allMcqs.map((q) => ({ area: q.area, correct: !!results.mcq.results.find((r) => r.mcqId === q.id)?.isCorrect })));
  const mcqTimes = allMcqs.map((q) => state.times[`mcq:${q.id}`] ?? 0).filter((n) => n > 0);
  const tbsTimes = allSims.map((s) => state.times[`tbs:${s.slug}`] ?? 0).filter((n) => n > 0);
  const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

  const visible = allMcqs.filter((q) => {
    const g = results.mcq.results.find((r) => r.mcqId === q.id);
    if (filter === "incorrect") return !g?.isCorrect;
    if (filter === "flagged") return !!state.flags[q.id];
    return true;
  });

  return (
    <div>
      <div className="rounded-xl border border-ink-950/10 bg-paper-100 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">Practice score report</p>
        <p className="mt-1 font-display text-4xl font-medium text-ink-950">{weighted}%</p>
        <p className="mt-1 text-sm text-ink-800">
          Multiple choice {mcqPercent(mcqRight, allMcqs.length)}% ({mcqRight}/{allMcqs.length}) · Simulations {tbsPercent(tbsRight, tbsRows)}% ({tbsRight}/{tbsRows} rows) · Weight {Math.round(form.mcqWeight * 100)}/{Math.round((1 - form.mcqWeight) * 100)}
        </p>
        <p className="mt-3 font-medium text-ink-950">{band.label}</p>
        <p className="mt-1 text-sm text-ink-800">{band.detail}</p>
        <p className="mt-3 text-xs leading-relaxed text-ink-400">{SCORE_DISCLAIMER}</p>
      </div>

      <section className="mt-8">
        <h2 className="font-display text-xl font-medium text-ink-950">Blueprint area breakdown</h2>
        <ul className="mt-3 flex flex-col gap-2">
          {areas.map((a) => (
            <li key={a.area} className="flex items-center gap-3 text-sm">
              <span className="w-48 shrink-0 text-ink-800 sm:w-80">{a.area}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink-950/10" aria-hidden>
                <span className="block h-full rounded-full bg-gold-500" style={{ width: `${a.total ? (a.right / a.total) * 100 : 0}%` }} />
              </span>
              <span className="w-14 text-right tabular-nums text-ink-950">
                {a.right}/{a.total}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-xl font-medium text-ink-950">Pacing</h2>
        <p className="mt-2 text-sm text-ink-800">
          Average time per multiple-choice question: {formatClock(avg(mcqTimes))} (target about {formatClock(targetSeconds("mcq") * 1000)}). Average time per simulation: {formatClock(avg(tbsTimes))} (target about {formatClock(targetSeconds("tbs") * 1000)}).
        </p>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-medium text-ink-950">Question review</h2>
          <div className="flex gap-2">
            {(["all", "incorrect", "flagged"] as const).map((f) => (
              <button key={f} type="button" onClick={() => onFilter(f)} className={cn("min-h-11 rounded-lg border px-3 text-sm", filter === f ? "border-brand bg-brand-soft" : "border-ink-950/10")}>
                {f === "all" ? "All" : f === "incorrect" ? "Incorrect" : "Flagged"}
              </button>
            ))}
          </div>
        </div>
        <ol className="mt-4 flex flex-col gap-4">
          {visible.map((q) => {
            const g = results.mcq.results.find((r) => r.mcqId === q.id);
            return (
              <li key={q.id} className="rounded-xl border border-ink-950/10 p-5">
                <p className="text-sm font-medium text-ink-950">
                  {q.question}
                  {state.flags[q.id] ? <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-gold-700">Flagged</span> : null}
                </p>
                <p className="mt-1 text-xs text-ink-400">
                  <Link href={`/cpa/${form.subject.slug}/${q.topic.slug}`} className="underline underline-offset-2">
                    {q.topic.title}
                  </Link>
                </p>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {q.options.map((o) => {
                    const correct = g?.correctOptionId === o.id;
                    const chosenWrong = g?.selectedOptionId === o.id && !correct;
                    return (
                      <li key={o.id} className={cn("flex items-start gap-2 rounded-md border px-3 py-2 text-sm", correct && "border-signal-green/50 bg-signal-green/5", chosenWrong && "border-signal-red/50 bg-signal-red/5", !correct && !chosenWrong && "border-ink-950/10")}>
                        <span className="font-semibold text-ink-400">{o.label}.</span>
                        <span className="flex-1 text-ink-800">{o.text}</span>
                        {correct && <Check className="size-4 shrink-0 text-signal-green" aria-label="Correct answer" />}
                        {chosenWrong && <X className="size-4 shrink-0 text-signal-red" aria-label="Your answer" />}
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 rounded-lg bg-paper-100 p-3 text-sm leading-relaxed text-ink-400">{g?.explanation}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-xl font-medium text-ink-950">Simulations</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {allSims.map((sim) => {
            const r = results.sims.find((s) => s.slug === sim.slug)?.result;
            return (
              <li key={sim.slug} className="rounded-lg border border-ink-950/10 p-4">
                <p className="font-medium text-ink-950">
                  {sim.title} · {r ? `${r.correct} of ${r.total}` : "Not graded"}
                </p>
                {r && (
                  <ol className="mt-2 flex flex-col gap-2 text-sm">
                    {sim.rows.map((row, i) => (
                      <li key={i} className="rounded-md bg-paper-100 p-3">
                        <p className="font-medium">{row.label}</p>
                        <p className="text-ink-800">{r.rows[i]?.explanation}</p>
                      </li>
                    ))}
                  </ol>
                )}
                <Link href={`/cpa/${form.subject.slug}/simulations/${sim.slug}`} className="mt-2 inline-block text-sm text-gold-700 underline underline-offset-2">
                  Open this simulation on its own
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="mt-8">
        <Link href={`/dashboard/practice/${form.subject.slug}`} className="font-medium text-gold-700 underline underline-offset-2">
          Practice weak areas for {form.subject.shortName}
        </Link>
      </p>
    </div>
  );
}

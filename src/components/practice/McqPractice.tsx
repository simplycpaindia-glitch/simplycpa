"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { Flag, Check, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { submitMcqBatch } from "@/lib/actions/mcq";
import { recordAnswers, recordSession } from "@/lib/my-study/store";
import { CONTACT_EMAIL } from "@/lib/site";
import { trackEvent } from "@/lib/analytics/track";

type Option = { id: string; label: string; text: string };
type Question = {
  id: string;
  question: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  options: Option[];
};
type GradedResult = {
  mcqId: string;
  topicId: string | null;
  selectedOptionId: string | null;
  correctOptionId: string | null;
  isCorrect: boolean;
  explanation: string;
  options: { id: string; isCorrect: boolean; rationale: string | null }[];
};

/**
 * Tutor: check each answer as you go and see why each option is right or wrong.
 * Exam: answer the whole set, then submit to see the score and explanations.
 */
type PracticeMode = "tutor" | "exam";
const MODE_KEY = "simplycpa:mcq-mode";

export function McqPractice({
  topicId,
  mode = "TOPIC",
  questions,
  label,
  onGraded,
}: {
  topicId?: string;
  /** Shown in the reader's recent activity, e.g. the topic title. */
  label?: string;
  /** Called after the whole set is graded and saved to the reader's browser. */
  onGraded?: () => void;
  mode?: "TOPIC" | "SUBJECT" | "CUSTOM" | "MOCK" | "INCORRECT_REVIEW" | "BOOKMARKED" | "TIMED";
  questions: Question[];
}) {
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("tutor");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  /** Tutor mode: questions already checked, with their grading. */
  const [checked, setChecked] = useState<Record<string, GradedResult>>({});
  const [submitted, setSubmitted] = useState<{ score: number; total: number; results: GradedResult[] } | null>(null);
  const [reviewIncorrectOnly, setReviewIncorrectOnly] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [checkError, setCheckError] = useState(false);

  // The reader's last choice, read after hydration so server and browser render the same first.
  useEffect(() => {
    const saved = localStorage.getItem(MODE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a one-off read of a stored preference
    if (saved === "tutor" || saved === "exam") setPracticeMode(saved);
  }, []);

  useEffect(() => {
    trackEvent("tool_interaction", { tool_name: "practice-questions", action: "start" });
  }, []);

  function chooseMode(next: PracticeMode) {
    setPracticeMode(next);
    try {
      localStorage.setItem(MODE_KEY, next);
    } catch {
      // Private browsing can refuse storage; the choice still applies to this set.
    }
  }

  const current = questions[index];
  const answeredCount = Object.keys(answers).length;
  const checkedCount = Object.keys(checked).length;
  const tutor = practiceMode === "tutor";
  const currentResult = tutor ? checked[current?.id] : undefined;

  const resultsByMcq = useMemo(() => {
    const map = new Map<string, GradedResult>();
    submitted?.results.forEach((r) => map.set(r.mcqId, r));
    return map;
  }, [submitted]);

  function handleCheck() {
    const selected = answers[current.id];
    if (!selected) return;
    setCheckError(false);
    startTransition(async () => {
      try {
        const res = await submitMcqBatch({ topicId, mode, answers: [{ mcqId: current.id, selectedOptionId: selected }] });
        const result = res.results[0];
        if (!result) return;
        // Saved straight away, so progress counts even if the set is left unfinished.
        recordAnswers([result]);
        setChecked((prev) => ({ ...prev, [current.id]: result }));
      } catch {
        setCheckError(true);
      }
    });
  }

  function handleSubmit() {
    startTransition(async () => {
      const res = await submitMcqBatch({
        topicId,
        mode,
        answers: questions.map((q) => ({ mcqId: q.id, selectedOptionId: answers[q.id] ?? null })),
      });
      const setLabel = label ?? "Practice set";
      if (tutor) {
        // Checked answers are already saved; add the rest, then the set's score.
        recordAnswers(res.results.filter((r) => !checked[r.mcqId]));
        recordSession(setLabel, res.score, res.total);
      } else {
        recordAnswers(res.results, { label: setLabel });
      }
      onGraded?.();
      setSubmitted(res);
      setConfirmOpen(false);
      setIndex(0);
    });
  }

  function handleRetry() {
    setSubmitted(null);
    setAnswers({});
    setChecked({});
    setMarked(new Set());
    setIndex(0);
    setReviewIncorrectOnly(false);
  }

  if (submitted) {
    const visibleQuestions = reviewIncorrectOnly
      ? questions.filter((q) => !resultsByMcq.get(q.id)?.isCorrect)
      : questions;

    return (
      <div>
        <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-3xl font-display font-semibold text-ink-950">
                {submitted.score} / {submitted.total}
              </p>
              <p className="text-sm text-ink-400">
                {Math.round((submitted.score / submitted.total) * 100)}% correct
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="min-h-11 sm:min-h-0" onClick={() => setReviewIncorrectOnly((v) => !v)}>
                {reviewIncorrectOnly ? "Show all" : "Review incorrect only"}
              </Button>
              <Button variant="outline" size="sm" className="min-h-11 sm:min-h-0" onClick={handleRetry}>
                <RotateCcw className="size-3.5" /> Retry set
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {visibleQuestions.map((q) => {
            const result = resultsByMcq.get(q.id);
            if (!result) return null;
            return (
              <div key={q.id} className="rounded-xl border border-ink-950/10 p-5">
                <p className="mb-4 text-sm font-medium text-ink-950">
                  {questions.indexOf(q) + 1}. {q.question}
                </p>
                <GradedOptions question={q} result={result} />
                <Explanation questionId={q.id} text={result.explanation} />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const isLast = index === questions.length - 1;

  return (
    <div>
      <ModeToggle mode={practiceMode} onChange={chooseMode} locked={checkedCount > 0} />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-400">
          Question {index + 1} of {questions.length} ·{" "}
          {tutor ? `${checkedCount} checked` : `${answeredCount} answered`}
        </p>
        <button
          type="button"
          onClick={() =>
            setMarked((prev) => {
              const next = new Set(prev);
              if (next.has(current.id)) {
                next.delete(current.id);
              } else {
                next.add(current.id);
              }
              return next;
            })
          }
          className={cn(
            "flex min-h-11 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium sm:min-h-0",
            marked.has(current.id) ? "bg-gold-500/15 text-gold-700" : "text-ink-400 hover:bg-ink-950/5"
          )}
        >
          <Flag className="size-3.5" /> {marked.has(current.id) ? "Marked" : "Mark for review"}
        </button>
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5">
        {questions.map((q, i) => {
          const done = tutor ? checked[q.id] : undefined;
          return (
            <button
              key={q.id}
              type="button"
              aria-label={`Question ${i + 1}${done ? (done.isCorrect ? ", correct" : ", incorrect") : ""}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => setIndex(i)}
              className={cn(
                "flex size-10 items-center justify-center rounded-md text-xs font-medium border sm:size-8",
                i === index && "border-ink-950 text-ink-950",
                i !== index && done?.isCorrect && "border-signal-green/40 bg-signal-green/10 text-signal-green",
                i !== index && done && !done.isCorrect && "border-signal-red/40 bg-signal-red/10 text-signal-red",
                i !== index && !done && answers[q.id] && (tutor ? "border-ink-950/30 text-ink-800" : "border-signal-green/40 bg-signal-green/10 text-signal-green"),
                i !== index && !done && !answers[q.id] && marked.has(q.id) && "border-gold-500/40 bg-gold-500/10 text-gold-700",
                i !== index && !done && !answers[q.id] && !marked.has(q.id) && "border-ink-950/10 text-ink-400"
              )}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-ink-950/10 bg-paper-50 p-6">
        <p className="mb-5 text-base font-medium text-ink-950 leading-relaxed">
          {current.question}
        </p>
        {currentResult ? (
          <>
            <p className={cn("mb-3 text-sm font-semibold", currentResult.isCorrect ? "text-signal-green" : "text-signal-red")} role="status">
              {currentResult.isCorrect ? "Correct." : "Not quite. The correct answer is marked below."}
            </p>
            <GradedOptions question={current} result={currentResult} />
            <Explanation questionId={current.id} text={currentResult.explanation} />
          </>
        ) : (
          <div className="flex flex-col gap-2">
            {current.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={answers[current.id] === opt.id}
                onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: opt.id }))}
                className={cn(
                  "flex items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors hover:border-ink-950/30 hover:bg-ink-950/[0.03]",
                  answers[current.id] === opt.id ? "border-ink-950/40 bg-ink-950/[0.03]" : "border-ink-950/10"
                )}
              >
                <span className="mt-0.5 font-semibold text-ink-400">{opt.label}.</span>
                <span className="flex-1 text-ink-800">{opt.text}</span>
              </button>
            ))}
          </div>
        )}
        {tutor && !currentResult && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="sm" className="min-h-11 sm:min-h-0" onClick={handleCheck} disabled={!answers[current.id] || isPending}>
              {isPending ? "Checking…" : "Check answer"}
            </Button>
            {checkError && (
              <span className="text-sm text-signal-red">Couldn&apos;t check that answer. Check your connection and try again.</span>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <Button variant="outline" size="sm" className="min-h-11 sm:min-h-0" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
          Previous
        </Button>
        {!isLast ? (
          <Button
            variant={currentResult ? "primary" : "outline"}
            size="sm"
            className="min-h-11 sm:min-h-0"
            onClick={() => setIndex((i) => i + 1)}
          >
            Next
          </Button>
        ) : (
          <Button size="sm" className="min-h-11 sm:min-h-0" onClick={() => setConfirmOpen(true)}>
            {tutor ? "Finish set" : "Submit"}
          </Button>
        )}
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="mcq-confirm-title">
          <div className="w-full max-w-sm rounded-xl bg-paper-50 p-6">
            <h3 id="mcq-confirm-title" className="font-semibold text-ink-950">
              {tutor ? "Finish this set?" : "Submit this set?"}
            </h3>
            <p className="mt-2 text-sm text-ink-400">
              {tutor
                ? `You've checked ${checkedCount} of ${questions.length} questions.`
                : `You've answered ${answeredCount} of ${questions.length} questions.`}
              {(tutor ? checkedCount : answeredCount) < questions.length &&
                (tutor ? " Questions you haven't checked count as incorrect." : " Unanswered questions will be marked incorrect.")}
            </p>
            <div className="mt-5 flex gap-2 justify-end">
              <Button variant="outline" size="sm" onClick={() => setConfirmOpen(false)}>
                Keep going
              </Button>
              <Button size="sm" onClick={handleSubmit} disabled={isPending}>
                {isPending ? "Grading…" : tutor ? "Finish" : "Submit"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ModeToggle({ mode, onChange, locked }: { mode: PracticeMode; onChange: (m: PracticeMode) => void; locked: boolean }) {
  const choices: { value: PracticeMode; label: string; hint: string }[] = [
    { value: "tutor", label: "Tutor", hint: "Check each answer as you go" },
    { value: "exam", label: "Exam", hint: "Answers after you submit" },
  ];
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <div role="radiogroup" aria-label="Practice mode" className="inline-flex rounded-lg border border-ink-950/15 p-0.5">
        {choices.map((c) => (
          <button
            key={c.value}
            type="button"
            role="radio"
            aria-checked={mode === c.value}
            disabled={locked && mode !== c.value}
            onClick={() => onChange(c.value)}
            className={cn(
              "min-h-11 rounded-md px-4 text-sm font-medium transition-colors sm:min-h-9 disabled:opacity-40",
              mode === c.value ? "bg-ink-950 text-paper-50" : "text-ink-800 hover:bg-ink-950/5"
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-ink-400">
        {locked
          ? "Tutor mode for this set. Retry it to switch."
          : choices.find((c) => c.value === mode)?.hint}
      </p>
    </div>
  );
}

/** Every option with its grading and, where written, why it is right or wrong. */
function GradedOptions({ question, result }: { question: Question; result: GradedResult }) {
  return (
    <div className="flex flex-col gap-2">
      {question.options.map((opt) => {
        const graded = result.options.find((o) => o.id === opt.id);
        const isSelected = result.selectedOptionId === opt.id;
        return (
          <div
            key={opt.id}
            className={cn(
              "rounded-lg border px-4 py-2.5 text-sm",
              graded?.isCorrect && "border-signal-green/50 bg-signal-green/5",
              isSelected && !graded?.isCorrect && "border-signal-red/50 bg-signal-red/5",
              !graded?.isCorrect && !isSelected && "border-ink-950/10"
            )}
          >
            <div className="flex items-start gap-3">
              <span className="font-semibold text-ink-400">{opt.label}.</span>
              <span className="flex-1 text-ink-800">{opt.text}</span>
              {graded?.isCorrect && <Check className="size-4 text-signal-green shrink-0" aria-label="Correct answer" />}
              {isSelected && !graded?.isCorrect && <X className="size-4 text-signal-red shrink-0" aria-label="Your answer" />}
            </div>
            {graded?.rationale && (
              <p className="mt-1.5 pl-6 text-xs leading-relaxed text-ink-400">
                <span className="font-semibold">{graded.isCorrect ? "Why it's right: " : "Why it's wrong: "}</span>
                {/* Many rationales open with "Correct —", which the label already says. */}
                {graded.rationale.replace(/^(Correct|Incorrect)\s*[—–:-]\s*(\S)/, (_, _word, first: string) => first.toUpperCase())}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Explanation({ questionId, text }: { questionId: string; text: string }) {
  const subject = encodeURIComponent(`Error in question ${questionId}`);
  const body = encodeURIComponent(`Question ID: ${questionId}\nPage: ${typeof window === "undefined" ? "" : window.location.pathname}\n\nWhat's wrong:\n`);
  return (
    <div className="mt-3">
      {text && <p className="rounded-lg bg-paper-100 p-3 text-sm text-ink-400 leading-relaxed">{text}</p>}
      <a
        href={`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`}
        className="mt-2 inline-flex min-h-11 items-center text-xs text-ink-400 underline underline-offset-2 hover:text-ink-950 sm:min-h-0"
      >
        Report an error in this question
      </a>
    </div>
  );
}

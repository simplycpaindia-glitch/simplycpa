/**
 * Browser-only persistence for exam simulator attempts, history and best scores.
 * Nothing is sent to a server.
 */
import {
  ATTEMPT_KEY,
  BEST_KEY,
  HISTORY_KEY,
  type HistoryEntry,
  type SimMode,
  type SimSection,
} from "@/lib/exam-simulator";

export type AttemptSave = {
  seed: string;
  mode: SimMode;
  section: SimSection;
  endsAt: number | null;
  pausedLeft: number | null;
  paused: boolean;
  breakEndsAt: number | null;
  breakOffered: boolean;
  testlet: number;
  index: number;
  startedAt: number;
  mcq: Record<string, string>;
  sims: Record<string, string[][]>;
  flags: Record<string, boolean>;
  struck: Record<string, string[]>;
  times: Record<string, number>;
  sheet: Record<string, string>;
};

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or quota: the exam still runs for this session.
  }
}

export function loadAttempt(section: string, mode: SimMode): AttemptSave | null {
  return read<AttemptSave>(ATTEMPT_KEY(section, mode));
}

export function saveAttempt(state: AttemptSave) {
  write(ATTEMPT_KEY(state.section, state.mode), state);
}

export function clearAttempt(section: string, mode: SimMode) {
  try {
    localStorage.removeItem(ATTEMPT_KEY(section, mode));
  } catch {}
}

export function loadHistory(): HistoryEntry[] {
  return read<HistoryEntry[]>(HISTORY_KEY) ?? [];
}

export function recordHistory(entry: HistoryEntry) {
  const next = [entry, ...loadHistory()].slice(0, 60);
  write(HISTORY_KEY, next);
  const best = read<{ weighted: number; at: string }>(BEST_KEY(entry.section));
  if (!best || entry.weighted > best.weighted) write(BEST_KEY(entry.section), { weighted: entry.weighted, at: entry.at });
}

export function loadBest(section: string): { weighted: number; at: string } | null {
  return read(BEST_KEY(section));
}

export function inProgressModes(section: string): SimMode[] {
  return (["full", "mini", "tutor"] as SimMode[]).filter((m) => !!loadAttempt(section, m));
}

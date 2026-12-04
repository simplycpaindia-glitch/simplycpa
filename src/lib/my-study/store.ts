"use client";

/**
 * "My study": progress, saved topics, the mistake book and the Question of the Day streak,
 * kept in the reader's own browser (localStorage). No account and no database, so nothing
 * here can take the site down, and nothing leaves the device. Readers can download a backup
 * and load it on another device.
 */
import { useSyncExternalStore } from "react";
import { istDate } from "@/lib/qotd";

const KEY = "simplycpa:my-study";
/** Oldest attempts are dropped beyond this (about 1 MB), well inside the browser's limit. */
const MAX_ATTEMPTS = 10_000;
const MAX_SESSIONS = 100;

/** One answered question. Short keys keep storage small. */
export type Attempt = { m: string; t: string; c: boolean; at: number };
export type SessionRow = { label: string; score: number; total: number; at: number };

export type StudyData = {
  v: 1;
  attempts: Attempt[];
  sessions: SessionRow[];
  /** topicId → when it was marked studied / revised / saved. */
  studied: Record<string, number>;
  revised: Record<string, number>;
  saved: Record<string, number>;
  /** India-time date → the Question of the Day answered on that same day. */
  qotd: Record<string, string>;
};

export const EMPTY: StudyData = { v: 1, attempts: [], sessions: [], studied: {}, revised: {}, saved: {}, qotd: {} };

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
const numMap = (x: unknown) =>
  isObj(x) ? Object.fromEntries(Object.entries(x).filter(([, v]) => typeof v === "number")) as Record<string, number> : {};

/** Reads untrusted JSON (storage or a backup file) into a valid shape, dropping anything malformed. */
export function parseStudyData(raw: string | null): StudyData {
  if (!raw) return EMPTY;
  try {
    const d = JSON.parse(raw);
    if (!isObj(d)) return EMPTY;
    return {
      v: 1,
      attempts: Array.isArray(d.attempts)
        ? d.attempts.filter(
            (a): a is Attempt =>
              isObj(a) && typeof a.m === "string" && typeof a.t === "string" && typeof a.c === "boolean" && typeof a.at === "number",
          )
        : [],
      sessions: Array.isArray(d.sessions)
        ? d.sessions.filter(
            (s): s is SessionRow =>
              isObj(s) && typeof s.label === "string" && typeof s.score === "number" && typeof s.total === "number" && typeof s.at === "number",
          )
        : [],
      studied: numMap(d.studied),
      revised: numMap(d.revised),
      saved: numMap(d.saved),
      qotd: isObj(d.qotd)
        ? (Object.fromEntries(Object.entries(d.qotd).filter(([k, v]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === "string")) as Record<string, string>)
        : {},
    };
  } catch {
    return EMPTY;
  }
}

/** Combines two copies (e.g. this browser and a backup) without losing or doubling anything. */
export function mergeStudyData(a: StudyData, b: StudyData): StudyData {
  const attempts = new Map<string, Attempt>();
  for (const x of [...a.attempts, ...b.attempts]) attempts.set(`${x.m}|${x.at}`, x);
  const sessions = new Map<string, SessionRow>();
  for (const x of [...a.sessions, ...b.sessions]) sessions.set(`${x.label}|${x.at}`, x);
  const earliest = (x: Record<string, number>, y: Record<string, number>) => {
    const out = { ...x };
    for (const [k, v] of Object.entries(y)) out[k] = k in out ? Math.min(out[k], v) : v;
    return out;
  };
  return trim({
    v: 1,
    attempts: [...attempts.values()].sort((p, q) => p.at - q.at),
    sessions: [...sessions.values()].sort((p, q) => p.at - q.at),
    studied: earliest(a.studied, b.studied),
    revised: earliest(a.revised, b.revised),
    saved: earliest(a.saved, b.saved),
    qotd: { ...b.qotd, ...a.qotd },
  });
}

function trim(d: StudyData): StudyData {
  return {
    ...d,
    attempts: d.attempts.length > MAX_ATTEMPTS ? d.attempts.slice(-MAX_ATTEMPTS) : d.attempts,
    sessions: d.sessions.length > MAX_SESSIONS ? d.sessions.slice(-MAX_SESSIONS) : d.sessions,
  };
}

// ── Storage, shared by every component on the page ──

let cacheRaw: string | null | undefined;
let cacheData: StudyData = EMPTY;
const listeners = new Set<() => void>();

function read(): StudyData {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    // Storage blocked (private mode in some browsers): behave as empty.
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cacheData = parseStudyData(raw);
  }
  return cacheData;
}

function write(update: (d: StudyData) => StudyData) {
  let next = trim(update(read()));
  let raw = JSON.stringify(next);
  try {
    localStorage.setItem(KEY, raw);
  } catch {
    // Out of space: keep the newer half of the answer history and try once more.
    next = { ...next, attempts: next.attempts.slice(Math.floor(next.attempts.length / 2)) };
    raw = JSON.stringify(next);
    try {
      localStorage.setItem(KEY, raw);
    } catch {
      // Still can't save; keep it for this visit only.
    }
  }
  cacheRaw = raw;
  cacheData = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed it.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The reader's data. Empty during server rendering and hydration, then the real data. */
export function useStudyData(): StudyData {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

const noop = () => () => {};
/** False on the server and during hydration, so pages can avoid flashing "nothing yet". */
export function useHydrated(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}

// ── Actions ──

/**
 * Records graded answers. Blank answers in a submitted set are skipped, not mistakes, so
 * they neither add to nor reset the mistake book. `session` adds a line to recent activity.
 */
export function recordAnswers(
  results: { mcqId: string; topicId: string | null; selectedOptionId: string | null; isCorrect: boolean }[],
  session?: { label: string },
) {
  const at = Date.now();
  write((d) => ({
    ...d,
    attempts: [
      ...d.attempts,
      ...results
        .filter((r) => r.selectedOptionId != null && r.topicId)
        .map((r) => ({ m: r.mcqId, t: r.topicId as string, c: r.isCorrect, at })),
    ],
    sessions: session
      ? [...d.sessions, { label: session.label, score: results.filter((r) => r.isCorrect).length, total: results.length, at }]
      : d.sessions,
  }));
}

/** A finished set's score for recent activity, when its answers were recorded one by one (tutor mode). */
export function recordSession(label: string, score: number, total: number) {
  write((d) => ({ ...d, sessions: [...d.sessions, { label, score, total, at: Date.now() }] }));
}

/** Counts towards the streak only when answered on the question's own (India-time) day. */
export function recordQotd(date: string, mcqId: string) {
  if (date !== istDate(new Date())) return;
  write((d) => (d.qotd[date] ? d : { ...d, qotd: { ...d.qotd, [date]: mcqId } }));
}

function toggle(field: "studied" | "revised" | "saved", topicId: string) {
  write((d) => {
    const next = { ...d[field] };
    if (next[topicId]) delete next[topicId];
    else next[topicId] = Date.now();
    return { ...d, [field]: next };
  });
}
export const toggleStudied = (topicId: string) => toggle("studied", topicId);
export const toggleRevised = (topicId: string) => toggle("revised", topicId);
export const toggleSaved = (topicId: string) => toggle("saved", topicId);

export function exportStudyData(): string {
  return JSON.stringify({ app: "simplycpa", exportedAt: new Date().toISOString(), ...read() });
}

/** Merges a backup into this browser. Returns how many answers it added, or null if the file isn't a backup. */
export function importStudyData(text: string): number | null {
  let looksRight = false;
  try {
    const raw = JSON.parse(text);
    looksRight = isObj(raw) && raw.app === "simplycpa";
  } catch {}
  if (!looksRight) return null;
  const incoming = parseStudyData(text);
  const before = read().attempts.length;
  write((d) => mergeStudyData(d, incoming));
  return read().attempts.length - before;
}

export function clearStudyData() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  cacheRaw = undefined;
  cacheData = EMPTY;
  listeners.forEach((l) => l());
}

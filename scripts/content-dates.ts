// Records when each piece of content last changed, in prisma/seed-data/content-dates.json.
// Content whose fingerprint changed (or is new) gets today's date; everything else keeps its date,
// so the sitemap and "Last updated" lines only move when the content really does.
//
//   npm run content:dates            update the file (run before committing content changes)
//   npm run content:dates -- --check  fail if the file is out of date
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { contentFingerprints } from "../src/lib/content-store/fingerprints";

type Ledger = Record<string, { hash: string; date: string }>;

const FILE = "prisma/seed-data/content-dates.json";
const check = process.argv.includes("--check");
const ledger: Ledger = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const current = contentFingerprints();
const now = new Date().toISOString();

const changed = Object.keys(current).filter((k) => ledger[k]?.hash !== current[k]);
const changedSet = new Set(changed);
const removed = Object.keys(ledger).filter((k) => !(k in current));

if (check) {
  if (changed.length || removed.length) {
    console.error(`${FILE} is out of date: ${changed.length} changed, ${removed.length} removed. Run: npm run content:dates`);
    for (const k of changed.slice(0, 20)) console.error(`  ${k}`);
    process.exit(1);
  }
  console.log(`${FILE} is up to date (${Object.keys(current).length} entries).`);
} else {
  const next: Ledger = {};
  for (const k of Object.keys(current).sort()) next[k] = changedSet.has(k) ? { hash: current[k], date: now } : ledger[k];
  writeFileSync(FILE, JSON.stringify(next, null, 1) + "\n");
  console.log(`${changed.length} dated today, ${removed.length} removed, ${Object.keys(next).length} entries.`);
}

/**
 * Checks the topic blocks (worked entries, traps, related topics, references) and the
 * simulation walkthroughs: every key points at real content and nothing is empty.
 *
 *   npm run test:extras
 */
import { far } from "./seed-data/far";
import { aud } from "./seed-data/aud";
import { reg } from "./seed-data/reg";
import { bar } from "./seed-data/bar";
import { isc } from "./seed-data/isc";
import { tcp } from "./seed-data/tcp";
import { allTopicExtras } from "../src/lib/content/topic-extras";
import { SIM_APPROACHES } from "../src/lib/tbs/approaches";
import { farSimulations } from "../src/lib/tbs/data/far";
import { audSimulations } from "../src/lib/tbs/data/aud";
import { regSimulations } from "../src/lib/tbs/data/reg";
import { barSimulations } from "../src/lib/tbs/data/bar";
import { iscSimulations } from "../src/lib/tbs/data/isc";
import { tcpSimulations } from "../src/lib/tbs/data/tcp";

let failed = 0;
const fail = (msg: string) => {
  failed++;
  console.log(`FAIL  ${msg}`);
};

const sections = [far, aud, reg, bar, isc, tcp];
const topics = new Set(sections.flatMap((s) => s.topics.map((t) => `${s.slug}/${t.slug}`)));
const covered = new Set<string>();

for (const { subject, topic, extras } of allTopicExtras()) {
  const key = `${subject}/${topic}`;
  covered.add(key);
  if (!topics.has(key)) fail(`${key}: no such topic`);
  if (!extras.traps?.length && !extras.journalEntries?.length) fail(`${key}: needs traps or journal entries`);
  for (const r of extras.related ?? []) {
    if (!topics.has(`${subject}/${r}`)) fail(`${key}: related topic ${r} doesn't exist`);
    if (r === topic) fail(`${key}: relates to itself`);
  }
  for (const je of extras.journalEntries ?? []) {
    const num = (s: string) => (s ? Number(s.replace(/,/g, "")) : 0);
    const dr = je.lines.reduce((sum, [, d]) => sum + num(d), 0);
    const cr = je.lines.reduce((sum, [, , c]) => sum + num(c), 0);
    if (Number.isNaN(dr) || Number.isNaN(cr) || dr !== cr) fail(`${key}: "${je.title}" doesn't balance (${dr} vs ${cr})`);
  }
  for (const c of extras.citations ?? []) if (c.href && !/^https:\/\//.test(c.href)) fail(`${key}: citation link must be https`);
}
for (const t of topics) if (!covered.has(t)) fail(`${t}: no topic blocks yet`);

const sims = [...farSimulations, ...audSimulations, ...regSimulations, ...barSimulations, ...iscSimulations, ...tcpSimulations];
const simKeys = new Set(sims.map((s) => `${s.subject}/${s.slug}`));
for (const [key, steps] of Object.entries(SIM_APPROACHES)) {
  if (!simKeys.has(key)) fail(`approach ${key}: no such simulation`);
  if (steps.length < 3) fail(`approach ${key}: needs at least 3 steps`);
}
for (const s of sims) if (!s.approach && !SIM_APPROACHES[`${s.subject}/${s.slug}`]) fail(`${s.subject}/${s.slug}: no walkthrough yet`);

console.log(failed ? `\n${failed} failed` : `\nAll passed: ${covered.size} topics, ${sims.length} simulations`);
process.exit(failed ? 1 : 0);

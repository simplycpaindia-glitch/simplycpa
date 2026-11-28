// Records the first-published date of every blog post in prisma/seed-data/blog-dates.json,
// taken from the git commit that first added the post's slug. Existing dates are kept,
// so a post's date never moves once recorded.
//
//   npm run content:blog-dates
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const FILE = "prisma/seed-data/blog-dates.json";
const dates = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const log = execSync("git log --reverse --format=@@%cI -p -- prisma/seed-data/blog*.ts", { maxBuffer: 1 << 30 }).toString();
let date = null;
let added = 0;
for (const line of log.split("\n")) {
  if (line.startsWith("@@") && !line.startsWith("@@ ")) { date = line.slice(2); continue; }
  const m = line.startsWith("+") && line.match(/slug: "([^"]+)"/);
  if (m && date && !dates[m[1]]) { dates[m[1]] = date; added++; }
}
const sorted = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(FILE, JSON.stringify(sorted, null, 2) + "\n");
console.log(`${added} new date(s); ${Object.keys(sorted).length} posts dated.`);

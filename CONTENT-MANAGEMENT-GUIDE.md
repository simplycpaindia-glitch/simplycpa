# Content Management Guide

SimplyCPA has no database and no admin panel. Every page is built from files in this
repository. To change the site, edit a file, commit and push to `main`: Netlify rebuilds
and publishes the site in a few minutes.

## Where each kind of content lives

| What | File(s) |
|---|---|
| Blog articles | `prisma/seed-data/blog-*.ts` (listed in `prisma/seed-data/blog.ts`) |
| Study material and quick sheets (revision notes) | `prisma/seed-data/content/<section>/<topic>.ts` |
| Sections and topics (titles, order, blueprint area) | `prisma/seed-data/far.ts`, `aud.ts`, `reg.ts`, `bar.ts`, `isc.ts`, `tcp.ts` |
| Practice questions (MCQs) | `prisma/seed-data/mcq-bank/*.ts`, keyed by topic slug |
| Simulations | `src/lib/tbs/data/*.ts` |
| Glossary | `src/lib/glossary/data/*.ts` |
| FAQs | `prisma/seed-data/faqs*.ts` |
| Fees, testing locations, sources, short updates | `prisma/seed-data/facts.ts` |
| The CPA Pulse (news) | `src/lib/pulse/articles.ts`. Follow `docs/PULSE-WORKFLOW.md` |
| State board pages | `src/lib/state-boards.ts` |
| Pass rates, score dates, licensure pathways | `src/lib/trackers/*.ts` |
| Student tools list | `src/lib/tools.ts` |
| FAQ and article category descriptions | `src/lib/faq.ts`, `src/lib/blog.ts` |

## How do I publish a blog article?

1. Add the article to one of the `prisma/seed-data/blog-*.ts` files (or a new file that you
   add to the list in `blog.ts`). It needs a unique `slug`, `title`, `excerpt`, `category`,
   `content` (HTML) and `crux` (4–6 takeaways).
2. Commit it, then run `npm run content:blog-dates` and commit the change to
   `prisma/seed-data/blog-dates.json`. This records the article's publish date. A post
   without a recorded date shows the date of the latest deploy until you do this.
3. Push to `main`.

## How do I add practice questions?

Add them to the right `prisma/seed-data/mcq-bank/*.ts` file under the topic's slug. Each
needs exactly one correct option and an explanation. Then run:

```
npm run mcq:validate
```

A question is identified by its topic and exact wording, so editing the wording of an
existing question gives it a new identity (only matters for links to old Question of the
Day pages).

## How do I add a simulation?

Add it to the relevant `src/lib/tbs/data/*.ts` file and run `npm run test:tbs`.

## Checks to run before pushing

```
npm run mcq:validate     # question bank structure
npm run content:check    # abbreviations are introduced before use
npm run content:spelling # US spelling only (practice, license, center, -ize)
npm run test:tbs         # simulations
npm run test:glossary    # glossary
npm run test:trackers    # pass rates, score dates, pathways
npm run build            # the whole site builds
```

## Monthly re-check (about an hour)

1. Fees: NASBA's international page and one state page. Update `prisma/seed-data/facts.ts` and any Pulse fee story.
2. Trackers: pass rates (after each quarter), score release dates, licensure pathways.
3. State boards: re-read the nine NASBA pages.
4. Pulse: re-read the sources of stories from the last 90 days and reset `verified`.
5. The exchange rate in `src/lib/india.ts`.

## Publishing checklist

- [ ] No spelling or grammar errors
- [ ] MCQs: exactly one correct answer, all four options filled in, explanation written
- [ ] Any fact that can change (a fee, a deadline, a rule) links to or matches what's on `/sources` or `/fees` rather than being restated as a fixed number in prose

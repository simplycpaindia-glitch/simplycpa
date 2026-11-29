# SimplyCPA

A research-backed US CPA Exam study site for Indian CA students, commerce graduates and
working professionals: study material, quick sheets, MCQ practice, simulations, mock
exams and guides, organised around the CPA Exam structure (3 Core sections + 1 Discipline).

To add or change content, see [CONTENT-MANAGEMENT-GUIDE.md](CONTENT-MANAGEMENT-GUIDE.md).
For the research behind the content, see [docs/RESEARCH.md](docs/RESEARCH.md).

## How it works

- **Next.js 16** (App Router) + **TypeScript**, Tailwind CSS v4, hosted on **Netlify**.
- **Study content needs no database.** All content lives in files (`prisma/seed-data/` and
  `src/lib/`). At build time `src/lib/content-store` loads those files into memory, and pages
  query them through `prisma` (`src/lib/prisma.ts`), which answers the same read queries
  Prisma would.
- `prisma/schema.prisma` is kept only to generate TypeScript types for that content
  (`npm run types:generate`, which also runs on install). Nothing connects to a database.
- Practice answers are graded by server actions (`src/lib/actions/`), so correct answers never
  reach the browser before the reader submits. The server saves nothing.
- The study wall (`/what-i-studied`) and topic discussions use Supabase, and nothing else
  does: see [docs/COMMUNITY-SETUP.md](docs/COMMUNITY-SETUP.md). Without its keys they show
  "opening soon" and the rest of the site is unchanged.
- Progress (studied/revised topics, saved topics, the mistake book, Question of the Day streak,
  recent activity) lives in the reader's own browser (`src/lib/my-study/`, localStorage) and
  shows on `/dashboard`. Readers can download a backup and restore it on another device.
- Pages are pre-rendered at build time. Pages that depend on the date (Question of the Day,
  weekly mini-mocks, monthly mock exams and readiness checks, the home page) are rebuilt
  hourly.

## Setup

```
npm install
cp .env.example .env   # NEXT_PUBLIC_SITE_URL; Supabase keys only for the community
npm run dev
```

Visit `http://localhost:3000`.

## Common tasks

| Task | Command |
|---|---|
| Record publish dates for new blog posts | `npm run content:blog-dates` |
| Check the question bank | `npm run mcq:validate` |
| Check abbreviations | `npm run content:check` |
| Tests | `npm run test:learning`, `test:tbs`, `test:glossary`, `test:trackers`, `test:my-study`, `test:community` |
| Lint | `npm run lint` |
| Production build | `npm run build` |

## Deployment (Netlify)

Netlify builds every push to `main` with `npm run build`, using its Next.js runtime. The
required environment variable is `NEXT_PUBLIC_SITE_URL`, set to the production domain. The
three Supabase variables switch on the study wall and discussions (see docs/COMMUNITY-SETUP.md).
IndexNow pings run only on Netlify's production deploys (`next.config.ts` captures Netlify's
`CONTEXT` at build time).

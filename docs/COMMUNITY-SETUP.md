# Community setup: study wall and topic discussions (Supabase)

## What uses the database, and what doesn't

Supabase is used **only** for the community:

- the study wall (`/what-i-studied`, member pages, posting, "helpful", reports),
- the Discussion tab on topic pages,
- sign-in (Google or an email code), `/welcome`, `/account`,
- moderation (`/admin/moderation`).

Everything else (study material, MCQs, mocks, simulations, quick sheets, blog, tools, and
each reader's progress, which lives in their browser) is built from files and **never talks
to Supabase**. If Supabase is slow, paused or down, the community shows a "taking a short
break" message and the rest of the site carries on as normal.

How it is kept that way:

- The header and footer have plain links only; no page asks "who is signed in?" except the
  community pages.
- Topic pages stay static. The Discussion tab loads its comments only when it's opened.
- Public wall pages and comments are cached on Netlify (wall: 1 minute, comments:
  5 minutes, cleared at once when someone posts), so traffic spikes don't become database
  spikes.
- Every Supabase request times out after 6 seconds instead of hanging.
- Supabase is reached over HTTPS (its API), not a pooled Postgres connection, so there are no
  connection limits to run out of.
- All Supabase code is in `src/lib/community/`, `src/lib/actions/{wall,topic-comments,moderation}.ts`,
  `src/components/community/` and `src/proxy.ts` (which only runs on `/account`, `/welcome`
  and `/admin/*`).

Until the keys below are set, the wall and sign-in pages say "opening soon" and topic pages
have no Discussion tab.

## 1. Create the tables (once)

Supabase dashboard → **SQL Editor** → **New query** → paste all of
`supabase/migrations/0001_community.sql` → **Run**.

It creates the tables, locks them so the browser key can't read or write any of them, and
adds two functions that enforce the per-person posting limits inside the database.

## 2. Sign-in settings (Supabase → Authentication)

**URL configuration**

- Site URL: `https://www.simplycpa.in`
- Redirect URLs: add `https://www.simplycpa.in/auth/callback` and
  `http://localhost:3000/auth/callback` (for local testing).

**Email codes**

1. Sign In / Providers → **Email**: enabled. Leave "Confirm email" on; entering the code
   confirms the address.
2. Without custom SMTP (step 3), Supabase sends its default email with a sign-in **link**,
   and the site handles that (the link returns through `/auth/callback`). Once custom SMTP is
   on, the templates become editable: Emails → Templates → **Magic link or OTP**, add the
   code so people can also type it, e.g.

   ```html
   <h2>Your SimplyCPA sign-in code</h2>
   <p>Enter this code to sign in: <strong>{{ .Token }}</strong></p>
   <p>It expires in one hour. If you didn't ask for it, ignore this email.</p>
   ```

   Do the same for the **Confirm signup** template (first-time sign-ins use it).
3. **Custom SMTP (needed for real use).** Supabase's built-in sender only sends a few emails
   an hour. Use Resend (free tier): verify your domain in Resend, create an API key, then in
   Supabase → Authentication → Emails → SMTP settings: host `smtp.resend.com`, port `465`,
   user `resend`, password = the Resend API key, sender e.g. `signin@mail.simplycpa.in`.

**Google**

1. Google Cloud Console → APIs & Services → OAuth consent screen: *External*, app name
   "SimplyCPA", scopes `email`, `profile`, `openid`.
2. Credentials → Create credentials → OAuth client ID → *Web application*. Authorised
   redirect URI: the callback URL Supabase shows on its Google provider page
   (`https://<project>.supabase.co/auth/v1/callback`).
3. Supabase → Sign In / Providers → **Google**: enable, paste the client ID and secret.
4. In Netlify, add `NEXT_PUBLIC_GOOGLE_SIGNIN` = `on` and redeploy. The "Continue with Google"
   button only appears once this is set, so it never shows before Google works.

## 3. Keys in Netlify

Supabase → Project Settings → **API Keys**. In Netlify → Site configuration → Environment
variables, add:

| Variable | Value | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL (`https://<project>.supabase.co`) | Public |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (`sb_publishable_…`), or the legacy `anon` key | Public; can't read any table |
| `SUPABASE_SECRET_KEY` | Secret key (`sb_secret_…`), or the legacy `service_role` key | **Secret.** Mark it secret in Netlify; never prefix with `NEXT_PUBLIC_` |

The `NEXT_PUBLIC_` values are built into the site, so **trigger a new deploy** after adding
them (Deploys → Trigger deploy).

## 4. Make yourself a moderator

Sign in on the live site, choose a username, then in the Supabase SQL Editor:

```sql
update public.profiles set role = 'ADMIN' where username = 'your_username';
```

`/admin/moderation` then shows held posts and comments, reports, rejected attempts and
suspended members. Moderators can approve, remove, pin comments, and suspend members.

## How moderation works

- Every post and comment runs through the same automatic checks as before (links, contact
  details, explicit or abusive words including disguised spellings, spam patterns, exam
  question trading). Failing posts are rejected with the reason; a few borderline ones are
  held for a person.
- Limits: 3 wall posts and 10 comments per person in any 24 hours, enforced in the database.
- Posts reported by 3 established members are hidden until a moderator looks.
- The rules are published on `/community-guidelines`.

## Costs

Supabase's free plan covers a small community comfortably. Free projects pause after about a
week with no activity; the wall then shows "taking a short break" until you resume it in the
dashboard (the rest of the site is unaffected). Once members rely on it, the Pro plan avoids
pausing. Check Supabase's current pricing before upgrading.

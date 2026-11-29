-- SimplyCPA community: the study wall and topic comments. Nothing else on the site uses
-- this database. Run once in the Supabase SQL editor (Dashboard → SQL → New query).
--
-- Security model: Row Level Security is on for every table with NO policies, and the
-- public roles have no grants, so the browser's anon/publishable key can't read or write
-- anything here. Only the site's server (secret / service_role key) touches these tables,
-- after running its own checks.

-- ── Members ──────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id                     uuid primary key references auth.users (id) on delete cascade,
  username               text unique check (username ~ '^[a-z0-9_]{3,20}$'),
  role                   text not null default 'STUDENT' check (role in ('STUDENT', 'MODERATOR', 'ADMIN')),
  age_confirmed_at       timestamptz,
  guidelines_accepted_at timestamptz,
  guidelines_version     text,
  marketing_opt_in       boolean not null default false,
  marketing_opt_in_at    timestamptz,
  is_banned              boolean not null default false,
  banned_at              timestamptz,
  banned_reason          text,
  created_at             timestamptz not null default now()
);

-- ── Study wall ───────────────────────────────────────────────────────────────
create table if not exists public.wall_posts (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles (id) on delete cascade,
  body         text not null check (char_length(body) <= 4000),
  tag          text not null default 'GENERAL',
  status       text not null default 'PUBLISHED'
               check (status in ('PUBLISHED', 'HELD_FOR_REVIEW', 'HIDDEN_BY_REPORTS', 'REMOVED')),
  flag_reasons text[] not null default '{}',
  content_hash text not null,
  study_hours  numeric(5, 1) check (study_hours is null or (study_hours >= 0.5 and study_hours <= 100)),
  reviewed_at  timestamptz,
  reviewed_by  uuid,
  created_at   timestamptz not null default now()
);
create index if not exists wall_posts_feed on public.wall_posts (status, created_at desc, id desc);
create index if not exists wall_posts_user on public.wall_posts (user_id, created_at desc);
create index if not exists wall_posts_tag on public.wall_posts (tag, status, created_at desc);
create index if not exists wall_posts_hash on public.wall_posts (content_hash, created_at desc);

create table if not exists public.wall_reactions (
  post_id    uuid not null references public.wall_posts (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
create index if not exists wall_reactions_user on public.wall_reactions (user_id);

create table if not exists public.wall_reports (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.wall_posts (id) on delete cascade,
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  reason      text not null,
  details     text,
  resolved_at timestamptz,
  created_at  timestamptz not null default now(),
  unique (post_id, reporter_id)
);
create index if not exists wall_reports_open on public.wall_reports (post_id) where resolved_at is null;
create index if not exists wall_reports_reporter on public.wall_reports (reporter_id, created_at desc);

-- Posts the automatic checks rejected (short excerpt only), so moderators can spot abuse.
create table if not exists public.wall_blocked_attempts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles (id) on delete cascade,
  reasons    text[] not null default '{}',
  excerpt    text not null,
  created_at timestamptz not null default now()
);
create index if not exists wall_blocked_user on public.wall_blocked_attempts (user_id, created_at desc);

-- ── Topic comments ───────────────────────────────────────────────────────────
-- topic_id is the content file's topic id (e.g. "far--revenue-recognition"); topics
-- themselves live in the site's files, not here.
create table if not exists public.topic_comments (
  id           uuid primary key default gen_random_uuid(),
  topic_id     text not null,
  user_id      uuid not null references public.profiles (id) on delete cascade,
  kind         text not null default 'QUESTION' check (kind in ('QUESTION', 'EXPLANATION', 'TIP', 'DOUBT')),
  body         text not null check (char_length(body) <= 4000),
  status       text not null default 'PUBLISHED' check (status in ('PUBLISHED', 'HELD_FOR_REVIEW', 'REMOVED')),
  flag_reasons text[] not null default '{}',
  is_pinned    boolean not null default false,
  created_at   timestamptz not null default now()
);
create index if not exists topic_comments_topic on public.topic_comments (topic_id, status, created_at);
create index if not exists topic_comments_user on public.topic_comments (user_id, created_at desc);

create table if not exists public.comment_upvotes (
  comment_id uuid not null references public.topic_comments (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (comment_id, user_id)
);
create index if not exists comment_upvotes_user on public.comment_upvotes (user_id);

-- ── Moderation log ───────────────────────────────────────────────────────────
create table if not exists public.moderation_log (
  id          uuid primary key default gen_random_uuid(),
  actor_id    uuid,
  action      text not null,
  entity_type text not null,
  entity_id   text not null,
  note        text,
  created_at  timestamptz not null default now()
);

-- ── Lock everything to the server ────────────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array['profiles', 'wall_posts', 'wall_reactions', 'wall_reports',
                           'wall_blocked_attempts', 'topic_comments', 'comment_upvotes', 'moderation_log']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- ── Rate-limited inserts ─────────────────────────────────────────────────────
-- The per-user limit is checked and the row inserted under one lock, so parallel
-- requests can't slip past it.
create or replace function public.insert_wall_post(
  p_user uuid, p_body text, p_tag text, p_status text, p_flags text[], p_hash text,
  p_hours numeric, p_limit int
) returns jsonb
language plpgsql
set search_path = public
as $$
declare
  v_count int;
  v_oldest timestamptz;
begin
  perform pg_advisory_xact_lock(hashtext('wall-post:' || p_user::text));
  select count(*), min(created_at) into v_count, v_oldest
    from wall_posts where user_id = p_user and created_at >= now() - interval '24 hours';
  if v_count >= p_limit then
    return jsonb_build_object('limited', true, 'next_at', v_oldest + interval '24 hours');
  end if;
  insert into wall_posts (user_id, body, tag, status, flag_reasons, content_hash, study_hours)
    values (p_user, p_body, p_tag, p_status, p_flags, p_hash, p_hours);
  return jsonb_build_object('limited', false, 'posts_left', p_limit - v_count - 1);
end $$;

create or replace function public.insert_topic_comment(
  p_user uuid, p_topic text, p_kind text, p_body text, p_status text, p_flags text[], p_limit int
) returns jsonb
language plpgsql
set search_path = public
as $$
declare v_count int;
begin
  perform pg_advisory_xact_lock(hashtext('comment:' || p_user::text));
  select count(*) into v_count
    from topic_comments where user_id = p_user and created_at >= now() - interval '24 hours';
  if v_count >= p_limit then
    return jsonb_build_object('limited', true);
  end if;
  insert into topic_comments (topic_id, user_id, kind, body, status, flag_reasons)
    values (p_topic, p_user, p_kind, p_body, p_status, p_flags);
  return jsonb_build_object('limited', false);
end $$;

revoke all on function public.insert_wall_post(uuid, text, text, text, text[], text, numeric, int) from public, anon, authenticated;
revoke all on function public.insert_topic_comment(uuid, text, text, text, text, text[], int) from public, anon, authenticated;
grant execute on function public.insert_wall_post(uuid, text, text, text, text[], text, numeric, int) to service_role;
grant execute on function public.insert_topic_comment(uuid, text, text, text, text, text[], int) to service_role;
grant all on public.profiles, public.wall_posts, public.wall_reactions, public.wall_reports,
  public.wall_blocked_attempts, public.topic_comments, public.comment_upvotes, public.moderation_log to service_role;

-- Make yourself a moderator after you've signed in once and picked a username:
--   update public.profiles set role = 'ADMIN' where username = 'your_username';

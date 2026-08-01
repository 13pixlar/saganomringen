-- Sagan om Ringen radioteater (1995): catalog + comments (prefix saganomringen_*)
-- Shared Supabase project: audio (zcqoxogitimzsudnspgk).

create extension if not exists pgcrypto;

-- Catalog
create table if not exists public.saganomringen_works (
  slug text primary key,
  title_sv text not null,
  original_title_en text,
  description_sv text not null,
  sort_order integer not null,
  cover_filename text,
  created_at timestamptz not null default now()
);

create table if not exists public.saganomringen_tracks (
  id bigint generated always as identity primary key,
  work_slug text not null references public.saganomringen_works (slug) on delete cascade,
  sort_order integer not null,
  filename text not null,
  title_sv text not null,
  unique (work_slug, sort_order),
  unique (work_slug, filename)
);
create index if not exists saganomringen_tracks_work_slug_idx on public.saganomringen_tracks (work_slug);

alter table public.saganomringen_works enable row level security;
alter table public.saganomringen_tracks enable row level security;

drop policy if exists saganomringen_works_select on public.saganomringen_works;
create policy saganomringen_works_select on public.saganomringen_works
for select to anon, authenticated using (true);

drop policy if exists saganomringen_tracks_select on public.saganomringen_tracks;
create policy saganomringen_tracks_select on public.saganomringen_tracks
for select to anon, authenticated using (true);

-- Comments
create table if not exists public.saganomringen_work_comments (
  id uuid primary key default gen_random_uuid(),
  work_slug text not null references public.saganomringen_works (slug) on delete cascade,
  client_id uuid not null,
  author_display_name text not null,
  body text not null,
  created_at timestamptz not null default now(),
  constraint saganomringen_work_comments_author_len check (char_length(author_display_name) between 1 and 64),
  constraint saganomringen_work_comments_body_len check (char_length(body) between 1 and 4000)
);
create index if not exists saganomringen_work_comments_work_slug_created_at_idx
  on public.saganomringen_work_comments (work_slug, created_at);

create or replace function public.saganomringen_comment_cooldown()
returns trigger language plpgsql as $$
declare
  last_ts timestamptz;
begin
  select max(created_at) into last_ts
  from public.saganomringen_work_comments
  where work_slug = new.work_slug and client_id = new.client_id;

  if last_ts is not null and last_ts > now() - interval '30 seconds' then
    raise exception 'Cooldown: wait before posting again';
  end if;

  return new;
end;
$$;

drop trigger if exists saganomringen_work_comments_cooldown on public.saganomringen_work_comments;
create trigger saganomringen_work_comments_cooldown
before insert on public.saganomringen_work_comments
for each row execute function public.saganomringen_comment_cooldown();

alter table public.saganomringen_work_comments enable row level security;

drop policy if exists saganomringen_comments_select on public.saganomringen_work_comments;
create policy saganomringen_comments_select on public.saganomringen_work_comments
for select to anon, authenticated
using (true);

drop policy if exists saganomringen_comments_insert on public.saganomringen_work_comments;
create policy saganomringen_comments_insert on public.saganomringen_work_comments
for insert to anon
with check (
  client_id is not null
  and char_length(author_display_name) between 1 and 64
  and char_length(body) between 1 and 4000
);

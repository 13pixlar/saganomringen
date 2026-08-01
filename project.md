# Sagan om Ringen — technical reference (for agents)

Swedish-only web app for browsing and playing the 1995 Sveriges Radio P1 radioteater *Sagan om Ringen* (LOTR, Åke Ohlmarks translation). This repository is a **standalone Vite + React SPA** with its **own Supabase table prefix** (`saganomringen_*`) and **no ratings**. Human-oriented setup is in **`README.md`**.

---

## Purpose and content model

- **13 library items (works), not one.** Each item is one broadcast episode, matching one folder under `episodes/` named `episodeN_*` (e.g. `episode1_skuggan_av_det_forflutna/`).
- **Tracks** are the MP3 files inside that folder (parts), labeled in UI as *Del 1*, *Del 2*, …
- **Total tracks in catalog:** 169 (sum of all MP3s across the 13 folders).
- Slugs look like `avsnitt-01-skuggan-av-det-forflutna`, …, `avsnitt-13-de-gra-hamnarna`. The old single-work slug `sagan-om-ringen-1995` must **not** be used.

---

## Stack

| Layer | Choice |
|--------|--------|
| UI | React 19, React Router 7, Tailwind CSS 4 (`@tailwindcss/vite`), shadcn-style UI under `src/components/ui/` |
| Build | Vite 8, TypeScript 5.9 |
| Audio | Howler — `src/lib/howler.ts`, `src/context/PlayerContext.tsx` (`PlayerProvider` / `usePlayer`), `src/components/PlayerBar.tsx` |
| Backend | Supabase (PostgREST + anon key in browser). Types: `src/lib/database.types.ts` |
| SEO | `react-helmet-async`, `scripts/generate-sitemap.mjs`, JSON-LD in `src/lib/jsonLd.ts` |

---

## Directory layout (important paths)

| Path | Role |
|------|------|
| `src/` | Application code |
| `episodes/` | **Source of truth for audio files** on disk (dev + prod serve from here). Nested folders `episodeN_*` with `.mp3` files. Optional `episodes/covers/` for artwork. **`*.mp3` is in `.gitignore`** — binaries are uploaded or deployed separately, not stored in git |
| `server/catalog.json` | Generated catalog: **13 works**, each with `tracks` (filename + `title_sv`) |
| `server/covers-map.json` | Slug → cover filename (often `placeholder.svg`) |
| `supabase/migrations/` | DDL + RLS for `saganomringen_*` tables |
| `supabase/seed_episodes_13.sql` | Full **INSERT** for 13 works + 169 tracks (use after wipes or for manual DBA seeding) |
| `scripts/sync_catalog_from_episodes.py` | Scans `episodes/`, regenerates `catalog.json` + `covers-map.json` |
| `scripts/load_saganomringen_catalog.py` | POSTs catalog to Supabase via REST (**needs service role** for writes under RLS) |
| `vite-plugin-books.ts` | Dev/preview: serves `/books/*` from `episodes/` with **HTTP Range** for MP3 |
| `deploy/nginx-saganomringen.conf.example` | Production: static `dist/` + `alias` for `/books/` → `episodes/` |

---

## Routing (React Router)

| Route | Page |
|-------|------|
| `/` | `HomePage` — grid of works from Supabase |
| `/om` | `AboutRadioteaterPage` — produktion, rollista, avsnitt (Wikipedia-källa) |
| `/verk/:slug` | `WorkPage` — work detail + track list + player |
| `/bokmarken` | `BookmarksPage` |
| `*` | `NotFoundPage` |

Audio URLs in the client are **`/books/<filename>`** where `filename` is the DB path such as `episode1_skuggan_av_det_forflutna/01-0100_intro.mp3` (slashes allowed; encoded in URLs).

---

## Supabase

- **Project:** shared **`audio`** (`zcqoxogitimzsudnspgk`, eu-north-1). See [`database.md`](database.md).
- **Prefix:** **`saganomringen_*`** — table constants in [`src/lib/supabaseTables.ts`](src/lib/supabaseTables.ts).
- **Tables**
  - `saganomringen_works` — PK `slug`, metadata, `sort_order`, `cover_filename`
  - `saganomringen_tracks` — FK `work_slug`, `sort_order`, `filename`, `title_sv`; unique `(work_slug, sort_order)` and `(work_slug, filename)`
  - `saganomringen_work_comments` — per-work comments; `client_id` + cooldown trigger (30s)
- **RLS:** `SELECT` allowed to `anon` for works and tracks; comments `SELECT` + `INSERT` for `anon` with checks. **No anon INSERT** on catalog tables — seeding uses **service role** or **SQL** (e.g. Dashboard SQL editor, or MCP `execute_sql` if available).

### Regenerating TypeScript types

After schema changes, regenerate `src/lib/database.types.ts` (Supabase CLI or dashboard) so `Tables['saganomringen_*']` stay accurate.

---

## Catalog and seeding workflows

### 1. Regenerate JSON from disk

```bash
npm run sync:catalog
```

Runs `scripts/sync_catalog_from_episodes.py`: one work per `episodeN_*` folder, track titles `Del 1` …, `description_sv` as the short **radioteater** blurb (production line for «Om radioteatern»), `original_title_en` null in JSON. Episode synopses live in `episodes.md` / `src/lib/episodePlots.ts`, not in `description_sv`. To refresh only `description_sv` in `server/catalog.json` without scanning disk: `python3 scripts/sync_catalog_from_episodes.py --descriptions-only`.

### 2. Push catalog to Supabase (Python)

```bash
export SUPABASE_URL=https://<ref>.supabase.co
export SUPABASE_SERVICE_ROLE_KEY=<service_role>
npm run seed:catalog
```

`load_saganomringen_catalog.py` replaces **all** `saganomringen_tracks` and upserts `saganomringen_works` (preserves work rows for comment FKs).

### 3. Raw SQL seed file

Regenerate from JSON (works + tracks + covers) with `npm run rebuild:seed` (`scripts/rebuild_seed_from_catalog.py`). For a one-shot SQL transaction (delete tracks, upsert works, insert tracks) suitable for the Supabase SQL editor or MCP: `python3 scripts/rebuild_seed_from_catalog.py --sql`.

`supabase/seed_episodes_13.sql` contains matching INSERTs. Use when the Python loader is inconvenient; may need splitting large batches for some SQL runners.

### 4. Expected counts after a full seed

- `saganomringen_works`: **13** rows  
- `saganomringen_tracks`: **169** rows  

---

## Client data (localStorage)

Prefix **`saganomringen:`** (see `src/lib/storage.ts`):

- `saganomringen:playback:v1` — resume position  
- `saganomringen:bookmarks:v1` — bookmarks  
- `saganomringen:durations:v1` — cached track durations  

Changing work slugs invalidates old bookmarks that pointed at removed slugs.

---

## API layer

- `src/lib/api/catalog.ts` — `fetchWorksFromSupabase`, `fetchWorkDetailFromSupabase`  
- `src/lib/api/comments.ts` — Supabase comments API  
- `src/lib/api.ts` — re-exports  

List endpoint behavior: **one row per work** in `saganomringen_works`; `track_count` is aggregated from `saganomringen_tracks`.

---

## Environment variables

**Vite (browser)** — `.env.local` from `.env.example`:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_SITE_URL` (optional — canonical URL for sitemap/OG)

**Python loader** (never commit secrets — `.env`/`.env.*` and `*.local` are gitignored except `.env.example`):

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

---

## Production deployment (summary)

1. `npm run build` → `dist/`
2. Serve `dist/` as SPA (`try_files` → `index.html`)
3. Map **`/books/`** to the **`episodes/`** directory on disk (see `deploy/nginx-saganomringen.conf.example`) so `/books/...` MP3 URLs match dev

---

## Optional reference content

- `episodes.md` — source text for Swedish episode synopses (two paragraphs per episode). The client copy lives in `src/lib/episodePlots.ts`: the same two paragraphs render on work pages, and the first paragraph is reused as `summarySv` for meta descriptions and JSON-LD. Not in Supabase. **`saganomringen_works.description_sv`** is the short radioteater production blurb («Om radioteatern»), not the synopsis.

---

## Pitfalls for future changes

1. **Do not model the radioteater as a single work with ~169 tracks** if the product goal is 13 episode cards on the home page — the DB and `catalog.json` must stay **13 works**.
2. Seeding **only** `catalog.json` without running the loader or SQL leaves the UI empty or stale.
3. Anonymous PostgREST clients **cannot** insert catalog rows under current RLS; use service role or SQL.
4. Episode folder naming must stay parseable by `sync_catalog_from_episodes.py` (`episode(\d+)_...`).

---

## NPM scripts (short)

| Script | Action |
|--------|--------|
| `npm run dev` | Vite dev + `/books` plugin |
| `npm run build` | `tsc -b`, Vite build, sitemap |
| `npm run deploy` | Alias for `npm run build` |
| `npm run preview` | Preview build + plugin |
| `npm run lint` | ESLint |
| `npm run sync:catalog` | Regenerate `server/catalog.json` + `covers-map.json` |
| `npm run seed:catalog` | Python → Supabase |
| `npm run rebuild:seed` | Rewrite `supabase/seed_episodes_13.sql` from `catalog.json` + `covers-map.json` |

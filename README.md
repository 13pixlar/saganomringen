# Sagan om Ringen — radioteater

Swedish web app for browsing and playing Sveriges Radio P1’s 1995 radioteater *Sagan om Ringen* (LOTR, Åke Ohlmarks translation): thirteen episodes, streaming from local files in development and from `/books/` in production.

Stack: **Vite 8**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Supabase** (catalog + comments), **Howler** for audio.

---

## Quick start

```bash
npm install
cp .env.example .env.local
# Edit .env.local: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY from Supabase → Settings → API
```

Place episode MP3s under `episodes/` in the folder layout expected by the app (see `project.md`). MP3 files are not tracked in git; add them on the server or your machine.

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

---

## Useful commands

| Command | Purpose |
|--------|---------|
| `npm run dev` | Development server with `/books` serving `episodes/` |
| `npm run build` | Production build to `dist/` + sitemap |
| `npm run preview` | Preview the production build locally |
| `npm run sync:catalog` | Regenerate `server/catalog.json` from `episodes/` (Python) |
| `npm run seed:catalog` | Push catalog to Supabase (needs `SUPABASE_SERVICE_ROLE_KEY`; see `.env.example`) |
| `npm run lint` | ESLint |

---

## Documentation

- **`project.md`** — routing, Supabase tables (`saganomringen_*`), seeding, deployment (nginx), and pitfalls for contributors.

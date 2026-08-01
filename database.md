# Database — Sagan om Ringen

Shared Supabase Postgres project used by multiple audio apps. **Never create unprefixed tables** in this project.

## Shared project

| Property | Value |
|----------|--------|
| Name | `audio` |
| Ref | `zcqoxogitimzsudnspgk` |
| Region | `eu-north-1` |
| API URL | `https://zcqoxogitimzsudnspgk.supabase.co` |

## This app's prefix: `saganomringen_`

| Table | Purpose |
|-------|---------|
| `saganomringen_works` | Episode metadata (PK `slug`) |
| `saganomringen_tracks` | MP3 parts per work |
| `saganomringen_work_comments` | Anonymous per-work comments |

Code references table names via [`src/lib/supabaseTables.ts`](src/lib/supabaseTables.ts) (`TABLES` constant).

## Other apps in the same project (do not modify)

| Prefix | App |
|--------|-----|
| `syntax_error_` | Syntax Error podcast |
| `lovecraft_` | Lovecraft audio app |

## Migrations

- DDL: [`supabase/migrations/002_saganomringen_app.sql`](supabase/migrations/002_saganomringen_app.sql)
- Catalog seed: [`supabase/seed_episodes_13.sql`](supabase/seed_episodes_13.sql) or `npm run seed:catalog`

Apply DDL with Supabase MCP `apply_migration` on project `zcqoxogitimzsudnspgk`.

## RLS (anon)

- `saganomringen_works`, `saganomringen_tracks`: SELECT only
- `saganomringen_work_comments`: SELECT + INSERT (30s cooldown trigger)

Catalog writes require **service role** or temporary seed policies + `npm run seed:catalog`.

## Env vars

```bash
VITE_SUPABASE_URL=https://zcqoxogitimzsudnspgk.supabase.co
VITE_SUPABASE_ANON_KEY=<from Dashboard or MCP get_publishable_keys>

# Loaders only:
SUPABASE_URL=https://zcqoxogitimzsudnspgk.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<never commit>
```

## Previous dedicated project

Former project `syntax-error-episodes` (`mgcxflvamsxinrriiapf`) can be **paused** in the Supabase dashboard after production cutover to save cost.

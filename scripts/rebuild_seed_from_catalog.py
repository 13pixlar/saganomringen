#!/usr/bin/env python3
"""Rewrite supabase/seed_episodes_13.sql from server/catalog.json + server/covers-map.json.

Optional: --sql prints a transaction (delete tracks, upsert works, insert tracks) for Supabase SQL editor / MCP.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG_PATH = ROOT / "server" / "catalog.json"
COVERS_PATH = ROOT / "server" / "covers-map.json"
SEED_OUT = ROOT / "supabase" / "seed_episodes_13.sql"


def esc_sql(s: str) -> str:
    return s.replace("'", "''")


def build_seed_sql(catalog: dict, covers: dict[str, str]) -> tuple[str, str]:
    works_rows: list[str] = []
    for i, w in enumerate(catalog["works"]):
        slug = w["slug"]
        title = esc_sql(w["title_sv"])
        desc = esc_sql(w["description_sv"])
        ote = w.get("original_title_en")
        ote_sql = "NULL" if ote is None else f"'{esc_sql(str(ote))}'"
        cov = esc_sql(covers.get(slug, "placeholder.svg"))
        works_rows.append(f"('{esc_sql(slug)}', '{title}', {ote_sql}, '{desc}', {i}, '{cov}')")

    track_rows: list[str] = []
    for w in catalog["works"]:
        slug = w["slug"]
        for part_index, t in enumerate(w["tracks"]):
            fn = esc_sql(t["filename"])
            tt = esc_sql(t["title_sv"])
            track_rows.append(f"('{esc_sql(slug)}', {part_index}, '{fn}', '{tt}')")

    works_sql = (
        "INSERT INTO public.saganomringen_works "
        "(slug, title_sv, original_title_en, description_sv, sort_order, cover_filename) VALUES\n"
        + ",\n".join(works_rows)
        + ";"
    )
    tracks_sql = (
        "INSERT INTO public.saganomringen_tracks (work_slug, sort_order, filename, title_sv) VALUES\n"
        + ",\n".join(track_rows)
        + ";"
    )
    return works_sql, tracks_sql


def build_resync_txn(works_sql: str, tracks_sql: str) -> str:
    if not works_sql.endswith(";"):
        raise ValueError("expected works_sql to end with ;")
    body = works_sql[:-1]
    upsert = (
        body
        + " ON CONFLICT (slug) DO UPDATE SET\n"
        + "  title_sv = EXCLUDED.title_sv,\n"
        + "  original_title_en = EXCLUDED.original_title_en,\n"
        + "  description_sv = EXCLUDED.description_sv,\n"
        + "  sort_order = EXCLUDED.sort_order,\n"
        + "  cover_filename = EXCLUDED.cover_filename;"
    )
    return "\n".join(
        [
            "BEGIN;",
            "DELETE FROM public.saganomringen_tracks;",
            upsert,
            tracks_sql,
            "COMMIT;",
        ]
    )


def main() -> int:
    emit_sql = "--sql" in sys.argv
    catalog = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    covers: dict[str, str] = {}
    if COVERS_PATH.is_file():
        covers = json.loads(COVERS_PATH.read_text(encoding="utf-8"))

    works_sql, tracks_sql = build_seed_sql(catalog, covers)
    if emit_sql:
        print(build_resync_txn(works_sql, tracks_sql), flush=True)
        return 0

    SEED_OUT.write_text(works_sql + "\n" + tracks_sql + "\n", encoding="utf-8")
    n_tracks = sum(len(w["tracks"]) for w in catalog["works"])
    print(
        f"Wrote {SEED_OUT} ({len(catalog['works'])} works, {n_tracks} tracks)",
        flush=True,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

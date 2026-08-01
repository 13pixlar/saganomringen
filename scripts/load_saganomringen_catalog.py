#!/usr/bin/env python3
"""Load server/catalog.json + server/covers-map.json into Supabase (PostgREST).

Requires:
  export SUPABASE_URL=https://<project>.supabase.co
  export SUPABASE_SERVICE_ROLE_KEY=<service_role>   # recommended for catalog writes

Tracks may be:
  - a list of filename strings (titles auto-generated), or
  - a list of {"filename": "...", "title_sv": "..."} objects.

Replaces all saganomringen_tracks rows and upserts saganomringen_works.
Does not delete saganomringen_works rows (preserves comment FK targets).
"""

from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG_PATH = ROOT / "server" / "catalog.json"
COVERS_PATH = ROOT / "server" / "covers-map.json"

TABLES = {
    "works": "saganomringen_works",
    "tracks": "saganomringen_tracks",
}


def _request(
    url: str,
    key: str,
    path: str,
    method: str,
    body: bytes | None = None,
    extra_headers: dict[str, str] | None = None,
) -> None:
    headers = {
        "apikey": key,
        "Authorization": f"Bearer {key}",
        "Content-Type": "application/json",
        "Prefer": "return=minimal",
    }
    if extra_headers:
        headers.update(extra_headers)
    req = urllib.request.Request(
        f"{url.rstrip('/')}{path}",
        data=body,
        method=method,
        headers=headers,
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            if resp.status not in (200, 201, 204):
                raise RuntimeError(f"HTTP {resp.status}")
    except urllib.error.HTTPError as e:
        err = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {e.code}: {err}") from e


def _normalize_track_entry(
    raw: object, part_index: int, num_tracks: int, work_title: str
) -> tuple[str, str]:
    if isinstance(raw, str):
        fn = raw
        title = (
            f"{work_title} — del {part_index + 1}" if num_tracks > 1 else work_title
        )
        return fn, title
    if isinstance(raw, dict):
        fn = raw.get("filename")
        title = raw.get("title_sv")
        if not isinstance(fn, str) or not fn.strip():
            raise ValueError(f"Invalid track entry at index {part_index}: missing filename")
        if not isinstance(title, str) or not title.strip():
            raise ValueError(f"Invalid track entry at index {part_index}: missing title_sv")
        return fn.strip(), title.strip()
    raise ValueError(f"Invalid track entry at index {part_index}")


def main() -> int:
    base = os.environ.get("SUPABASE_URL", "").strip()
    key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "").strip() or os.environ.get(
        "SUPABASE_ANON_KEY", ""
    ).strip()
    if not base or not key:
        print(
            "Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_ANON_KEY)",
            file=sys.stderr,
        )
        return 1

    catalog = json.loads(CATALOG_PATH.read_text(encoding="utf8"))
    covers: dict[str, str] = {}
    if COVERS_PATH.exists():
        covers = json.loads(COVERS_PATH.read_text(encoding="utf8"))

    works_raw = catalog.get("works") or []
    work_rows = []
    track_rows = []

    for sort_order, w in enumerate(works_raw):
        slug = w["slug"]
        title_sv = w["title_sv"]
        tracks = w.get("tracks") or []
        work_rows.append(
            {
                "slug": slug,
                "title_sv": title_sv,
                "original_title_en": w.get("original_title_en"),
                "description_sv": w["description_sv"],
                "sort_order": sort_order,
                "cover_filename": covers.get(slug),
            }
        )
        n = len(tracks)
        for part_index, raw in enumerate(tracks):
            filename, title_track = _normalize_track_entry(raw, part_index, n, title_sv)
            track_rows.append(
                {
                    "work_slug": slug,
                    "sort_order": part_index,
                    "filename": filename,
                    "title_sv": title_track,
                }
            )

    _request(
        base,
        key,
        f"/rest/v1/{TABLES['tracks']}?filename=not.is.null",
        "DELETE",
        extra_headers={"Prefer": "count=exact"},
    )

    if work_rows:
        payload = json.dumps(work_rows, ensure_ascii=False).encode("utf-8")
        _request(
            base,
            key,
            f"/rest/v1/{TABLES['works']}?on_conflict=slug",
            "POST",
            body=payload,
            extra_headers={
                "Prefer": "resolution=merge-duplicates,return=minimal",
            },
        )

    if track_rows:
        payload = json.dumps(track_rows, ensure_ascii=False).encode("utf-8")
        _request(base, key, f"/rest/v1/{TABLES['tracks']}", "POST", payload)

    print(
        f"Loaded {len(work_rows)} {TABLES['works']}, {len(track_rows)} {TABLES['tracks']}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

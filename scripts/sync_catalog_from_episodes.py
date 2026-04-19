#!/usr/bin/env python3
"""Scan episodes/ subfolders and regenerate server/catalog.json + server/covers-map.json.

Each episodeN_* folder becomes one **work** (one library card) with that folder's MP3s as tracks.
Paths are relative to episodes/ (e.g. episode1_skuggan_av_det_forflutna/01-0100_intro.mp3).

Cover art: optional files under episodes/covers/ named by episode index (1–13), e.g. 1.png, 01.jpg.
First match wins: stem N then zero-padded NN, extensions .png, .jpg, .jpeg, .webp, .svg.
If no file exists for an episode, covers-map uses placeholder.svg (expected at episodes/covers/placeholder.svg).
"""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EPISODES = ROOT / "episodes"
COVERS_DIR = EPISODES / "covers"
OUT_CATALOG = ROOT / "server" / "catalog.json"
OUT_COVERS = ROOT / "server" / "covers-map.json"

COVER_EXTS = (".png", ".jpg", ".jpeg", ".webp", ".svg")

EPISODE_TITLES: dict[int, str] = {
    1: "Skuggan av det förflutna",
    2: "De svarta ryttarna",
    3: "Ringbäraren",
    4: "En vandring i mörker",
    5: "Galadriels spegel",
    6: "Den gamle i skogen",
    7: "Lavskägge",
    8: "Guldhallens konung",
    9: "Sarumans stämma",
    10: "Honmonstrets håla",
    11: "Slaget på Pelennors slätt",
    12: "Domedagsberget",
    13: "De grå hamnarna",
}


def episode_sort_key(name: str) -> tuple[int, str]:
    m = re.match(r"^episode(\d+)_", name, re.I)
    if not m:
        return (999, name)
    return (int(m.group(1)), name)


def slug_from_folder(folder_name: str) -> str:
    m = re.match(r"^episode(\d+)_(.+)$", folder_name, re.I)
    if not m:
        return re.sub(r"[^a-z0-9]+", "-", folder_name.lower()).strip("-")
    num = int(m.group(1))
    rest = m.group(2).replace("_", "-")
    return f"avsnitt-{num:02d}-{rest}"


def description_for_episode(num: int, title: str) -> str:
    """Kort radioteater-blurb för katalog/DB («Om radioteatern»). Handlingen ligger i episodePlots.ts / episodes.md."""
    return (
        f"Avsnitt {num} av tretton: «{title}». Svensk radioteater från 1995 i Sveriges Radio P1, "
        "baserad på J.R.R. Tolkiens roman i översättning av Åke Ohlmarks. "
        "Dramatisering och regi: Tomas Blom; berättare: Sven Lindberg."
    )


def patch_catalog_json_descriptions() -> int:
    """Refresh only description_sv in server/catalog.json (radioteater-blurb; no disk scan)."""
    if not OUT_CATALOG.is_file():
        print(f"Missing {OUT_CATALOG}", flush=True)
        return 1
    catalog = json.loads(OUT_CATALOG.read_text(encoding="utf-8"))
    n = 0
    for w in catalog.get("works", []):
        slug = w.get("slug") or ""
        m = re.match(r"^avsnitt-(\d+)-", slug)
        if not m:
            print(f"Warning: cannot parse episode index from slug {slug!r}", flush=True)
            continue
        num = int(m.group(1))
        title = w.get("title_sv") or EPISODE_TITLES.get(num)
        if not title:
            print(f"Warning: no title for episode {num}", flush=True)
            continue
        w["description_sv"] = description_for_episode(num, title)
        n += 1
    OUT_CATALOG.write_text(
        json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Updated description_sv for {n} works in {OUT_CATALOG}", flush=True)
    return 0


def cover_basename_for_episode(covers_dir: Path, num: int) -> str | None:
    """Return basename (e.g. 3.png) if a cover file exists for episode index num."""
    if not covers_dir.is_dir():
        return None
    for stem in (str(num), f"{num:02d}"):
        for ext in COVER_EXTS:
            p = covers_dir / f"{stem}{ext}"
            if p.is_file():
                return f"{stem}{ext}"
    return None


def main() -> int:
    if not EPISODES.is_dir():
        print(f"Missing directory: {EPISODES}", flush=True)
        return 1

    dirs = [
        p
        for p in EPISODES.iterdir()
        if p.is_dir() and not p.name.startswith(".") and p.name != "covers"
    ]
    dirs.sort(key=lambda p: episode_sort_key(p.name))

    works: list[dict] = []
    covers: dict[str, str] = {}
    seen_nums: set[int] = set()

    for d in dirs:
        m = re.match(r"^episode(\d+)_", d.name, re.I)
        if not m:
            continue
        num = int(m.group(1))
        if num not in EPISODE_TITLES:
            print(f"Warning: no title for episode {num} ({d.name})", flush=True)
            continue
        seen_nums.add(num)
        title = EPISODE_TITLES[num]
        mp3s = sorted(f.name for f in d.glob("*.mp3"))
        if not mp3s:
            print(f"Warning: no mp3 in {d.name}", flush=True)
            continue

        slug = slug_from_folder(d.name)
        cover_file = cover_basename_for_episode(COVERS_DIR, num)
        covers[slug] = cover_file if cover_file else "placeholder.svg"

        tracks = []
        for i, fn in enumerate(mp3s, start=1):
            rel = f"{d.name}/{fn}"
            tracks.append({"filename": rel, "title_sv": f"Del {i}"})

        works.append(
            {
                "slug": slug,
                "title_sv": title,
                "original_title_en": None,
                "description_sv": description_for_episode(num, title),
                "tracks": tracks,
            }
        )

    missing = set(EPISODE_TITLES.keys()) - seen_nums
    if missing:
        print(f"Warning: missing episode folders: {sorted(missing)}", flush=True)

    catalog = {"works": works}

    OUT_CATALOG.parent.mkdir(parents=True, exist_ok=True)
    OUT_CATALOG.write_text(
        json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    OUT_COVERS.write_text(json.dumps(covers, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    n_tracks = sum(len(w["tracks"]) for w in works)
    print(f"Wrote {len(works)} works, {n_tracks} tracks to {OUT_CATALOG}", flush=True)
    print(f"Wrote {len(covers)} cover entries to {OUT_COVERS}", flush=True)
    return 0


if __name__ == "__main__":
    import sys

    if len(sys.argv) > 1 and sys.argv[1] == "--descriptions-only":
        raise SystemExit(patch_catalog_json_descriptions())
    raise SystemExit(main())

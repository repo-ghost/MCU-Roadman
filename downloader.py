#!/usr/bin/env python3
"""Download every poster used by the MCU Roadmap site into assets/posters/, plus the hero banner into assets/banner.jpg.

One run fetches the poster image from each title's Wikipedia article
(via the Wikipedia PageImages API, with an og:image fallback) and saves
it using the exact filename the site expects, e.g.:

    Iron Man          -> assets/posters/iron-man.jpg
    Spider-Man: No Way Home -> assets/posters/spider-man-no-way-home.jpg

Usage:
    python downloader.py           # download missing posters only
    python downloader.py --force   # re-download everything

Standard library only — no pip install needed. Existing files are
skipped unless --force is given, so re-running is safe.
"""

import argparse
import html
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

USER_AGENT = "MCU-Roadmap/1.0 (poster downloader; python-urllib)"
TIMEOUT = 30

# Hero banner shown on the right side of the hero (assets/banner.jpg).
# Wikimedia Commons, CC BY-SA 2.0: "The Avengers Cast 2010 Comic-Con cropped.jpg"
# (the repo ships an ensemble-art banner.jpg; this is only fetched when the
# file is missing, or on every run with --force).
BANNER_URL = (
    "https://commons.wikimedia.org/wiki/Special:FilePath/"
    "The_Avengers_Cast_2010_Comic-Con_cropped.jpg?width=1600"
)
BANNER_NAME = "banner.jpg"

# (title shown on the site, Wikipedia article title)
# Keep the titles in sync with the `titles` list in app.js.
POSTERS = [
    ("Hulk", "Hulk (2003 film)"),
    ("Spider-Man", "Spider-Man (2002 film)"),
    ("Spider-Man 2", "Spider-Man 2"),
    ("Spider-Man 3", "Spider-Man 3"),
    ("The Amazing Spider-Man", "The Amazing Spider-Man (film)"),
    ("The Amazing Spider-Man 2", "The Amazing Spider-Man 2"),
    ("Iron Man", "Iron Man (2008 film)"),
    ("The Incredible Hulk", "The Incredible Hulk (film)"),
    ("Iron Man 2", "Iron Man 2"),
    ("Thor", "Thor (film)"),
    ("Captain America: The First Avenger", "Captain America: The First Avenger"),
    ("The Avengers", "The Avengers (2012 film)"),
    ("Iron Man 3", "Iron Man 3"),
    ("Thor: The Dark World", "Thor: The Dark World"),
    ("Captain America: The Winter Soldier", "Captain America: The Winter Soldier"),
    ("Guardians of the Galaxy", "Guardians of the Galaxy"),
    ("Avengers: Age of Ultron", "Avengers: Age of Ultron"),
    ("Ant-Man", "Ant-Man (film)"),
    ("Captain America: Civil War", "Captain America: Civil War"),
    ("Doctor Strange", "Doctor Strange (2016 film)"),
    ("Guardians of the Galaxy Vol. 2", "Guardians of the Galaxy Vol. 2"),
    ("Spider-Man: Homecoming", "Spider-Man: Homecoming"),
    ("Thor: Ragnarok", "Thor: Ragnarok"),
    ("Black Panther", "Black Panther (film)"),
    ("Avengers: Infinity War", "Avengers: Infinity War"),
    ("Ant-Man and the Wasp", "Ant-Man and the Wasp"),
    ("Captain Marvel", "Captain Marvel (film)"),
    ("Avengers: Endgame", "Avengers: Endgame"),
    ("Spider-Man: Far From Home", "Spider-Man: Far From Home"),
    ("Black Widow", "Black Widow (2021 film)"),
    ("Shang-Chi and the Legend of the Ten Rings", "Shang-Chi and the Legend of the Ten Rings"),
    ("Eternals", "Eternals (film)"),
    ("Spider-Man: No Way Home", "Spider-Man: No Way Home"),
    ("WandaVision", "WandaVision"),
    ("Doctor Strange in the Multiverse of Madness", "Doctor Strange in the Multiverse of Madness"),
    ("Thor: Love and Thunder", "Thor: Love and Thunder"),
    ("Black Panther: Wakanda Forever", "Black Panther: Wakanda Forever"),
    ("Ant-Man and the Wasp: Quantumania", "Ant-Man and the Wasp: Quantumania"),
    ("Guardians of the Galaxy Vol. 3", "Guardians of the Galaxy Vol. 3"),
    ("The Marvels", "The Marvels (film)"),
    ("Deadpool & Wolverine", "Deadpool & Wolverine"),
    ("Captain America: Brave New World", "Captain America: Brave New World"),
    ("Thunderbolts*", "Thunderbolts* (film)"),
    ("The Fantastic Four: First Steps", "The Fantastic Four: First Steps"),
    ("Spider-Man: Brand New Day", "Spider-Man: Brand New Day"),
    ("Loki S1 & S2", "Loki (TV series)"),
    ("Avengers: Doomsday", "Avengers: Doomsday"),
    ("Ghost Rider", "Ghost Rider (2007 film)"),
    ("Ghost Rider: Spirit of Vengeance", "Ghost Rider: Spirit of Vengeance"),
    ("Moon Knight", "Moon Knight (TV series)"),
    ("All X-Men Movies", "X-Men (film series)"),
    ("DareDevil", "Daredevil (TV series)"),
]


def slugify(title):
    """Must match posterPath() in app.js."""
    slug = title.lower().replace("&", "and")
    slug = re.sub(r"[^a-z0-9]+", "-", slug)
    return slug.strip("-")


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=TIMEOUT) as response:
        return response.read()


def poster_url_from_api(wiki_title):
    """Wikipedia PageImages API: thumbnail of the article's main image."""
    params = urllib.parse.urlencode(
        {
            "action": "query",
            "prop": "pageimages",
            "format": "json",
            "pithumbsize": "800",
            "redirects": "1",
            "titles": wiki_title,
        }
    )
    data = json.loads(fetch(f"https://en.wikipedia.org/w/api.php?{params}"))
    for page in data.get("query", {}).get("pages", {}).values():
        thumb = page.get("thumbnail", {}).get("source")
        if thumb:
            return thumb
    return None


def poster_url_from_page(wiki_title):
    """Fallback: og:image meta tag of the article (usually the poster)."""
    slug = urllib.parse.quote(wiki_title.replace(" ", "_"), safe="()'*")
    page_html = fetch(f"https://en.wikipedia.org/wiki/{slug}").decode("utf-8", "ignore")
    match = re.search(r'<meta property="og:image" content="([^"]+)"', page_html)
    if match:
        return html.unescape(match.group(1))
    return None


def is_image(data):
    return (
        data[:3] == b"\xff\xd8\xff"  # JPEG
        or data[:8] == b"\x89PNG\r\n\x1a\n"  # PNG
        or (data[:4] == b"RIFF" and data[8:12] == b"WEBP")  # WebP
        or data[:6] in (b"GIF87a", b"GIF89a")  # GIF
    )


def main():
    parser = argparse.ArgumentParser(description="Download all MCU Roadmap posters into assets/posters/.")
    parser.add_argument("--force", action="store_true", help="re-download posters that already exist")
    parser.add_argument(
        "--out",
        default=str(Path(__file__).resolve().parent / "assets" / "posters"),
        help="folder to save posters into (default: assets/posters next to this script)",
    )
    args = parser.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    downloaded = skipped = 0
    failures = []
    total = len(POSTERS)

    banner_dest = out_dir.parent / BANNER_NAME
    if banner_dest.exists() and not args.force:
        print(f"Hero banner: skipped (already exists) -> {banner_dest}")
    else:
        try:
            banner_data = fetch(BANNER_URL)
            if not is_image(banner_data):
                raise RuntimeError("downloaded file is not an image")
            banner_dest.write_bytes(banner_data)
            print(f"Hero banner: OK ({len(banner_data) // 1024} KB) -> {banner_dest}")
        except Exception as exc:  # banner is decorative; never block the posters
            failures.append((f"Hero banner ({BANNER_NAME})", str(exc)))
            print(f"Hero banner: FAILED ({exc})")

    for index, (title, wiki_title) in enumerate(POSTERS, start=1):
        dest = out_dir / f"{slugify(title)}.jpg"
        label = f"[{index:02d}/{total}] {title}"
        if dest.exists() and not args.force:
            skipped += 1
            print(f"{label}: skipped (already exists)")
            continue
        try:
            url = poster_url_from_api(wiki_title)
            if not url:
                url = poster_url_from_page(wiki_title)
            if not url:
                raise RuntimeError(f"no poster image found on Wikipedia article {wiki_title!r}")
            data = fetch(url)
            if not is_image(data):
                raise RuntimeError("downloaded file is not an image")
            dest.write_bytes(data)
            downloaded += 1
            print(f"{label}: OK ({len(data) // 1024} KB) -> {dest.name}")
        except Exception as exc:  # keep going: one bad poster shouldn't stop the rest
            failures.append((title, str(exc)))
            print(f"{label}: FAILED ({exc})")
        time.sleep(0.15)  # be polite to Wikipedia

    print(f"\nDone: {downloaded} downloaded, {skipped} skipped, {len(failures)} failed (of {total}).")
    if failures:
        print("Failed titles (poster file missing, site shows a placeholder instead):")
        for title, reason in failures:
            print(f"  - {title}: {reason}")
        print("Re-run this script anytime; files already present are skipped.")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())

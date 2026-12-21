# Posters

Poster images live here and are named after each title in lowercase with
spaces and punctuation replaced by hyphens (`&` becomes `and`):

- `Iron Man` → `iron-man.jpg`
- `Spider-Man: No Way Home` → `spider-man-no-way-home.jpg`
- `Ghost Rider: Spirit of Vengeance` → `ghost-rider-spirit-of-vengeance.jpg`

## Download them all in one run

From the repository root:

```bash
python downloader.py
```

That fetches every poster's image from its Wikipedia article and saves it
here with the right filename. Files that already exist are skipped;
use `python downloader.py --force` to re-download everything.

If a poster is missing, the card simply shows a numbered placeholder,
so the site works before you run the downloader.

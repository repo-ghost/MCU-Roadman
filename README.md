# Marvel Roadmap

A lightweight, responsive, static watch-order site built with plain HTML, CSS, and JavaScript. No build step or dependencies are required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Publish with GitHub Pages

In the repository settings, open **Pages**, choose **Deploy from a branch**, select the branch and `/ (root)` folder, then save. The site is static and works directly from the repository root.

## Poster images

Posters live in `assets/posters/` with lowercase, hyphenated filenames based on the movie or series title. Run the downloader once to fetch them all from Wikipedia:

```bash
python downloader.py          # download missing posters
python downloader.py --force  # re-download everything
```

The same run also fetches the hero banner shown at the top of the page (`assets/banner.jpg`, from Wikimedia Commons, CC BY-SA). See [`assets/posters/README.md`](assets/posters/README.md) for details. Missing artwork is handled gracefully with a numbered placeholder, and poster images are lazy-loaded so the page stays quick, especially on mobile.

## Features

- Responsive layout for phones, tablets, and desktop
- Search by title
- Local browser storage for watched titles
- Lightweight, dependency-free JavaScript

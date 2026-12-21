# Marvel Roadmap

A lightweight, responsive, static watch-order site built with plain HTML, CSS, and JavaScript. No build step or dependencies are required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Publish with GitHub Pages

In the repository settings, open **Pages**, choose **Deploy from a branch**, select the branch and `/ (root)` folder, then save. The site is static and works directly from the repository root.

## Poster images

Add JPEG images under `posters/` with lowercase, hyphenated filenames based on the movie or series title. See [`posters/README.md`](posters/README.md) for examples. Missing artwork is handled gracefully. The image files are lazy-loaded so the page stays quick, especially on mobile.

## Features

- Responsive layout for phones, tablets, and desktop
- Search and watched / unwatched filters
- Progress indicator and local browser storage
- Reset progress control
- Lightweight, dependency-free JavaScript

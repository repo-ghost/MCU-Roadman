'use strict';

// Posters live in assets/posters/ — run `python downloader.py` once to fetch them all.
// Series titles (series: true) get a "Series" pill top-left; movies get no pill.
// The numbered pill top-right is the watch-order number; click it to mark watched.
const titles = [
  { title: 'Hulk', year: '2003', optional: true },
  { title: 'Spider-Man', year: '2002' },
  { title: 'Spider-Man 2', year: '2004' },
  { title: 'Spider-Man 3', year: '2007' },
  { title: 'The Amazing Spider-Man', year: '2012' },
  { title: 'The Amazing Spider-Man 2', year: '2014' },
  { title: 'Iron Man', year: '2008' },
  { title: 'The Incredible Hulk', year: '2008' },
  { title: 'Iron Man 2', year: '2010' },
  { title: 'Thor', year: '2011' },
  { title: 'Captain America: The First Avenger', year: '2011' },
  { title: 'The Avengers', year: '2012' },
  { title: 'Iron Man 3', year: '2013' },
  { title: 'Thor: The Dark World', year: '2013' },
  { title: 'Captain America: The Winter Soldier', year: '2014' },
  { title: 'Guardians of the Galaxy', year: '2014' },
  { title: 'Avengers: Age of Ultron', year: '2015' },
  { title: 'Ant-Man', year: '2015' },
  { title: 'Captain America: Civil War', year: '2016' },
  { title: 'Doctor Strange', year: '2016' },
  { title: 'Guardians of the Galaxy Vol. 2', year: '2017' },
  { title: 'Spider-Man: Homecoming', year: '2017' },
  { title: 'Thor: Ragnarok', year: '2017' },
  { title: 'Black Panther', year: '2018' },
  { title: 'Avengers: Infinity War', year: '2018' },
  { title: 'Ant-Man and the Wasp', year: '2018' },
  { title: 'Captain Marvel', year: '2019' },
  { title: 'Avengers: Endgame', year: '2019' },
  { title: 'Spider-Man: Far From Home', year: '2019' },
  { title: 'Black Widow', year: '2021' },
  { title: 'Shang-Chi and the Legend of the Ten Rings', year: '2021' },
  { title: 'Eternals', year: '2021' },
  { title: 'Spider-Man: No Way Home', year: '2021' },
  { title: 'WandaVision', year: '2021', series: true },
  { title: 'Doctor Strange in the Multiverse of Madness', year: '2022' },
  { title: 'Thor: Love and Thunder', year: '2022' },
  { title: 'Black Panther: Wakanda Forever', year: '2022' },
  { title: 'Ant-Man and the Wasp: Quantumania', year: '2023' },
  { title: 'Guardians of the Galaxy Vol. 3', year: '2023' },
  { title: 'The Marvels', year: '2023' },
  { title: 'Deadpool & Wolverine', year: '2024' },
  { title: 'Captain America: Brave New World', year: '2025' },
  { title: 'Thunderbolts*', year: '2025' },
  { title: 'The Fantastic Four: First Steps', year: '2025' },
  { title: 'Spider-Man: Brand New Day', year: '2026' },
  { title: 'Loki S1 & S2', year: '2021', series: true },
  { title: 'Avengers: Doomsday', year: '2026' },
  { title: 'Ghost Rider', year: '2007' },
  { title: 'Ghost Rider: Spirit of Vengeance', year: '2011' },
  { title: 'Moon Knight', year: '2022', series: true },
  { title: 'All X-Men Movies', year: '2000–2020', optional: true },
  { title: 'DareDevil', year: '2015', series: true, optional: true }
];

const STORAGE_KEY = 'marvel-roadmap-watched-v1';
const list = document.querySelector('#roadmap-list');
const search = document.querySelector('#search');
const empty = document.querySelector('#empty-state');
let watched = loadWatched();

function loadWatched() {
  try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); }
  catch { return new Set(); }
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...watched])); } catch { /* Private browsing can disable storage. */ }
}
function slugify(title) {
  // Must match slugify() in downloader.py.
  return title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function posterPath(title) {
  return `assets/posters/${slugify(title)}.jpg`;
}
function render() {
  const query = search.value.trim().toLowerCase();
  const visible = titles.map((item, index) => ({ ...item, index })).filter(item => item.title.toLowerCase().includes(query));
  list.replaceChildren();
  const grid = document.createElement('div');
  grid.className = 'movie-grid';
  visible.forEach(item => {
    const isWatched = watched.has(item.title);
    const number = String(item.index + 1).padStart(2, '0');

    const card = document.createElement('article');
    card.className = `poster-card${isWatched ? ' is-watched' : ''}`;

    // Placeholder shown while the poster loads, or if it is missing.
    const fallback = document.createElement('div');
    fallback.className = 'poster-fallback';
    fallback.setAttribute('aria-hidden', 'true');
    fallback.style.setProperty('--hue', String((item.index * 53) % 360));
    const fallbackNumber = document.createElement('span');
    fallbackNumber.className = 'fallback-number';
    fallbackNumber.textContent = number;
    fallback.append(fallbackNumber);

    const image = document.createElement('img');
    image.className = 'poster';
    image.src = posterPath(item.title);
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.onerror = () => { image.hidden = true; };

    const shade = document.createElement('div');
    shade.className = 'poster-shade';
    shade.setAttribute('aria-hidden', 'true');

    const top = document.createElement('div');
    top.className = 'card-top';
    if (item.series) {
      const seriesPill = document.createElement('span');
      seriesPill.className = 'phase-pill';
      seriesPill.textContent = 'Series';
      top.append(seriesPill);
    }
    const status = document.createElement('button');
    status.type = 'button';
    status.className = `status-pill${isWatched ? ' is-watched' : ''}`;
    status.setAttribute('aria-pressed', String(isWatched));
    status.setAttribute('aria-label', `Mark ${item.title} as ${isWatched ? 'unwatched' : 'watched'} (number ${item.index + 1})`);
    status.title = isWatched ? 'Watched — click to undo' : 'Click to mark as watched';
    status.textContent = `${isWatched ? '♥' : '○'} ${number}`;
    status.addEventListener('click', () => {
      if (watched.has(item.title)) watched.delete(item.title); else watched.add(item.title);
      persist(); render();
    });
    top.append(status);

    const bottom = document.createElement('div');
    bottom.className = 'card-bottom';
    const title = document.createElement('div');
    title.className = 'movie-title';
    title.textContent = item.title;
    const meta = document.createElement('div');
    meta.className = 'movie-meta';
    const year = document.createElement('span');
    year.textContent = item.year;
    meta.append(year);
    if (item.optional) {
      const tag = document.createElement('span');
      tag.className = 'optional-tag';
      tag.textContent = 'OPTIONAL';
      meta.append(tag);
    }
    bottom.append(title, meta);

    card.append(fallback, image, shade, top, bottom);
    grid.append(card);
  });
  list.append(grid);
  empty.hidden = visible.length !== 0;
  document.querySelector('#entry-count').textContent = `${titles.length} TITLES`;
}
search.addEventListener('input', render);
render();

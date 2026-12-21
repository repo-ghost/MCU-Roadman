'use strict';

// Posters live in assets/posters/ — run `python downloader.py` once to fetch them all.
// `tag` is the pill shown top-left on each card (phase / series / related …).
// The numbered pill top-right is the watch-order number; click it to mark watched.
const titles = [
  { title: 'Hulk', year: '2003', group: 'Optional prelude', tag: 'Prelude', optional: true },
  { title: 'Spider-Man', year: '2002', group: 'Pre-MCU beginnings', tag: 'Pre-MCU' },
  { title: 'Spider-Man 2', year: '2004', group: 'Pre-MCU beginnings', tag: 'Pre-MCU' },
  { title: 'Spider-Man 3', year: '2007', group: 'Pre-MCU beginnings', tag: 'Pre-MCU' },
  { title: 'The Amazing Spider-Man', year: '2012', group: 'Pre-MCU beginnings', tag: 'Pre-MCU' },
  { title: 'The Amazing Spider-Man 2', year: '2014', group: 'Pre-MCU beginnings', tag: 'Pre-MCU' },
  { title: 'Iron Man', year: '2008', group: 'The Infinity Saga · Phase One', tag: 'Phase 1' },
  { title: 'The Incredible Hulk', year: '2008', group: 'The Infinity Saga · Phase One', tag: 'Phase 1' },
  { title: 'Iron Man 2', year: '2010', group: 'The Infinity Saga · Phase One', tag: 'Phase 1' },
  { title: 'Thor', year: '2011', group: 'The Infinity Saga · Phase One', tag: 'Phase 1' },
  { title: 'Captain America: The First Avenger', year: '2011', group: 'The Infinity Saga · Phase One', tag: 'Phase 1' },
  { title: 'The Avengers', year: '2012', group: 'The Infinity Saga · Phase One', tag: 'Phase 1' },
  { title: 'Iron Man 3', year: '2013', group: 'The Infinity Saga · Phase Two', tag: 'Phase 2' },
  { title: 'Thor: The Dark World', year: '2013', group: 'The Infinity Saga · Phase Two', tag: 'Phase 2' },
  { title: 'Captain America: The Winter Soldier', year: '2014', group: 'The Infinity Saga · Phase Two', tag: 'Phase 2' },
  { title: 'Guardians of the Galaxy', year: '2014', group: 'The Infinity Saga · Phase Two', tag: 'Phase 2' },
  { title: 'Avengers: Age of Ultron', year: '2015', group: 'The Infinity Saga · Phase Two', tag: 'Phase 2' },
  { title: 'Ant-Man', year: '2015', group: 'The Infinity Saga · Phase Two', tag: 'Phase 2' },
  { title: 'Captain America: Civil War', year: '2016', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Doctor Strange', year: '2016', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Guardians of the Galaxy Vol. 2', year: '2017', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Spider-Man: Homecoming', year: '2017', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Thor: Ragnarok', year: '2017', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Black Panther', year: '2018', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Avengers: Infinity War', year: '2018', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Ant-Man and the Wasp', year: '2018', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Captain Marvel', year: '2019', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Avengers: Endgame', year: '2019', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Spider-Man: Far From Home', year: '2019', group: 'The Infinity Saga · Phase Three', tag: 'Phase 3' },
  { title: 'Black Widow', year: '2021', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'Shang-Chi and the Legend of the Ten Rings', year: '2021', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'Eternals', year: '2021', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'Spider-Man: No Way Home', year: '2021', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'WandaVision', year: '2021', group: 'The Multiverse Saga · Series', tag: 'Phase 4 · Series' },
  { title: 'Doctor Strange in the Multiverse of Madness', year: '2022', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'Thor: Love and Thunder', year: '2022', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'Black Panther: Wakanda Forever', year: '2022', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'Ant-Man and the Wasp: Quantumania', year: '2023', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'Guardians of the Galaxy Vol. 3', year: '2023', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'The Marvels', year: '2023', group: 'The Multiverse Saga', tag: 'Phase 4' },
  { title: 'Deadpool & Wolverine', year: '2024', group: 'Beyond the Saga', tag: 'Phase 5' },
  { title: 'Captain America: Brave New World', year: '2025', group: 'Beyond the Saga', tag: 'Phase 5' },
  { title: 'Thunderbolts*', year: '2025', group: 'Beyond the Saga', tag: 'Phase 5' },
  { title: 'The Fantastic Four: First Steps', year: '2025', group: 'Beyond the Saga', tag: 'Phase 6' },
  { title: 'Spider-Man: Brand New Day', year: '2026', group: 'Beyond the Saga', tag: 'Phase 6' },
  { title: 'Avengers: Doomsday', year: '2026', group: 'Beyond the Saga', tag: 'Phase 6' },
  { title: 'Loki S1 & S2', year: '2021', group: 'Multiverse series', tag: 'Series' },
  { title: 'Ghost Rider', year: '2007', group: 'Related Marvel stories', tag: 'Related' },
  { title: 'Ghost Rider: Spirit of Vengeance', year: '2011', group: 'Related Marvel stories', tag: 'Related' },
  { title: 'Moon Knight', year: '2022', group: 'Related Marvel stories', tag: 'Series' },
  { title: 'All X-Men Movies', year: '2000–2020', group: 'Related Marvel stories', tag: 'Related', optional: true },
  { title: 'DareDevil', year: '2015', group: 'Related Marvel stories', tag: 'Series', optional: true }
];

const STORAGE_KEY = 'marvel-roadmap-watched-v1';
const list = document.querySelector('#roadmap-list');
const search = document.querySelector('#search');
const empty = document.querySelector('#empty-state');
let watched = loadWatched();
let activeFilter = 'all';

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
  const visible = titles.map((item, index) => ({ ...item, index })).filter(item => {
    const isWatched = watched.has(item.title);
    return item.title.toLowerCase().includes(query) &&
      (activeFilter === 'all' || (activeFilter === 'watched' ? isWatched : !isWatched));
  });
  const groups = new Map();
  visible.forEach(item => {
    if (!groups.has(item.group)) groups.set(item.group, []);
    groups.get(item.group).push(item);
  });
  list.replaceChildren();
  groups.forEach((items, group) => {
    const section = document.createElement('section');
    section.className = 'timeline-group';
    const heading = document.createElement('div');
    heading.className = 'group-label';
    heading.innerHTML = `<span class="group-bar" aria-hidden="true"></span><h3></h3><small>${items.length} ${items.length === 1 ? 'title' : 'titles'}</small>`;
    heading.querySelector('h3').textContent = group;
    const grid = document.createElement('div');
    grid.className = 'movie-grid';
    items.forEach(item => {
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
      const phase = document.createElement('span');
      phase.className = 'phase-pill';
      phase.textContent = item.tag;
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
      top.append(phase, status);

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
    section.append(heading, grid);
    list.append(section);
  });
  empty.hidden = visible.length !== 0;
  document.querySelector('#entry-count').textContent = `${titles.length} TITLES`;
  updateProgress();
}
function updateProgress() {
  const count = watched.size;
  const percent = Math.round(count / titles.length * 100);
  document.querySelector('#progress-label').textContent = `${count} of ${titles.length} watched`;
  document.querySelector('#progress-percent').textContent = `${percent}%`;
  document.querySelector('#progress-fill').style.width = `${percent}%`;
  document.querySelector('.progress-track').setAttribute('aria-valuenow', String(percent));
  document.querySelector('#progress-message').textContent = percent === 100 ? 'Universe explored. What a journey.' : count ? 'The universe is opening up.' : 'Every saga starts somewhere.';
}
search.addEventListener('input', render);
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(filter => filter.classList.toggle('active', filter === button));
  render();
}));
document.querySelector('#reset-button').addEventListener('click', () => {
  if (!watched.size || window.confirm('Clear all your watch progress?')) {
    watched.clear(); persist(); render();
  }
});
render();

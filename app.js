'use strict';

// Edit this list or add poster images in posters/ using the matching file name.
// Example: posters/iron-man.jpg for "Iron Man".
const titles = [
  { title: 'Hulk', group: 'Optional prelude', optional: true },
  { title: 'Spider-Man', group: 'Pre-MCU beginnings' },
  { title: 'Spider-Man 2', group: 'Pre-MCU beginnings' },
  { title: 'Spider-Man 3', group: 'Pre-MCU beginnings' },
  { title: 'The Amazing Spider-Man', group: 'Pre-MCU beginnings' },
  { title: 'The Amazing Spider-Man 2', group: 'Pre-MCU beginnings' },
  { title: 'Iron Man', group: 'The Infinity Saga · Phase One' },
  { title: 'The Incredible Hulk', group: 'The Infinity Saga · Phase One' },
  { title: 'Iron Man 2', group: 'The Infinity Saga · Phase One' },
  { title: 'Thor', group: 'The Infinity Saga · Phase One' },
  { title: 'Captain America: The First Avenger', group: 'The Infinity Saga · Phase One' },
  { title: 'The Avengers', group: 'The Infinity Saga · Phase One' },
  { title: 'Iron Man 3', group: 'The Infinity Saga · Phase Two' },
  { title: 'Thor: The Dark World', group: 'The Infinity Saga · Phase Two' },
  { title: 'Captain America: The Winter Soldier', group: 'The Infinity Saga · Phase Two' },
  { title: 'Guardians of the Galaxy', group: 'The Infinity Saga · Phase Two' },
  { title: 'Avengers: Age of Ultron', group: 'The Infinity Saga · Phase Two' },
  { title: 'Ant-Man', group: 'The Infinity Saga · Phase Two' },
  { title: 'Captain America: Civil War', group: 'The Infinity Saga · Phase Three' },
  { title: 'Doctor Strange', group: 'The Infinity Saga · Phase Three' },
  { title: 'Guardians of the Galaxy Vol. 2', group: 'The Infinity Saga · Phase Three' },
  { title: 'Spider-Man: Homecoming', group: 'The Infinity Saga · Phase Three' },
  { title: 'Thor: Ragnarok', group: 'The Infinity Saga · Phase Three' },
  { title: 'Black Panther', group: 'The Infinity Saga · Phase Three' },
  { title: 'Avengers: Infinity War', group: 'The Infinity Saga · Phase Three' },
  { title: 'Ant-Man and the Wasp', group: 'The Infinity Saga · Phase Three' },
  { title: 'Captain Marvel', group: 'The Infinity Saga · Phase Three' },
  { title: 'Avengers: Endgame', group: 'The Infinity Saga · Phase Three' },
  { title: 'Spider-Man: Far From Home', group: 'The Infinity Saga · Phase Three' },
  { title: 'Black Widow', group: 'The Multiverse Saga' },
  { title: 'Shang-Chi and the Legend of the Ten Rings', group: 'The Multiverse Saga' },
  { title: 'Eternals', group: 'The Multiverse Saga' },
  { title: 'Spider-Man: No Way Home', group: 'The Multiverse Saga' },
  { title: 'WandaVision', group: 'The Multiverse Saga · Series' },
  { title: 'Doctor Strange in the Multiverse of Madness', group: 'The Multiverse Saga' },
  { title: 'Thor: Love and Thunder', group: 'The Multiverse Saga' },
  { title: 'Black Panther: Wakanda Forever', group: 'The Multiverse Saga' },
  { title: 'Ant-Man and the Wasp: Quantumania', group: 'The Multiverse Saga' },
  { title: 'Guardians of the Galaxy Vol. 3', group: 'The Multiverse Saga' },
  { title: 'The Marvels', group: 'The Multiverse Saga' },
  { title: 'Deadpool & Wolverine', group: 'Beyond the Saga' },
  { title: 'Captain America: Brave New World', group: 'Beyond the Saga' },
  { title: 'Thunderbolts*', group: 'Beyond the Saga' },
  { title: 'The Fantastic Four: First Steps', group: 'Beyond the Saga' },
  { title: 'Spider-Man: Brand New Day', group: 'Beyond the Saga' },
  { title: 'Avengers: Doomsday', group: 'Beyond the Saga' },
  { title: 'Loki S1 & S2', group: 'Multiverse series' },
  { title: 'Ghost Rider', group: 'Related Marvel stories' },
  { title: 'Ghost Rider: Spirit of Vengeance', group: 'Related Marvel stories' },
  { title: 'Moon Knight', group: 'Related Marvel stories' },
  { title: 'All X-Men Movies', group: 'Related Marvel stories', optional: true },
  { title: 'DareDevil', group: 'Related Marvel stories', optional: true }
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
function posterPath(title) {
  return `posters/${title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.jpg`;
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
    heading.innerHTML = `<span class="group-dot" aria-hidden="true"></span><h3></h3><small>${items.length} ${items.length === 1 ? 'title' : 'titles'}</small>`;
    heading.querySelector('h3').textContent = group;
    const grid = document.createElement('div');
    grid.className = 'movie-grid';
    items.forEach(item => {
      const card = document.createElement('article');
      card.className = `movie-card${watched.has(item.title) ? ' is-watched' : ''}`;
      const number = String(item.index + 1).padStart(2, '0');
      const image = document.createElement('img');
      image.className = 'poster';
      image.src = posterPath(item.title);
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.onerror = () => { image.hidden = true; };
      const info = document.createElement('div');
      info.className = 'movie-info';
      const title = document.createElement('div');
      title.className = 'movie-title';
      title.textContent = item.title;
      if (item.optional) {
        const tag = document.createElement('span');
        tag.className = 'optional-tag';
        tag.textContent = 'OPTIONAL';
        title.append(' ', tag);
      }
      const meta = document.createElement('div');
      meta.className = 'movie-meta';
      meta.textContent = `${item.index + 1} · ${item.group}`;
      info.append(title, meta);
      const toggle = document.createElement('input');
      toggle.type = 'checkbox';
      toggle.className = 'watch-toggle';
      toggle.checked = watched.has(item.title);
      toggle.setAttribute('aria-label', `Mark ${item.title} as watched`);
      toggle.addEventListener('change', () => {
        if (toggle.checked) watched.add(item.title); else watched.delete(item.title);
        persist(); render();
      });
      card.append(number, image, info, toggle);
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

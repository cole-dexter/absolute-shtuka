// Build the contents from the visible notes so new research sections can link directly.
const research = document.getElementById('research');
const index = research.querySelector('.notes-index-links');
const contents = document.getElementById('notes-contents');
const compact = matchMedia('(max-width: 760px)');
const links = new Map();
const notes = new Map();

function addLink(note, parent) {
  const route = note.dataset.noteRoute;
  const link = document.createElement('a');
  link.href = '#research/' + route;
  link.textContent = note.dataset.noteLabel;
  parent.append(link);
  links.set(route, link);
  notes.set(route, note);
}

for (const group of research.querySelectorAll('[data-note-group]')) {
  const list = document.createElement('details');
  const label = document.createElement('summary');
  label.textContent = group.dataset.noteGroup;
  list.append(label);
  for (const note of group.querySelectorAll('[data-note-route]')) addLink(note, list);
  index.append(list);
}
addLink(research.querySelector('[data-note-route="sources"]'), index);

// Group the existing bibliography by provenance. Keep each link and its attribution.
const sourceList = document.getElementById('sources');
const shelves = new Map([
  ['Announcement and first-hand clarification', []],
  ['Project calculations', []],
  ['Independent reconstructions', []],
  ['Mathematical background', []]
]);
for (const source of sourceList.querySelectorAll('a')) {
  const {hostname, pathname} = new URL(source.href);
  let group = 'Mathematical background';
  if (hostname === 'alpo.ge' || hostname === 'mathoverflow.net' || hostname === 'x.com') group = 'Announcement and first-hand clarification';
  else if (hostname === 'github.com' && pathname.startsWith('/cole-dexter/absolute-shtuka/')) group = 'Project calculations';
  else if (hostname === 'www.math.uwaterloo.ca' || pathname.startsWith('/JoseBrox/')) group = 'Independent reconstructions';
  shelves.get(group).push(source);
}
for (const [title, sources] of shelves) {
  if (!sources.length) continue;
  const shelf = document.createElement('div');
  const heading = document.createElement('h3');
  heading.textContent = title;
  shelf.className = 'notes-source-group';
  shelf.append(heading, ...sources);
  sourceList.append(shelf);
}

let current;
function setCurrent(route) {
  if (route === current) return;
  links.get(current)?.removeAttribute('aria-current');
  links.get(route)?.setAttribute('aria-current', 'location');
  current = route;
}

function applyRoute() {
  const [path, query] = location.hash.slice(1).split('?');
  const [page, route] = path.split('/');
  if (page !== 'research') return;
  const link = links.get(route);
  if (link) {
    const group = link.closest('.notes-index-links details');
    if (group) group.open = true;
    setCurrent(route);
    if (compact.matches) contents.open = false;
    // The experiment router restores controls and scrolls the selected panel.
    if (!['fields', 'nodes', 'isogenies', 'height'].includes(route)) {
      notes.get(route).scrollIntoView({block: 'start'});
    }
  } else if (!route && !query) {
    window.scrollTo(0, 0);
    setCurrent(notes.keys().next().value);
  }
}

function resetIndex() {
  contents.open = !compact.matches;
}
resetIndex();
index.querySelector('details').open = true;
compact.addEventListener('change', resetIndex);

// Track the note being read without changing its URL or the browser's history.
let queued = false;
window.addEventListener('scroll', () => {
  if (research.hidden || queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    if (research.hidden || (compact.matches && contents.open)) return;
    let visible = notes.keys().next().value;
    for (const [route, note] of notes) {
      if (note.getBoundingClientRect().top > (compact.matches ? 84 : 40)) break;
      visible = route;
    }
    setCurrent(visible);
  });
}, {passive: true});

// Preserve built-in experiment routes, back/forward travel and same-link jumps.
window.addEventListener('hashchange', () => requestAnimationFrame(applyRoute));
research.addEventListener('click', event => {
  const link = event.target.closest('.notes-index a, .notes-return');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (compact.matches && index.contains(link)) contents.open = false;
  if (link.hash === location.hash) {
    const route = link.hash.split('/')[1];
    if (notes.has(route)) notes.get(route).scrollIntoView({block: 'start'});
    applyRoute();
  }
  if (link.classList.contains('notes-return')) {
    if (compact.matches) contents.open = true;
    contents.querySelector('summary').focus({preventScroll: true});
  } else {
    const note = notes.get(link.hash.split('/')[1]);
    note?.querySelector('h2')?.focus({preventScroll: true});
  }
});
// Restore deep links after the browser has restored the previous scroll position.
if (document.readyState === "complete") requestAnimationFrame(applyRoute);
else window.addEventListener("load", () => requestAnimationFrame(applyRoute), {once: true});

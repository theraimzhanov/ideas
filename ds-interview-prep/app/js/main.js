import * as store from './store.js';
import { QUESTIONS } from '../data/questions/index.js';
import { dueQueue } from './srs.js';

const ROUTES = [
  { path: 'today', label: 'Today', icon: '🏠', load: () => import('./views/today.js') },
  { path: 'bank', label: 'Questions', icon: '📚', load: () => import('./views/bank.js') },
  { path: 'q', hidden: true, load: () => import('./views/question.js') },
  { path: 'cards', label: 'Flashcards', icon: '🃏', load: () => import('./views/cards.js'), badge: dueCount },
  { path: 'mock', label: 'Mock rounds', icon: '⏱️', load: () => import('./views/mock.js') },
  { path: 'sql', label: 'SQL lab', icon: '🗃️', load: () => import('./views/sql.js') },
  { path: 'python', label: 'Python lab', icon: '🐍', load: () => import('./views/python.js') },
  { path: 'plan', label: 'Study plan', icon: '🗓️', load: () => import('./views/plan.js') },
  { path: 'stories', label: 'Story bank', icon: '🗣️', load: () => import('./views/stories.js') },
  { path: 'trends', label: "What's changing", icon: '📰', load: () => import('./views/trends.js') },
  { path: 'settings', label: 'Settings', icon: '⚙️', load: () => import('./views/settings.js') },
];

function dueCount() {
  const s = store.get();
  return dueQueue(QUESTIONS.map(q => q.id), s.cards, Date.now(), { newLimit: 0 }).length;
}

function renderNav(current) {
  const nav = document.getElementById('nav');
  nav.innerHTML = ROUTES.filter(r => !r.hidden).map(r => {
    const b = r.badge ? r.badge() : 0;
    const cur = r.path === current || (current === 'q' && r.path === 'bank');
    return `<li><a href="#/${r.path}"${cur ? ' aria-current="page"' : ''}><span class="ico" aria-hidden="true">${r.icon}</span><span>${r.label}</span>${b ? `<span class="badge" aria-label="${b} due">${b}</span>` : ''}</a></li>`;
  }).join('');
}

let cleanup = null;
let navigated = false;
let token = 0;

async function route() {
  const hash = location.hash.replace(/^#\/?/, '') || 'today';
  const [path, ...params] = hash.split('/').map(decodeURIComponent);
  const r = ROUTES.find(x => x.path === path) || ROUTES[0];
  renderNav(r.path);
  document.getElementById('toast')?.classList.remove('show');
  const main = document.getElementById('main');
  if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { console.error(e); } }
  cleanup = null;
  const my = ++token;
  try {
    const mod = await r.load();
    if (my !== token) return;
    main.innerHTML = '';
    cleanup = await mod.render(main, params, { rerenderNav: () => renderNav(r.path) });
    document.title = `${r.label || 'Question'} · DS Interview Workspace`;
    // Move focus to the new page on navigation, but not on first load, so Tab still reaches the skip link first.
    if (navigated && !location.hash.includes('#q-')) main.focus({ preventScroll: true });
    navigated = true;
    window.scrollTo(0, 0);
  } catch (e) {
    console.error(e);
    main.innerHTML = `<div class="callout bad"><strong>Something went wrong loading this page.</strong><br>${String(e.message || e).replace(/</g, '&lt;')}</div>`;
  }
}

window.addEventListener('hashchange', route);
store.onChange(() => {
  const hash = location.hash.replace(/^#\/?/, '') || 'today';
  renderNav(hash.split('/')[0]);
});
route();

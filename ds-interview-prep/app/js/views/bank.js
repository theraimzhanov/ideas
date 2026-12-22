import * as store from '../store.js';
import { QUESTIONS } from '../../data/questions/index.js';
import { TRACKS, FORMATS, ROLES, TRENDS, trackById } from '../../data/tracks.js';
import { mastery } from '../srs.js';
import { esc, trendChip, fmtChips, diffDots } from '../ui.js';

const filters = { track: '', diff: '', format: '', role: '', trend: '', starred: false, q: '' };

export function matches(q, f, s) {
  if (f.track && q.track !== f.track) return false;
  if (f.diff && String(q.diff) !== String(f.diff)) return false;
  if (f.format && !q.formats.includes(f.format)) return false;
  if (f.role && !q.roles.includes(f.role)) return false;
  if (f.trend && q.trend !== f.trend) return false;
  if (f.starred && !s.starred[q.id]) return false;
  if (f.q) {
    const hay = (q.title + ' ' + q.prompt + ' ' + q.answer).toLowerCase();
    if (!f.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return true;
}

const opt = (v, label, cur) => `<option value="${esc(v)}"${String(cur) === String(v) ? ' selected' : ''}>${esc(label)}</option>`;

export function render(el, params) {
  if (params[0] !== undefined) filters.track = trackById[params[0]] ? params[0] : '';

  el.innerHTML = `
    <h1>Question bank</h1>
    <p class="sub">${QUESTIONS.length} questions across ${TRACKS.length} tracks. Each has hints, a model answer, an interviewer rubric, follow-ups and common mistakes.</p>
    <div class="filters" role="search">
      <input type="search" id="f-q" placeholder="Search questions and answers…" value="${esc(filters.q)}" aria-label="Search">
      <select id="f-track" aria-label="Track">${opt('', 'All tracks', filters.track)}${TRACKS.map(t => opt(t.id, `${t.icon} ${t.name}`, filters.track)).join('')}</select>
      <select id="f-format" aria-label="Round type">${opt('', 'Any round type', filters.format)}${Object.entries(FORMATS).map(([k, v]) => opt(k, v, filters.format)).join('')}</select>
      <select id="f-role" aria-label="Role">${opt('', 'Any role', filters.role)}${Object.entries(ROLES).map(([k, v]) => opt(k, v, filters.role)).join('')}</select>
      <select id="f-trend" aria-label="Trend">${opt('', 'Any trend', filters.trend)}${Object.entries(TRENDS).map(([k, v]) => opt(k, v.label, filters.trend)).join('')}</select>
      <select id="f-diff" aria-label="Difficulty">${opt('', 'Any difficulty', filters.diff)}${opt(1, 'Easy', filters.diff)}${opt(2, 'Medium', filters.diff)}${opt(3, 'Hard', filters.diff)}</select>
      <label class="row" style="margin:0;color:var(--ink)"><input type="checkbox" id="f-starred" ${filters.starred ? 'checked' : ''}> ★ Starred</label>
    </div>
    <div id="track-intro"></div>
    <div class="card"><ul class="qlist" id="list"></ul></div>
  `;

  const list = el.querySelector('#list');
  const intro = el.querySelector('#track-intro');

  function draw() {
    const s = store.get();
    const rows = QUESTIONS.filter(q => matches(q, filters, s));
    const t = trackById[filters.track];
    intro.innerHTML = t ? `<div class="callout" style="margin-bottom:1rem"><strong>${t.icon} ${esc(t.name)}</strong> ${trendChip(t.trend)}<br>${esc(t.blurb)}
      <div class="row" style="margin-top:.5rem"><a class="btn small" href="#/cards/${t.id}">🃏 Flashcards for this track</a></div></div>` : '';
    list.innerHTML = rows.length ? rows.map(q => {
      const m = mastery(s.cards[q.id]);
      return `<li><a href="#/q/${q.id}">
        <div class="row between"><span class="qt">${s.starred[q.id] ? '★ ' : ''}${esc(q.title)}</span><span class="row">${diffDots(q.diff)} ${trendChip(q.trend)}</span></div>
        <div class="row muted" style="font-size:.85rem;margin-top:.2rem">${trackById[q.track].icon} ${esc(trackById[q.track].name)} · ~${q.time} min · ${fmtChips(q.formats)}
        ${s.cards[q.id] ? `· <span title="Mastery">${Math.round(m * 100)}% mastered</span>` : ''}${s.notes[q.id] ? ' · 📝 note' : ''}</div>
      </a></li>`;
    }).join('') : '<li class="empty">No questions match these filters.</li>';
  }

  const bind = (id, key, isCheck) => el.querySelector(id).addEventListener(isCheck ? 'change' : 'input', e => {
    filters[key] = isCheck ? e.target.checked : e.target.value;
    if (key === 'track') history.replaceState(null, '', filters.track ? `#/bank/${filters.track}` : '#/bank');
    draw();
  });
  bind('#f-q', 'q'); bind('#f-track', 'track'); bind('#f-format', 'format'); bind('#f-role', 'role');
  bind('#f-trend', 'trend'); bind('#f-diff', 'diff'); bind('#f-starred', 'starred', true);
  draw();
}

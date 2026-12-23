import { esc } from './md.js';
import { TRENDS, FORMATS, trackById } from '../data/tracks.js';

export { esc };

export function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

export const trendChip = trend => {
  const t = TRENDS[trend] || TRENDS.core;
  return `<span class="chip ${t.cls}">${esc(t.label)}</span>`;
};

export const fmtChips = (formats = []) => formats.map(f => `<span class="chip fmt">${esc(FORMATS[f] || f)}</span>`).join(' ');

export const diffDots = d => `<span class="diff" title="Difficulty ${d}/3" aria-label="Difficulty ${d} of 3">${'●'.repeat(d)}${'○'.repeat(3 - d)}</span>`;

export const trackLabel = id => { const t = trackById[id]; return t ? `${t.icon} ${esc(t.name)}` : esc(id); };

export const bar = (v, cls = '', label = 'Progress') => `<div class="bar ${cls}" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v)}"><span style="width:${Math.max(0, Math.min(100, v))}%"></span></div>`;

export function fmtTime(sec) {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function download(name, text, type = 'application/json') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}

// Delegate clicks: data-act="name" -> handlers[name](el, event)
export function bindActions(root, handlers) {
  root.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || !root.contains(el)) return;
    const fn = handlers[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
}

// Tab key inserts two spaces in code textareas.
export function codeEditor(ta) {
  ta.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      const { selectionStart: s, selectionEnd: en, value } = ta;
      ta.value = value.slice(0, s) + '  ' + value.slice(en);
      ta.selectionStart = ta.selectionEnd = s + 2;
    }
  });
}

import * as store from '../store.js';
import { QUESTIONS, questionById } from '../../data/questions/index.js';
import { TRACKS, trackById } from '../../data/tracks.js';
import { review, dueQueue, GRADES, previewIntervals } from '../srs.js';
import { esc, trendChip, toast } from '../ui.js';
import { md } from '../md.js';
import { questionBody } from './question.js';

export function render(el, params) {
  const trackId = trackById[params[0]] ? params[0] : '';
  const s0 = store.get();
  const pool = QUESTIONS.filter(q => !trackId || q.track === trackId).map(q => q.id);
  let queue = dueQueue(pool, s0.cards, Date.now(), { newLimit: 10 });
  let done = 0;
  let revealed = false;

  const header = () => `
    <h1>Flashcards</h1>
    <p class="sub">Spaced repetition: rate how well you knew each answer. Hard cards come back soon, easy ones in days or weeks.</p>
    <div class="filters">
      <select id="track" aria-label="Track"><option value="">All tracks</option>${TRACKS.map(t => `<option value="${t.id}"${t.id === trackId ? ' selected' : ''}>${t.icon} ${esc(t.name)}</option>`).join('')}</select>
      <span class="muted" id="count"></span>
    </div>`;

  function draw() {
    const id = queue[0];
    el.innerHTML = header();
    el.querySelector('#track').onchange = e => { location.hash = e.target.value ? `#/cards/${e.target.value}` : '#/cards'; };
    el.querySelector('#count').textContent = `${queue.length} left in this session · ${done} reviewed`;
    const box = document.createElement('div');
    el.appendChild(box);
    if (!id) {
      const st = store.get();
      const next = pool.map(i => st.cards[i]?.due).filter(Boolean).sort((a, b) => a - b)[0];
      box.innerHTML = `<div class="card empty"><div style="font-size:2rem">🎉</div><h2>All caught up${trackId ? ` for ${esc(trackById[trackId].name)}` : ''}</h2>
        <p>${done ? `You reviewed ${done} card${done === 1 ? '' : 's'}.` : 'Nothing is due right now.'} ${next ? `Next card is due ${new Date(next).toLocaleString()}.` : ''}</p>
        <div class="row" style="justify-content:center"><button class="primary" id="more">Learn 10 more new cards</button><a class="btn" href="#/mock">Try a mock round</a></div></div>`;
      box.querySelector('#more').onclick = () => {
        const st = store.get();
        queue = pool.filter(i => !st.cards[i]).slice(0, 10);
        if (!queue.length) { toast('No new cards left in this track'); return; }
        draw();
      };
      return;
    }
    const q = questionById[id];
    const card = store.get().cards[id];
    box.innerHTML = `<div class="card flash">
      <div class="row between"><span class="muted">${trackById[q.track].icon} ${esc(trackById[q.track].name)}</span>${card ? '' : '<span class="chip new">New card</span>'}</div>
      <h2 style="margin-top:.4rem">${esc(q.title)} ${trendChip(q.trend)}</h2>
      <div id="body"></div>
      <div id="controls" style="margin-top:auto;padding-top:1rem"></div>
    </div>`;
    const body = box.querySelector('#body'), controls = box.querySelector('#controls');
    if (!revealed) {
      body.innerHTML = `<div class="prompt">${md(q.prompt)}</div>
        <p class="muted">Answer out loud, or write the key points, then reveal.</p>
        <textarea id="attempt" placeholder="Optional: write your key points" aria-label="Your attempt"></textarea>`;
      controls.innerHTML = `<button class="primary" id="reveal">Reveal answer <small>(space)</small></button> <a class="btn" href="#/q/${q.id}">Open full page</a>`;
      controls.querySelector('#reveal').onclick = () => { revealed = true; draw(); };
    } else {
      body.innerHTML = questionBody(q, { showHints: false, open: true });
      controls.innerHTML = `<p class="muted">How well did you know it? (keys 1–4)</p><div class="row grades">${previewIntervals(card).map((iv, g) =>
        `<button class="g${g}" data-g="${g}">${GRADES[g]}<small>${iv}</small></button>`).join('')}</div>`;
      controls.querySelectorAll('[data-g]').forEach(b => b.onclick = () => grade(Number(b.dataset.g)));
    }
  }

  function grade(g) {
    const id = queue.shift();
    store.update(st => { st.cards[id] = review(st.cards[id], g); });
    store.logActivity(1);
    done++;
    if (g === 0) queue.push(id);  // see it again this session
    revealed = false;
    draw();
  }

  function onKey(e) {
    if (e.target.matches('textarea, input, select')) return;
    if (!queue.length) return;
    if (!revealed && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); revealed = true; draw(); }
    else if (revealed && ['1', '2', '3', '4'].includes(e.key)) grade(Number(e.key) - 1);
  }
  document.addEventListener('keydown', onKey);
  draw();
  return () => document.removeEventListener('keydown', onKey);
}

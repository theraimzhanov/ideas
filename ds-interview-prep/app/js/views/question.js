import * as store from '../store.js';
import { QUESTIONS, questionById } from '../../data/questions/index.js';
import { trackById } from '../../data/tracks.js';
import { review, GRADES, previewIntervals, mastery } from '../srs.js';
import { md } from '../md.js';
import { esc, trendChip, fmtChips, diffDots, toast } from '../ui.js';

// Shared renderer for the body of a question (used by bank, flashcards and mock rounds).
export function questionBody(q, { showHints = true, open = false } = {}) {
  return `
    <div class="prompt">${md(q.prompt)}</div>
    ${q.artifact ? `<h2 class="h3">${q.artifact.lang === 'sql' ? 'AI-written SQL' : 'AI-written code'}</h2>${md('```' + q.artifact.lang + '\n' + q.artifact.code + '\n```')}` : ''}
    ${showHints && q.hints?.length ? `<details><summary>💡 Hints (${q.hints.length})</summary><ul>${q.hints.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>` : ''}
    <details ${open ? 'open' : ''} class="answer"><summary>✅ Model answer</summary>${md(q.answer)}</details>
    <details ${open ? 'open' : ''}><summary>🎯 What the interviewer checks (rubric)</summary><ul>${q.rubric.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>
    ${q.followups?.length ? `<details><summary>↪️ Follow-up questions</summary><ul>${q.followups.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>` : ''}
    ${q.pitfalls?.length ? `<details><summary>⚠️ Common mistakes</summary><ul>${q.pitfalls.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>` : ''}
  `;
}

export function render(el, params) {
  const q = questionById[params[0]];
  if (!q) { el.innerHTML = '<h1>Question not found</h1><p><a href="#/bank">Back to the bank</a></p>'; return; }
  const t = trackById[q.track];
  const sameTrack = QUESTIONS.filter(x => x.track === q.track);
  const idx = sameTrack.indexOf(q);
  const prev = sameTrack[idx - 1], next = sameTrack[idx + 1];

  function draw() {
    const s = store.get();
    const card = s.cards[q.id];
    el.innerHTML = `
      <p><a href="#/bank/${q.track}">← ${t.icon} ${esc(t.name)}</a></p>
      <div class="row between"><h1>${esc(q.title)}</h1>
        <button class="ghost" id="star" aria-pressed="${!!s.starred[q.id]}" title="Star">${s.starred[q.id] ? '★ Starred' : '☆ Star'}</button></div>
      <div class="row" style="margin-bottom:1rem">${diffDots(q.diff)} ${trendChip(q.trend)} <span class="muted">~${q.time} min</span> ${fmtChips(q.formats)}</div>
      <p class="muted">Try to answer out loud (or in the notes box) <strong>before</strong> opening the model answer.</p>
      ${questionBody(q)}
      <h2 class="h3">Your notes</h2>
      <textarea id="note" placeholder="Your own answer, things you forgot, links…" aria-label="Your notes">${esc(s.notes[q.id] || '')}</textarea>
      <h2 class="h3">How well did you know it?</h2>
      <p class="muted">${card ? `Mastery ${Math.round(mastery(card) * 100)}% · next review ${new Date(card.due).toLocaleDateString()}` : 'Not in your review queue yet. Rating it adds it.'}</p>
      <div class="row grades">${previewIntervals(card).map((iv, g) => `<button class="g${g}" data-g="${g}">${GRADES[g]}<small>${iv}</small></button>`).join('')}</div>
      <div class="row between" style="margin-top:1.5rem">
        ${prev ? `<a class="btn" href="#/q/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="btn" href="#/q/${next.id}">${esc(next.title)} →</a>` : ''}
      </div>`;

    el.querySelector('#star').onclick = () => { store.update(st => { if (st.starred[q.id]) delete st.starred[q.id]; else st.starred[q.id] = true; }); draw(); };
    let tmr;
    el.querySelector('#note').addEventListener('input', e => {
      clearTimeout(tmr);
      const v = e.target.value;
      tmr = setTimeout(() => store.update(st => { if (v.trim()) st.notes[q.id] = v; else delete st.notes[q.id]; }), 400);
    });
    el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = Number(b.dataset.g);
      store.update(st => { st.cards[q.id] = review(st.cards[q.id], g); });
      store.logActivity(1);
      toast(`Saved: ${GRADES[g]}`);
      draw();
    });
  }
  draw();
}

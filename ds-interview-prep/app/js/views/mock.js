import * as store from '../store.js';
import { QUESTIONS, questionById } from '../../data/questions/index.js';
import { ROUNDS, roundById } from '../../data/rounds.js';
import { ROLES, trackById } from '../../data/tracks.js';
import { mastery } from '../srs.js';
import { md } from '../md.js';
import { esc, fmtTime, toast, trendChip } from '../ui.js';

// Pick questions for a round: per track, prefer questions you know least and haven't mocked recently.
export function pickQuestions(round, state, rand = Math.random) {
  const recent = new Set((state.mocks || []).slice(-5).flatMap(m => Object.keys(m.scores || {})));
  const ids = [];
  for (const [track, n] of Object.entries(round.pick)) {
    const pool = QUESTIONS.filter(q => q.track === track);
    const ranked = pool.map(q => ({ q, k: mastery(state.cards[q.id]) + (recent.has(q.id) ? 1 : 0) + rand() * 0.3 }))
      .sort((a, b) => a.k - b.k).slice(0, n).map(x => x.q.id);
    ids.push(...ranked);
  }
  return ids;
}

let session = null; // { roundId, ids, idx, started, ai, noNotes, notes:{}, audio:{}, phase }
let tick = null;
let recorder = null;

export function render(el, params) {
  if (params[0] && roundById[params[0]] && (!session || session.roundId !== params[0])) {
    // arriving at #/mock/<round> starts the setup screen for that round
    return setup(el, roundById[params[0]]);
  }
  if (session) return session.phase === 'grade' ? grade(el) : runRound(el);
  return list(el);
}

function list(el) {
  const s = store.get();
  const role = s.profile.role;
  const sorted = [...ROUNDS].sort((a, b) => (b.roles.includes(role) - a.roles.includes(role)));
  const hist = [...s.mocks].reverse();
  el.innerHTML = `
    <h1>Mock interview rounds</h1>
    <p class="sub">Timed rounds in the 2026 formats. Speak your answers (record yourself if you like), then grade yourself honestly against the interviewer's rubric.</p>
    <div class="grid two">${sorted.map(r => `
      <a class="card link" href="#/mock/${r.id}">
        <div class="row between"><strong>${esc(r.name)}</strong><span class="muted">${r.minutes} min</span></div>
        <p class="muted" style="margin:.3rem 0">${esc(r.about)}</p>
        <div class="row">${r.ai ? '<span class="chip new">AI allowed</span>' : '<span class="chip">No AI</span>'}
        ${r.roles.includes(role) ? `<span class="chip fmt">Fits ${esc(ROLES[role])}</span>` : ''}
        <span class="muted" style="font-size:.85rem">${Object.entries(r.pick).map(([t, n]) => `${n}× ${trackById[t].icon}`).join(' ')}</span></div>
      </a>`).join('')}</div>
    <h2>History</h2>
    ${hist.length ? `<div class="card"><table><thead><tr><th>Date</th><th>Round</th><th>Score</th><th>Time</th></tr></thead><tbody>
      ${hist.map(m => { const tot = Object.values(m.scores).reduce((a, x) => a + x.total, 0), hit = Object.values(m.scores).reduce((a, x) => a + x.hit.length, 0);
        return `<tr><td>${esc(m.date)}</td><td>${esc(roundById[m.roundId]?.name || m.roundId)}${m.ai ? ' <span class="chip new">AI</span>' : ''}</td>
        <td>${tot ? Math.round(100 * hit / tot) : 0}% <small class="muted">(${hit}/${tot} rubric points)</small></td><td>${fmtTime(m.durationSec)}</td></tr>`; }).join('')}
      </tbody></table></div>` : '<div class="card empty">No mock rounds yet. Pick one above. 45 minutes, phone on silent.</div>'}
  `;
}

function setup(el, round) {
  el.innerHTML = `
    <p><a href="#/mock">← All rounds</a></p>
    <h1>${esc(round.name)}</h1>
    <p class="sub">${esc(round.about)}</p>
    <div class="card stack">
      <div><strong>${round.minutes} minutes</strong> · ${Object.values(round.pick).reduce((a, b) => a + b, 0)} questions, chosen from what you know least.</div>
      <label class="row" style="color:var(--ink)"><input type="checkbox" id="ai" ${round.ai ? 'checked' : ''}> AI assistant allowed in this round (use your own AI tool in another window; you'll be graded on how you check its work)</label>
      <label class="row" style="color:var(--ink)"><input type="checkbox" id="nonotes"> In-person mode: hide hints and the notes box, so you just talk</label>
      <div class="callout">Tips: say your structure first ("I'll clarify, then …"), think out loud, and state a recommendation at the end of each answer.</div>
      <div><button class="primary" id="start">Start round</button></div>
    </div>`;
  el.querySelector('#start').onclick = () => {
    session = { roundId: round.id, ids: pickQuestions(round, store.get()), idx: 0, started: Date.now(),
      ai: el.querySelector('#ai').checked, noNotes: el.querySelector('#nonotes').checked, notes: {}, audio: {}, phase: 'run' };
    history.replaceState(null, '', '#/mock');
    runRound(el);
  };
}

function stopRec() { if (recorder && recorder.state !== 'inactive') recorder.stop(); }

function runRound(el) {
  const round = roundById[session.roundId];
  const q = questionById[session.ids[session.idx]];
  const total = round.minutes * 60;
  el.innerHTML = `
    <h1 class="sr-only">${esc(round.name)}: question ${session.idx + 1}</h1>
    <div class="row between"><div><strong>${esc(round.name)}</strong> · question ${session.idx + 1} of ${session.ids.length} ${session.ai ? '<span class="chip new">AI allowed</span>' : '<span class="chip">No AI</span>'}</div>
      <div class="timer" id="timer" aria-live="off"></div></div>
    <div class="card stack" style="margin-top:.8rem">
      <div class="row between"><span class="muted">${trackById[q.track].icon} ${esc(trackById[q.track].name)} · suggested ~${q.time} min</span>${trendChip(q.trend)}</div>
      <h2 style="margin:0">${esc(q.title)}</h2>
      <div class="prompt">${md(q.prompt)}</div>
      ${q.artifact ? md('```' + q.artifact.lang + '\n' + q.artifact.code + '\n```') : ''}
      ${!session.noNotes && q.hints?.length ? `<details><summary>💡 Hints (costs nothing here, but note if you used them)</summary><ul>${q.hints.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>` : ''}
      ${session.noNotes ? '<p class="muted">In-person mode: answer out loud.</p>' : `<label for="mnote">Your notes / answer outline</label><textarea id="mnote">${esc(session.notes[q.id] || '')}</textarea>`}
      <div class="row">
        <button id="rec">🎙️ ${session.audio[q.id] ? 'Re-record' : 'Record answer'}</button>
        ${session.audio[q.id] ? `<audio controls src="${session.audio[q.id]}"></audio>` : ''}
        <span class="muted" id="recstate"></span>
      </div>
    </div>
    <div class="row between" style="margin-top:1rem">
      <button id="prev" ${session.idx === 0 ? 'disabled' : ''}>← Previous</button>
      <div class="row"><button class="ghost" id="quit">Quit</button>
      ${session.idx < session.ids.length - 1 ? '<button class="primary" id="next">Next question →</button>' : '<button class="primary" id="finish">Finish and grade</button>'}</div>
    </div>`;

  const timerEl = el.querySelector('#timer');
  const upd = () => {
    const left = total - (Date.now() - session.started) / 1000;
    timerEl.textContent = left >= 0 ? fmtTime(left) : '+' + fmtTime(-left);
    timerEl.classList.toggle('low', left < 300);
  };
  clearInterval(tick); tick = setInterval(upd, 500); upd();

  const note = el.querySelector('#mnote');
  if (note) note.addEventListener('input', () => { session.notes[q.id] = note.value; });
  const go = i => { stopRec(); session.idx = i; runRound(el); };
  el.querySelector('#prev').onclick = () => go(session.idx - 1);
  el.querySelector('#next')?.addEventListener('click', () => go(session.idx + 1));
  el.querySelector('#finish')?.addEventListener('click', () => { stopRec(); session.phase = 'grade'; session.ended = Date.now(); clearInterval(tick); grade(el); });
  el.querySelector('#quit').onclick = () => { if (confirm('Quit this round? Nothing will be saved.')) { stopRec(); session = null; clearInterval(tick); list(el); } };

  const recBtn = el.querySelector('#rec'), recState = el.querySelector('#recstate');
  recBtn.onclick = async () => {
    if (recorder && recorder.state === 'recording') { recorder.stop(); return; }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { toast('Recording is not supported in this browser'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = e => chunks.push(e.data);
      recorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        if (session.audio[q.id]) URL.revokeObjectURL(session.audio[q.id]);
        session.audio[q.id] = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }));
        if (session.phase === 'run' && questionById[session.ids[session.idx]] === q) runRound(el);
      };
      recorder.start();
      recBtn.textContent = '⏹ Stop recording';
      recState.textContent = '● recording (stays on this device)';
    } catch (e) { toast('Microphone permission denied'); }
  };

  return () => { clearInterval(tick); };
}

function grade(el) {
  const round = roundById[session.roundId];
  const dur = Math.round(((session.ended || Date.now()) - session.started) / 1000);
  const checked = session.checked || (session.checked = {});
  el.innerHTML = `
    <h1>Grade your round</h1>
    <p class="sub">${esc(round.name)} · took ${fmtTime(dur)} of ${round.minutes}:00. For each question, read the model answer and tick only the rubric points you really covered.</p>
    ${session.ids.map((id, i) => { const q = questionById[id]; return `
      <div class="card stack" style="margin-bottom:1rem">
        <h2 style="margin:0">${i + 1}. ${esc(q.title)}</h2>
        ${session.notes[id] ? `<details><summary>Your notes</summary><pre class="code" tabindex="0"><code>${esc(session.notes[id])}</code></pre></details>` : ''}
        ${session.audio[id] ? `<div class="row"><span class="muted">Your recording:</span><audio controls src="${session.audio[id]}"></audio></div>` : ''}
        <details><summary>✅ Model answer</summary>${md(q.answer)}</details>
        <fieldset class="rubric" style="border:0;padding:0;margin:0"><legend><strong>Rubric: what did you cover?</strong></legend>
          ${q.rubric.map((r, j) => `<label><input type="checkbox" data-q="${id}" data-j="${j}" ${checked[id]?.includes(j) ? 'checked' : ''}> ${esc(r)}</label>`).join('')}</fieldset>
        ${q.followups?.length ? `<p class="muted">Follow-ups an interviewer might ask: ${q.followups.map(esc).join(' · ')}</p>` : ''}
      </div>`; }).join('')}
    <div class="row"><button class="primary" id="save">Save result</button><button class="ghost" id="discard">Discard</button></div>`;

  el.querySelectorAll('input[data-q]').forEach(cb => cb.addEventListener('change', () => {
    const id = cb.dataset.q, j = Number(cb.dataset.j);
    const arr = checked[id] || (checked[id] = []);
    if (cb.checked) { if (!arr.includes(j)) arr.push(j); } else checked[id] = arr.filter(x => x !== j);
  }));
  el.querySelector('#save').onclick = () => {
    const scores = Object.fromEntries(session.ids.map(id => [id, { hit: checked[id] || [], total: questionById[id].rubric.length }]));
    const tot = Object.values(scores).reduce((a, x) => a + x.total, 0), hit = Object.values(scores).reduce((a, x) => a + x.hit.length, 0);
    store.update(st => st.mocks.push({ id: store.uid(), roundId: session.roundId, date: store.today(), ai: session.ai, scores, notes: session.notes, durationSec: dur }));
    store.logActivity(5);
    Object.values(session.audio).forEach(u => URL.revokeObjectURL(u));
    session = null;
    toast(`Saved: ${tot ? Math.round(100 * hit / tot) : 0}% of rubric points`);
    list(el);
  };
  el.querySelector('#discard').onclick = () => { if (confirm('Discard this round?')) { session = null; list(el); } };
}


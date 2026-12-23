import * as store from '../store.js';
import { QUESTIONS } from '../../data/questions/index.js';
import { TRACKS, ROLES } from '../../data/tracks.js';
import { SQL_TASKS } from '../../data/sql-tasks.js';
import { PY_TASKS } from '../../data/py-tasks.js';
import { dueQueue } from '../srs.js';
import { trackReadiness, overallReadiness } from '../readiness.js';
import { esc, bar } from '../ui.js';
import { daysBetween } from '../planner.js';

export const LAB_TASKS = { sql: SQL_TASKS, python: PY_TASKS };

function heatmap(activity) {
  const cells = [];
  const d = new Date();
  d.setDate(d.getDate() - 55);
  for (let i = 0; i < 56; i++) {
    const k = store.today(d);
    const n = activity[k] || 0;
    const l = n === 0 ? '' : n < 5 ? 'l1' : n < 15 ? 'l2' : 'l3';
    cells.push(`<i class="${l}" title="${k}: ${n} activities"></i>`);
    d.setDate(d.getDate() + 1);
  }
  return `<div class="heat" aria-label="Activity in the last 8 weeks">${cells.join('')}</div>`;
}

export function render(el) {
  const s = store.get();
  const role = s.profile.role;
  const now = Date.now();
  const due = dueQueue(QUESTIONS.map(q => q.id), s.cards, now, { newLimit: 0 }).length;
  const newCount = QUESTIONS.filter(q => !s.cards[q.id]).length;
  const overall = overallReadiness(TRACKS, QUESTIONS, s, role, LAB_TASKS);
  const t = store.today();
  const daysLeft = s.profile.interviewDate ? daysBetween(t, s.profile.interviewDate) : null;
  const planDay = s.plan?.days.find(d => d.date === t);
  const streak = store.streak(s.activity);

  const relevant = TRACKS.filter(tr => (tr.weight[role] ?? 1) > 0)
    .map(tr => ({ tr, r: trackReadiness(tr.id, QUESTIONS, s, LAB_TASKS) }))
    .sort((a, b) => (b.tr.weight[role] - a.tr.weight[role]) || (a.r.score - b.r.score));
  const weakest = [...relevant].filter(x => x.tr.weight[role] >= 2).sort((a, b) => a.r.score - b.r.score).slice(0, 3);

  el.innerHTML = `
    <h1>Today</h1>
    <p class="sub">Preparing for: <strong>${esc(ROLES[role])}</strong> · <a href="#/settings">change</a></p>

    <div class="grid stats">
      <div class="card">
        <div class="muted">Interview</div>
        ${daysLeft === null ? `<div class="stat">—</div><a href="#/settings">Set your interview date</a>`
          : daysLeft < 0 ? `<div class="stat">Done</div><span class="muted">${esc(s.profile.interviewDate)}</span>`
          : `<div class="stat">${daysLeft} <small>day${daysLeft === 1 ? '' : 's'} left</small></div><span class="muted">${esc(s.profile.interviewDate)}</span>`}
      </div>
      <a class="card link" href="#/cards">
        <div class="muted">Flashcards due</div>
        <div class="stat">${due} <small>+ ${newCount} new</small></div>
        <span>${due ? 'Review now →' : 'Start new cards →'}</span>
      </a>
      <div class="card">
        <div class="muted">Readiness for your role</div>
        <div class="stat">${overall}<small>/100</small></div>
        ${bar(overall, overall >= 70 ? 'good' : '', 'Overall readiness')}
      </div>
      <div class="card">
        <div class="muted">Streak</div>
        <div class="stat">${streak} <small>day${streak === 1 ? '' : 's'}</small></div>
        ${heatmap(s.activity)}
      </div>
    </div>

    <h2>Today's plan</h2>
    ${planDay ? `<div class="card" id="todayplan">${planDay.tasks.map(tk => `
        <label class="task ${tk.done ? 'done' : ''}"><input type="checkbox" data-task data-id="${esc(tk.id)}" ${tk.done ? 'checked' : ''}><span>${esc(tk.label)}</span></label>`).join('')}
        <p class="muted" style="margin-bottom:0"><a href="#/plan">Full plan →</a></p></div>`
      : `<div class="card empty">No plan for today yet. <a href="#/plan">Make a study plan</a> from your interview date and weak spots.</div>`}

    ${weakest.length ? `<h2>Focus next</h2>
    <div class="grid">${weakest.map(({ tr, r }) => `
      <a class="card link" href="#/cards/${tr.id}">
        <div class="row between nowrap"><strong>${tr.icon} ${esc(tr.name)}</strong><span class="muted">${r.score}</span></div>
        ${bar(r.score, '', `${esc(tr.name)} readiness`)}
        <p class="muted" style="margin:.4rem 0 0">${r.seen}/${r.total} cards started · high value for your role</p>
      </a>`).join('')}</div>` : ''}

    <h2>Readiness by track</h2>
    <div class="card">
      <table>
        <thead><tr><th>Track</th><th>Weight for role</th><th style="width:38%">Readiness</th><th><span class="sr-only">Actions</span></th></tr></thead>
        <tbody>${relevant.map(({ tr, r }) => `
          <tr><td>${tr.icon} ${esc(tr.name)}</td><td>${'★'.repeat(tr.weight[role])}${'☆'.repeat(3 - tr.weight[role])}</td>
          <td>${bar(r.score, r.score >= 70 ? 'good' : '', `${esc(tr.name)} readiness`)}<small class="muted">${r.score} · recall ${Math.round(r.recall * 100)}%${r.mock !== null ? ` · mocks ${Math.round(r.mock * 100)}%` : ''}${r.lab !== null ? ` · lab ${Math.round(r.lab * 100)}%` : ''}</small></td>
          <td><a href="#/bank/${tr.id}">Open</a></td></tr>`).join('')}</tbody>
      </table>
      <p class="muted" style="margin-bottom:0">Readiness = 60% flashcard mastery + 25% recent mock-round rubric scores + 15% lab tasks solved (only parts you have started count).</p>
    </div>
  `;

  el.querySelectorAll('input[data-task]').forEach(cb => cb.addEventListener('change', () => {
    store.update(st => {
      const day = st.plan?.days.find(d => d.date === t);
      const tk = day?.tasks.find(x => x.id === cb.dataset.id);
      if (tk) tk.done = cb.checked;
    });
    if (cb.checked) store.logActivity(1);
    cb.closest('.task').classList.toggle('done', cb.checked);
  }));
}

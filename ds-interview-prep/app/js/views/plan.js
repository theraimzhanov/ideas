import * as store from '../store.js';
import { TRACKS, ROLES, trackById } from '../../data/tracks.js';
import { makePlan, daysBetween } from '../planner.js';
import { esc, toast } from '../ui.js';

const LINK = { cards: t => t ? `#/cards/${t}` : '#/cards', read: t => `#/bank/${t}`, 'lab-sql': () => '#/sql', 'lab-py': () => '#/python', stories: () => '#/stories', drill: () => '#/bank/aicollab', mock: () => '#/mock' };

export function render(el) {
  const s = store.get();
  const p = s.profile;
  const t = store.today();
  el.innerHTML = `
    <h1>Study plan</h1>
    <p class="sub">Tell it your interview date, role and how you rate yourself. It spreads half-hour blocks over the days left, giving more time to tracks that matter for your role and that you're weak in. A mock round every week and before the interview.</p>
    <div class="card">
      <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">
        <div><label for="p-date">Interview date</label><input type="date" id="p-date" value="${esc(p.interviewDate)}" min="${t}"></div>
        <div><label for="p-role">Role</label><select id="p-role">${Object.entries(ROLES).map(([k, v]) => `<option value="${k}"${k === p.role ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></div>
        <div><label for="p-hours">Hours per day</label><input type="number" id="p-hours" min="0.5" max="10" step="0.5" value="${p.hoursPerDay}"></div>
      </div>
      <h2 class="h3">How strong are you now? <span class="muted">(1 = new to it, 5 = interview-ready)</span></h2>
      <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:.4rem 1rem">
        ${TRACKS.map(tr => `<label class="row between" style="color:var(--ink);margin:0">${tr.icon} ${esc(tr.name)}
          <select data-lvl="${tr.id}" aria-label="Level for ${esc(tr.name)}">${[1, 2, 3, 4, 5].map(n => `<option${(p.levels[tr.id] ?? 2) === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`).join('')}
      </div>
      <div class="row" style="margin-top:1rem"><button class="primary" id="make">${s.plan ? 'Rebuild plan' : 'Make my plan'}</button>
      ${s.plan ? '<span class="muted">Rebuilding keeps nothing from the old plan\'s ticks.</span>' : ''}</div>
    </div>
    <div id="plan"></div>`;

  el.querySelector('#make').onclick = () => {
    const date = el.querySelector('#p-date').value;
    if (date && daysBetween(t, date) < 1) { toast('Pick a date after today'); return; }
    const levels = {};
    el.querySelectorAll('[data-lvl]').forEach(sel => { levels[sel.dataset.lvl] = Number(sel.value); });
    const profile = { ...p, interviewDate: date, role: el.querySelector('#p-role').value, hoursPerDay: Number(el.querySelector('#p-hours').value) || 2, levels };
    const plan = makePlan({ start: t, interviewDate: date, hoursPerDay: profile.hoursPerDay, role: profile.role, levels, tracks: TRACKS });
    store.update(st => { st.profile = profile; st.plan = plan; });
    toast(`Plan made: ${plan.days.length} days`);
    render(el);
  };
  drawPlan(el.querySelector('#plan'));
}

function drawPlan(box) {
  const s = store.get();
  if (!s.plan) { box.innerHTML = '<div class="card empty" style="margin-top:1rem">No plan yet. Fill in the form and press "Make my plan".</div>'; return; }
  const t = store.today();
  const all = s.plan.days.flatMap(d => d.tasks), done = all.filter(x => x.done).length;
  const share = Object.entries(s.plan.share || {}).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
  box.innerHTML = `
    <h2>Your plan <span class="muted" style="font-weight:400">${done}/${all.length} tasks done</span></h2>
    <p class="muted">Time per track: ${share.map(([id, n]) => `${trackById[id].icon} ${n * 0.5}h`).join(' · ')}</p>
    <div class="cal">${s.plan.days.map(d => `
      <div class="card" ${d.date === t ? 'style="border-color:var(--accent);border-width:2px"' : ''} id="d-${d.date}">
        <div class="row between"><strong>${new Date(d.date + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</strong>
        ${d.date === t ? '<span class="chip fmt">Today</span>' : d.date < t ? '<span class="muted">past</span>' : ''}</div>
        ${d.tasks.map(tk => `<label class="task ${tk.done ? 'done' : ''}"><input type="checkbox" data-day="${d.date}" data-id="${esc(tk.id)}" ${tk.done ? 'checked' : ''}>
          <span><a href="${LINK[tk.kind](tk.track)}">${esc(tk.label)}</a></span></label>`).join('')}
      </div>`).join('')}</div>`;
  box.querySelectorAll('input[data-day]').forEach(cb => cb.addEventListener('change', () => {
    store.update(st => { const tk = st.plan.days.find(d => d.date === cb.dataset.day)?.tasks.find(x => x.id === cb.dataset.id); if (tk) tk.done = cb.checked; });
    if (cb.checked) store.logActivity(1);
    cb.closest('.task').classList.toggle('done', cb.checked);
  }));
  document.getElementById(`d-${t}`)?.scrollIntoView({ block: 'nearest' });
}

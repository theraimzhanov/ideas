import * as store from '../store.js';
import { esc, toast } from '../ui.js';

// Competencies DS behavioural rounds probe most.
export const COMPETENCIES = [
  ['impact', 'Drove a decision with data'],
  ['influence', 'Influenced without authority'],
  ['conflict', 'Disagreement / pushback'],
  ['failure', 'Mistake or failure'],
  ['ambiguity', 'Ambiguous problem'],
  ['tradeoff', 'Speed vs rigour trade-off'],
  ['communication', 'Explained to non-technical people'],
  ['ownership', 'Ownership beyond your role'],
  ['ai', 'Used AI tools responsibly'],
  ['learning', 'Learned something fast'],
];

let editing = null; // story id or 'new'

export function render(el) {
  const s = store.get();
  const cover = Object.fromEntries(COMPETENCIES.map(([k]) => [k, s.stories.filter(st => st.tags.includes(k)).length]));
  const gaps = COMPETENCIES.filter(([k]) => !cover[k]);
  el.innerHTML = `
    <h1>Story bank</h1>
    <p class="sub">Behavioural rounds reuse the same 6–8 stories. Write each one in STAR form once, tag what it shows, and practise saying it in 2 minutes.</p>
    <div class="card">
      <h2 class="h3" style="margin-top:0">Coverage</h2>
      <table class="cover"><tbody>${COMPETENCIES.map(([k, label]) => `<tr><td>${esc(label)}</td><td class="${cover[k] ? 'yes' : 'no'}">${cover[k] ? `✓ ${cover[k]}` : 'gap'}</td></tr>`).join('')}</tbody></table>
      ${gaps.length ? `<p class="muted">Gaps: ${gaps.map(([, l]) => esc(l)).join(', ')}. A good story usually covers 2–3 of these.</p>` : '<p class="ok">Every competency has at least one story. 🎉</p>'}
    </div>
    <div class="row between"><h2>Your stories (${s.stories.length})</h2><button class="primary" id="add">+ New story</button></div>
    <div id="form"></div>
    <div class="grid two">${s.stories.map(st => `
      <div class="card">
        <div class="row between"><strong>${esc(st.title)}</strong><span class="row"><button class="small" data-edit="${st.id}">Edit</button><button class="small ghost" data-del="${st.id}" aria-label="Delete">🗑</button></span></div>
        <div class="row" style="margin:.3rem 0">${st.tags.map(t => `<span class="chip fmt">${esc(COMPETENCIES.find(c => c[0] === t)?.[1] || t)}</span>`).join('')}</div>
        <p><strong>S:</strong> ${esc(st.s)}</p><p><strong>T:</strong> ${esc(st.t)}</p><p><strong>A:</strong> ${esc(st.a)}</p><p><strong>R:</strong> ${esc(st.r)}</p>
        <p class="muted" style="margin:0">~${Math.max(1, Math.round((st.s + st.t + st.a + st.r).split(/\s+/).length / 140))} min to say</p>
      </div>`).join('') || '<div class="card empty">No stories yet. Start with the project you are proudest of.</div>'}</div>`;

  const form = el.querySelector('#form');
  const showForm = st => {
    editing = st?.id || 'new';
    const v = st || { title: '', s: '', t: '', a: '', r: '', tags: [] };
    form.innerHTML = `<div class="card stack" style="margin-bottom:1rem">
      <div><label for="st-title">Title</label><input id="st-title" style="width:100%" value="${esc(v.title)}" placeholder="e.g. Pricing test that saved the referral budget"></div>
      <div><label for="st-s">Situation: context and stakes (1–2 sentences)</label><textarea id="st-s">${esc(v.s)}</textarea></div>
      <div><label for="st-t">Task: your responsibility</label><textarea id="st-t">${esc(v.t)}</textarea></div>
      <div><label for="st-a">Action: what YOU did (most of the story)</label><textarea id="st-a" style="min-height:130px">${esc(v.a)}</textarea></div>
      <div><label for="st-r">Result: numbers, the decision, what you learned</label><textarea id="st-r">${esc(v.r)}</textarea></div>
      <fieldset style="border:0;padding:0"><legend class="muted">What does it show?</legend><div class="row">${COMPETENCIES.map(([k, l]) => `<label class="row" style="color:var(--ink);margin:0"><input type="checkbox" value="${k}" ${v.tags.includes(k) ? 'checked' : ''}> ${esc(l)}</label>`).join('')}</div></fieldset>
      <div class="row"><button class="primary" id="st-save">Save story</button><button class="ghost" id="st-cancel">Cancel</button></div></div>`;
    form.querySelector('#st-title').focus();
    form.querySelector('#st-cancel').onclick = () => { editing = null; form.innerHTML = ''; };
    form.querySelector('#st-save').onclick = () => {
      const g = id => form.querySelector(id).value.trim();
      const data = { title: g('#st-title') || 'Untitled story', s: g('#st-s'), t: g('#st-t'), a: g('#st-a'), r: g('#st-r'),
        tags: [...form.querySelectorAll('fieldset input:checked')].map(x => x.value) };
      store.update(stt => {
        if (editing === 'new') stt.stories.push({ id: store.uid(), ...data });
        else Object.assign(stt.stories.find(x => x.id === editing), data);
      });
      store.logActivity(2);
      editing = null;
      toast('Story saved');
      render(el);
    };
  };
  el.querySelector('#add').onclick = () => showForm(null);
  el.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => showForm(store.get().stories.find(x => x.id === b.dataset.edit)));
  el.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    if (!confirm('Delete this story?')) return;
    store.update(stt => { stt.stories = stt.stories.filter(x => x.id !== b.dataset.del); });
    render(el);
  });
}

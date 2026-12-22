import * as store from '../store.js';
import { ROLES } from '../../data/tracks.js';
import { esc, toast, download } from '../ui.js';

const AI_POLICY = {
  unknown: "Don't know yet (ask the recruiter!)",
  none: 'No AI in any round',
  takehome: 'AI allowed on the take-home only',
  some: 'AI allowed in some live rounds',
};

export function render(el) {
  const s = store.get();
  const p = s.profile;
  el.innerHTML = `
    <h1>Settings</h1>
    <div class="card stack">
      <div><label for="s-role">I'm preparing for</label><select id="s-role">${Object.entries(ROLES).map(([k, v]) => `<option value="${k}"${k === p.role ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></div>
      <div><label for="s-date">Interview date</label><input type="date" id="s-date" value="${esc(p.interviewDate)}"></div>
      <div><label for="s-ai">Company's AI policy</label><select id="s-ai">${Object.entries(AI_POLICY).map(([k, v]) => `<option value="${k}"${k === p.aiPolicy ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select>
        <p class="muted">Ask, for every round: is AI allowed, and which tools? Practise the AI-assisted round if any round allows it.</p></div>
      <div><button class="primary" id="save">Save</button></div>
    </div>
    <h2>Your data</h2>
    <div class="card stack">
      <p>Everything is stored only in this browser (localStorage). No account, no server. Export a backup to move to another device.</p>
      <p class="muted">${Object.keys(s.cards).length} cards reviewed · ${s.mocks.length} mock rounds · ${Object.keys(s.sqlSolved).length + Object.keys(s.pySolved).length} lab tasks solved · ${s.stories.length} stories · ${Object.keys(s.notes).length} notes</p>
      <div class="row">
        <button id="export">⬇ Export backup (JSON)</button>
        <label class="btn" style="margin:0;color:var(--ink)">⬆ Import backup<input type="file" id="import" accept="application/json,.json" hidden></label>
        <button class="ghost" id="reset" style="color:var(--bad)">Reset everything</button>
      </div>
    </div>
    <h2>About</h2>
    <div class="card"><p>DS Interview Workspace: free, open-source practice for data science interviews. Questions, rubrics and research notes live in the <a href="https://github.com/theraimzhanov/ideas/tree/main/ds-interview-prep" target="_blank" rel="noopener">GitHub repo</a>. Python runs with <a href="https://pyodide.org" target="_blank" rel="noopener">Pyodide</a>, SQL with <a href="https://sql.js.org" target="_blank" rel="noopener">sql.js</a>.</p></div>`;

  el.querySelector('#save').onclick = () => {
    store.update(st => {
      st.profile.role = el.querySelector('#s-role').value;
      st.profile.interviewDate = el.querySelector('#s-date').value;
      st.profile.aiPolicy = el.querySelector('#s-ai').value;
    });
    toast('Saved');
  };
  el.querySelector('#export').onclick = () => download(`ds-interview-backup-${store.today()}.json`, store.exportJSON());
  el.querySelector('#import').onchange = async e => {
    const f = e.target.files[0];
    if (!f) return;
    try { store.importJSON(await f.text()); toast('Backup imported'); render(el); }
    catch (err) { toast('Import failed: ' + err.message); }
  };
  el.querySelector('#reset').onclick = () => {
    if (confirm('Delete all progress, notes, stories and plans on this device? This cannot be undone. Export a backup first if unsure.')) { store.reset(); toast('Reset done'); render(el); }
  };
}

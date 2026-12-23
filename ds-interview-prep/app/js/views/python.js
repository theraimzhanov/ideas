import * as store from '../store.js';
import { PY_TASKS } from '../../data/py-tasks.js';
import { md } from '../md.js';
import { esc, diffDots, codeEditor, toast } from '../ui.js';

// Pyodide comes from its official CDN. Override with localStorage 'dsiw.pyodide' (e.g. a self-hosted copy).
const DEFAULT_PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';
const pyBase = () => { try { return localStorage.getItem('dsiw.pyodide') || DEFAULT_PYODIDE; } catch { return DEFAULT_PYODIDE; } };

let worker = null, seq = 0;
const pending = new Map();
function getWorker() {
  if (!worker) {
    worker = new Worker('js/py-worker.js');
    worker.onmessage = e => { const p = pending.get(e.data.id); if (p) p(e.data); };
  }
  return worker;
}
function runPy(msg, onStatus, timeoutMs = 60000) {
  return new Promise(resolve => {
    const id = ++seq;
    const timer = setTimeout(() => {
      pending.delete(id); worker?.terminate(); worker = null;
      resolve({ ok: false, out: '', error: `Stopped after ${timeoutMs / 1000} s (endless loop?). Python restarted.` });
    }, timeoutMs);
    pending.set(id, d => {
      if (d.type === 'status') { onStatus?.(d.text); return; }
      clearTimeout(timer); pending.delete(id); resolve(d);
    });
    getWorker().postMessage({ ...msg, id, indexURL: pyBase() });
  });
}

const drafts = {};

export function render(el, params) {
  const task = PY_TASKS.find(t => t.id === params[0]) || PY_TASKS[0];
  const s = store.get();
  const solved = PY_TASKS.filter(t => s.pySolved[t.id]).length;
  el.innerHTML = `
    <h1>Python lab</h1>
    <p class="sub">Real Python (Pyodide) running in your browser. Write the function, run it, then check against hidden tests. Solved: <strong>${solved}/${PY_TASKS.length}</strong></p>
    <div class="grid two" style="grid-template-columns: minmax(220px, 280px) minmax(0, 1fr); align-items:start">
      <div class="card tasklist" style="padding:.6rem" tabindex="0" role="region" aria-label="Tasks"><ul class="qlist">${PY_TASKS.map(t => `<li><a href="#/python/${t.id}" ${t.id === task.id ? 'aria-current="true" style="color:var(--accent)"' : ''}>
        <div class="row between"><span class="qt" style="font-size:.9rem">${s.pySolved[t.id] ? '✅' : '⬜'} ${esc(t.title)}</span>${diffDots(t.diff)}</div>
        ${t.packages.length ? `<span class="chip fmt">${t.packages.join(', ')}</span>` : ''} ${t.ai ? '<span class="chip new">AI-review</span>' : ''}</a></li>`).join('')}</ul></div>
      <div class="stack">
        <div class="card">
          <div class="row between"><h2 style="margin:0">${esc(task.title)}</h2>${diffDots(task.diff)}</div>
          ${md(task.prompt)}
          <label for="pyin">Your code <span class="muted">(Ctrl/⌘ + Enter to run)</span></label>
          <textarea id="pyin" class="editor" spellcheck="false" style="min-height:240px">${esc(drafts[task.id] ?? task.starter)}</textarea>
          <div class="row" style="margin-top:.6rem">
            <button class="primary" id="run">▶ Run</button>
            <button id="check">✔ Check with tests</button>
            <button class="ghost" id="hint">💡 Hint</button>
            <button class="ghost" id="show">Show solution</button>
            <button class="ghost" id="reset">Reset code</button>
          </div>
          <div id="msg" style="margin-top:.6rem"></div>
        </div>
        <div class="card"><h3 style="margin-top:0">Output</h3><pre class="code" id="out" tabindex="0" aria-live="polite" aria-label="Python output" style="min-height:3rem"><code>Python starts the first time you press Run (about 5–10 s to download).</code></pre></div>
      </div>
    </div>`;

  const ta = el.querySelector('#pyin'), out = el.querySelector('#out code'), msg = el.querySelector('#msg');
  codeEditor(ta);
  ta.addEventListener('input', () => { drafts[task.id] = ta.value; });
  const btns = () => el.querySelectorAll('#run, #check');
  async function go(type) {
    btns().forEach(b => b.disabled = true);
    out.textContent = 'Running…';
    msg.innerHTML = '';
    const r = await runPy({ type, code: ta.value, tests: task.tests, packages: task.packages }, t => { out.textContent = t; });
    btns().forEach(b => b.disabled = false);
    out.textContent = (r.out || '') + (r.error ? (r.out ? '\n' : '') + r.error : '') || (r.ok ? '(no output)' : '');
    if (type === 'check') {
      if (r.ok) {
        msg.innerHTML = '<div class="callout good">✅ All tests pass!</div>';
        if (!store.get().pySolved[task.id]) { store.update(st => { st.pySolved[task.id] = store.today(); }); store.logActivity(2); toast('Solved!'); }
      } else msg.innerHTML = `<div class="callout bad">❌ ${r.fatal ? 'Python could not start. Check your internet connection (Pyodide loads from a CDN).' : 'A test failed. See the output below.'}</div>`;
    }
  }
  el.querySelector('#run').onclick = () => go('run');
  el.querySelector('#check').onclick = () => go('check');
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go('run'); } });
  el.querySelector('#hint').onclick = () => { msg.innerHTML = `<div class="callout">💡 ${esc(task.hint)}</div>`; };
  el.querySelector('#show').onclick = () => { msg.innerHTML = `<details open><summary>One correct solution</summary>${md('```python\n' + task.solution + '\n```')}</details>`; };
  el.querySelector('#reset').onclick = () => { delete drafts[task.id]; ta.value = task.starter; };
}

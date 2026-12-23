import * as store from '../store.js';
import { SQL_TASKS } from '../../data/sql-tasks.js';
import { seedSQL, TABLE_DOCS } from '../../data/sql-seed.js';
import { compareResults } from '../sqlcheck.js';
import { md } from '../md.js';
import { esc, diffDots, codeEditor, toast } from '../ui.js';

let dbPromise = null;

function loadScript(src) {
  return new Promise((res, rej) => {
    if (window.initSqlJs) return res();
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
}

export function getDB() {
  if (!dbPromise) dbPromise = (async () => {
    await loadScript('vendor/sql-wasm.js');
    const SQL = await window.initSqlJs({ locateFile: f => `vendor/${f}` });
    const db = new SQL.Database();
    db.run(seedSQL());
    return db;
  })();
  return dbPromise;
}

function tableHTML(res, limit = 200) {
  if (!res) return '<p class="muted">Query ran. No rows returned.</p>';
  const rows = res.values.slice(0, limit);
  return `<div class="result"><table><thead><tr>${res.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(v => `<td>${v === null ? '<span class="muted">NULL</span>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="muted">${res.values.length} row${res.values.length === 1 ? '' : 's'}${res.values.length > limit ? ` (showing ${limit})` : ''}</p>`;
}

const drafts = {};

export function render(el, params) {
  let task = SQL_TASKS.find(t => t.id === params[0]) || SQL_TASKS[0];

  function draw() {
    const s = store.get();
    const solved = SQL_TASKS.filter(t => s.sqlSolved[t.id]).length;
    el.innerHTML = `
      <h1>SQL lab</h1>
      <p class="sub">Real SQLite running in your browser, on a sample product database. Write the query, run it, then check. Solved: <strong>${solved}/${SQL_TASKS.length}</strong></p>
      <div class="grid two" style="grid-template-columns: minmax(220px, 280px) minmax(0, 1fr); align-items:start">
        <div class="card tasklist" style="padding:.6rem" tabindex="0" role="region" aria-label="Tasks">
          <ul class="qlist">${SQL_TASKS.map(t => `<li><a href="#/sql/${t.id}" ${t.id === task.id ? 'aria-current="true" style="color:var(--accent)"' : ''}>
            <div class="row between"><span class="qt" style="font-size:.9rem">${s.sqlSolved[t.id] ? '✅' : '⬜'} ${esc(t.title)}</span>${diffDots(t.diff)}</div>
            ${t.ai ? '<span class="chip new">AI-review</span>' : ''}</a></li>`).join('')}</ul>
        </div>
        <div class="stack">
          <div class="card">
            <div class="row between"><h2 style="margin:0">${esc(task.title)}</h2>${diffDots(task.diff)}</div>
            ${md(task.prompt)}
            <details><summary>📋 Tables</summary><table>${Object.entries(TABLE_DOCS).map(([k, v]) => `<tr><td><code>${k}</code></td><td>${esc(v)}</td></tr>`).join('')}</table>
              <p class="muted">Tip: <code>SELECT * FROM orders LIMIT 5;</code> to look around. SQLite dates are text: use <code>DATE(d, '+7 days')</code>, <code>substr(d,1,7)</code> for month.</p></details>
            <label for="sqlin" style="margin-top:.6rem">Your query <span class="muted">(Ctrl/⌘ + Enter to run)</span></label>
            <textarea id="sqlin" class="editor" spellcheck="false">${esc(drafts[task.id] ?? task.starter ?? '-- write your query here\nSELECT ')}</textarea>
            <div class="row" style="margin-top:.6rem">
              <button class="primary" id="run">▶ Run</button>
              <button id="check">✔ Check answer</button>
              <button class="ghost" id="hint">💡 Hint</button>
              <button class="ghost" id="show">Show solution</button>
            </div>
            <div id="msg" style="margin-top:.6rem"></div>
          </div>
          <div class="card"><h3 style="margin-top:0">Result</h3><div id="out"><p class="muted">Run a query to see rows here.</p></div></div>
        </div>
      </div>`;

    const ta = el.querySelector('#sqlin'), out = el.querySelector('#out'), msg = el.querySelector('#msg');
    codeEditor(ta);
    ta.addEventListener('input', () => { drafts[task.id] = ta.value; });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } });

    async function exec(sql) {
      const db = await getDB();
      const res = db.exec(sql);
      return res[res.length - 1] || null;
    }
    async function run() {
      out.innerHTML = '<p class="muted">Running…</p>';
      try { out.innerHTML = tableHTML(await exec(ta.value)); }
      catch (e) { out.innerHTML = `<div class="callout bad"><strong>Error:</strong> ${esc(e.message)}</div>`; }
    }
    el.querySelector('#run').onclick = run;
    el.querySelector('#check').onclick = async () => {
      try {
        const got = await exec(ta.value);
        const want = await exec(task.solution);
        out.innerHTML = tableHTML(got);
        const r = compareResults(got, want, { orderMatters: task.orderMatters });
        if (r.ok) {
          msg.innerHTML = '<div class="callout good">✅ Correct! Matches the expected result.</div>';
          if (!s.sqlSolved[task.id]) { store.update(st => { st.sqlSolved[task.id] = store.today(); }); store.logActivity(2); toast('Solved!'); }
        } else {
          msg.innerHTML = `<div class="callout bad">❌ Not yet. ${esc(r.reason)}</div>`;
        }
      } catch (e) { msg.innerHTML = `<div class="callout bad"><strong>Error:</strong> ${esc(e.message)}</div>`; }
    };
    el.querySelector('#hint').onclick = () => { msg.innerHTML = `<div class="callout">💡 ${esc(task.hint)}</div>`; };
    el.querySelector('#show').onclick = () => {
      msg.innerHTML = `<details open><summary>One correct solution</summary>${md('```sql\n' + task.solution + '\n```')}</details>`;
    };
  }
  draw();
  getDB().catch(e => { el.querySelector('#out').innerHTML = `<div class="callout bad">Could not start SQLite: ${esc(e.message)}</div>`; });
}

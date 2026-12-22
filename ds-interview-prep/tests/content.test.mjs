import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../app/data/questions/index.js';
import { TRACKS, FORMATS, ROLES, TRENDS } from '../app/data/tracks.js';
import { ROUNDS } from '../app/data/rounds.js';
import { SQL_TASKS } from '../app/data/sql-tasks.js';
import { PY_TASKS } from '../app/data/py-tasks.js';
import { TREND_ITEMS } from '../app/data/trends.js';
import { seedSQL } from '../app/data/sql-seed.js';
import { compareResults } from '../app/js/sqlcheck.js';
import { createRequire } from 'node:module';

const tracks = new Set(TRACKS.map(t => t.id));

test('every question is complete and valid', () => {
  const ids = new Set();
  for (const q of QUESTIONS) {
    assert.ok(!ids.has(q.id), `duplicate id ${q.id}`); ids.add(q.id);
    assert.ok(tracks.has(q.track), `${q.id}: bad track`);
    for (const k of ['title', 'prompt', 'answer']) assert.ok(q[k]?.length > 10, `${q.id}: ${k} too short`);
    assert.ok([1, 2, 3].includes(q.diff), `${q.id}: diff`);
    assert.ok(TRENDS[q.trend], `${q.id}: trend`);
    assert.ok(q.formats.length && q.formats.every(f => FORMATS[f]), `${q.id}: formats`);
    assert.ok(q.roles.length && q.roles.every(r => ROLES[r]), `${q.id}: roles`);
    assert.ok(q.rubric.length >= 3, `${q.id}: rubric needs 3+ points`);
    assert.ok(q.hints?.length >= 1, `${q.id}: hints`);
    assert.ok(q.time > 0, `${q.id}: time`);
    assert.equal((q.answer.match(/```/g) || []).length % 2, 0, `${q.id}: unbalanced code fence`);
  }
});

test('every track has questions; every round can be filled', () => {
  for (const t of TRACKS) assert.ok(QUESTIONS.some(q => q.track === t.id), `no questions for ${t.id}`);
  for (const r of ROUNDS) for (const [t, n] of Object.entries(r.pick)) {
    assert.ok(tracks.has(t), `${r.id}: bad track ${t}`);
    assert.ok(QUESTIONS.filter(q => q.track === t).length >= n, `${r.id}: not enough ${t} questions`);
  }
});

test('trend links point at real routes', () => {
  const qids = new Set(QUESTIONS.map(q => q.id)), rids = new Set(ROUNDS.map(r => r.id));
  const sids = new Set(SQL_TASKS.map(t => t.id)), pids = new Set(PY_TASKS.map(t => t.id));
  for (const it of TREND_ITEMS) for (const [, h] of it.train) {
    const [, page, id] = h.split('/');
    if (page === 'q') assert.ok(qids.has(id), h);
    if (page === 'mock' && id) assert.ok(rids.has(id), h);
    if (page === 'bank' && id) assert.ok(tracks.has(id), h);
    if (page === 'sql' && id) assert.ok(sids.has(id), h);
    if (page === 'python' && id) assert.ok(pids.has(id), h);
  }
});

test('every SQL task solution runs and a starter (if any) does not pass', async () => {
  const require = createRequire(import.meta.url);
  let initSqlJs;
  try { initSqlJs = require('sql.js'); } catch { initSqlJs = (await import('../app/vendor/sql-wasm.js')).default; }
  const SQL = await initSqlJs({ locateFile: f => new URL(`../app/vendor/${f}`, import.meta.url).pathname });
  const db = new SQL.Database();
  db.run(seedSQL());
  const ids = new Set();
  for (const t of SQL_TASKS) {
    assert.ok(!ids.has(t.id)); ids.add(t.id);
    const res = db.exec(t.solution);
    assert.ok(res.length && res.at(-1).values.length > 0, `${t.id}: solution returns no rows`);
    if (t.starter) {
      const s = db.exec(t.starter).at(-1);
      assert.ok(!compareResults(s, res.at(-1), t).ok, `${t.id}: starter already passes`);
    }
  }
});

test('python tasks have starter, tests and solution', () => {
  for (const t of PY_TASKS) for (const k of ['starter', 'tests', 'solution', 'prompt', 'hint']) assert.ok(t[k]?.length, `${t.id}: ${k}`);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { review, dueQueue, mastery, newCard } from '../app/js/srs.js';
import { makePlan, daysBetween, addDays } from '../app/js/planner.js';
import { compareResults } from '../app/js/sqlcheck.js';
import { md, esc } from '../app/js/md.js';
import { trackReadiness, overallReadiness } from '../app/js/readiness.js';
import { streak, migrate, defaultState } from '../app/js/store.js';
import { TRACKS } from '../app/data/tracks.js';
import { QUESTIONS } from '../app/data/questions/index.js';

const DAY = 86400000, T0 = Date.UTC(2026, 11, 22);

test('srs: Again resets and comes back in 10 minutes', () => {
  const c = review(review(newCard(), 2, T0), 0, T0);
  assert.equal(c.reps, 0);
  assert.equal(c.lapses, 1);
  assert.equal(c.due, T0 + 10 * 60000);
});

test('srs: Good grows the interval 1 -> 6 -> ~15 days', () => {
  let c = review(null, 2, T0);
  assert.equal(c.interval, 1);
  c = review(c, 2, T0);
  assert.equal(c.interval, 6);
  c = review(c, 2, T0);
  assert.ok(c.interval >= 14 && c.interval <= 16, `got ${c.interval}`);
  assert.equal(c.ef, 2.5);
});

test('srs: Easy > Good > Hard intervals, ease never below 1.3', () => {
  const g = [1, 2, 3].map(x => review(review(null, 2, T0), x, T0).interval);
  assert.ok(g[0] < g[1] && g[1] < g[2], g.join(','));
  let c = null;
  for (let i = 0; i < 20; i++) c = review(c, 1, T0);
  assert.ok(c.ef >= 1.3);
});

test('srs: dueQueue orders overdue first, then new up to the limit', () => {
  const cards = { a: { due: T0 - 2 * DAY }, b: { due: T0 - 5 * DAY }, c: { due: T0 + DAY } };
  assert.deepEqual(dueQueue(['a', 'b', 'c', 'x', 'y'], cards, T0, { newLimit: 1 }), ['b', 'a', 'x']);
});

test('srs: mastery caps at 1 after 21-day interval', () => {
  assert.equal(mastery(undefined), 0);
  assert.equal(mastery({ reps: 3, interval: 42 }), 1);
});

test('planner: one entry per day, mock on the last day, weak high-weight tracks get most time', () => {
  const start = '2026-12-22', end = '2027-01-05';
  const p = makePlan({ start, interviewDate: end, hoursPerDay: 2, role: 'product', levels: { exp: 1, ml: 5 }, tracks: TRACKS });
  assert.equal(p.days.length, daysBetween(start, end));
  assert.equal(p.days[0].date, start);
  assert.equal(p.days.at(-1).date, addDays(end, -1));
  assert.ok(p.days.at(-1).tasks.some(t => t.kind === 'mock'));
  assert.ok(p.share.exp > p.share.ml, JSON.stringify(p.share));
  assert.equal(p.share.mlsd ?? 0, p.share.mlsd); // defined
  const ids = p.days.flatMap(d => d.tasks.map(t => t.id));
  assert.equal(new Set(ids).size, ids.length, 'task ids unique');
});

test('planner: no date -> 14-day plan; zero-weight tracks never scheduled', () => {
  const p = makePlan({ start: '2026-12-22', interviewDate: '', role: 'analytics', tracks: TRACKS });
  assert.equal(p.days.length, 14);
  assert.equal(p.share.mlsd, 0);
});

test('sqlcheck: ignores row order and column names, numeric tolerance', () => {
  const want = { columns: ['a', 'b'], values: [[1, 0.5], [2, 0.25]] };
  assert.ok(compareResults({ columns: ['x', 'y'], values: [[2, 0.25], [1, 0.50000001]] }, want).ok);
  assert.ok(!compareResults({ columns: ['x', 'y'], values: [[2, 0.25], [1, 0.5]] }, want, { orderMatters: true }).ok);
  assert.match(compareResults({ columns: ['x'], values: [[1]] }, want).reason, /2 row/);
  assert.ok(!compareResults({ columns: ['a', 'b'], values: [[1, 0.5], [1, 0.5]] }, want).ok, 'duplicates matter');
  assert.ok(compareResults({ columns: ['a'], values: [['3']] }, { columns: ['a'], values: [[3]] }).ok, '"3" == 3');
});

test('md: escapes HTML and renders the supported subset', () => {
  assert.equal(esc('<b>&'), '&lt;b&gt;&amp;');
  const h = md('Hi **bold** and `x<y`\n\n- one\n- two\n\n```sql\nSELECT 1 < 2;\n```\n\n| a | b |\n|---|---|\n| 1 | 2 |');
  assert.ok(h.includes('<strong>bold</strong>'));
  assert.ok(h.includes('<code>x&lt;y</code>'));
  assert.ok(h.includes('<ul><li>one</li><li>two</li></ul>'));
  assert.ok(h.includes('SELECT 1 &lt; 2;'));
  assert.ok(h.includes('<th>a</th>') && h.includes('<td>2</td>'));
  assert.ok(!md('<script>alert(1)</script>').includes('<script>'));
});

test('readiness: 0 with nothing done, rises with mastered cards, ignores missing parts', () => {
  const s = defaultState();
  assert.equal(trackReadiness('stats', QUESTIONS, s).score, 0);
  for (const q of QUESTIONS.filter(q => q.track === 'stats')) s.cards[q.id] = { reps: 4, interval: 30 };
  assert.equal(trackReadiness('stats', QUESTIONS, s).score, 100);
  assert.ok(overallReadiness(TRACKS, QUESTIONS, s, 'product') > 0);
});

test('store: streak counts consecutive days, today optional', () => {
  const now = new Date(2026, 11, 22, 12);
  assert.equal(streak({ '2026-12-22': 1, '2026-12-21': 2, '2026-12-20': 1, '2026-12-18': 1 }, now), 3);
  assert.equal(streak({ '2026-12-21': 2, '2026-12-20': 1 }, now), 2);
  assert.equal(streak({}, now), 0);
});

test('store: migrate fills missing keys', () => {
  const m = migrate({ cards: { a: 1 }, profile: { role: 'ml' } });
  assert.equal(m.profile.role, 'ml');
  assert.equal(m.profile.hoursPerDay, 2);
  assert.deepEqual(m.stories, []);
});

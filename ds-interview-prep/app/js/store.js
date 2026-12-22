// State kept in localStorage. One JSON object, versioned.
const KEY = 'dsiw.v1';

export const defaultState = () => ({
  version: 1,
  profile: { role: 'product', interviewDate: '', hoursPerDay: 2, aiPolicy: 'unknown', levels: {} },
  cards: {},        // questionId -> { ef, interval, reps, due, lapses, last }
  starred: {},      // questionId -> true
  notes: {},        // questionId -> string
  mocks: [],        // { id, roundId, date, ai, scores:{qid:{hit:[],total}}, notes, durationSec }
  sqlSolved: {},    // taskId -> iso date
  pySolved: {},     // taskId -> iso date
  plan: null,       // { created, days:[{date, tasks:[{id, track, kind, label, done}]}] }
  stories: [],      // { id, title, s, t, a, r, tags:[] }
  activity: {},     // 'YYYY-MM-DD' -> count
});

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = typeof localStorage !== 'undefined' && localStorage.getItem(KEY);
    if (!raw) return defaultState();
    return migrate(JSON.parse(raw));
  } catch (e) {
    console.warn('state load failed, starting fresh', e);
    return defaultState();
  }
}

export function migrate(s) {
  const base = defaultState();
  const out = { ...base, ...s };
  out.profile = { ...base.profile, ...(s.profile || {}) };
  for (const k of Object.keys(base)) if (out[k] === undefined) out[k] = base[k];
  out.version = 1;
  return out;
}

export function get() { return state; }

export function update(fn) {
  fn(state);
  save();
  listeners.forEach(l => l(state));
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('save failed', e); }
}

export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

export function today(d = new Date()) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}

export function logActivity(n = 1) {
  update(s => { const t = today(); s.activity[t] = (s.activity[t] || 0) + n; });
}

export function streak(activity, now = new Date()) {
  let n = 0;
  const d = new Date(now);
  // today counts if active; if not active today, start from yesterday
  if (!activity[today(d)]) d.setDate(d.getDate() - 1);
  while (activity[today(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function exportJSON() { return JSON.stringify(state, null, 2); }

export function importJSON(text) {
  const parsed = JSON.parse(text);
  if (typeof parsed !== 'object' || parsed === null || !('cards' in parsed)) throw new Error('Not a workspace backup file');
  state = migrate(parsed);
  save();
  listeners.forEach(l => l(state));
}

export function reset() { state = defaultState(); save(); listeners.forEach(l => l(state)); }

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

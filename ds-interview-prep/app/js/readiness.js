// Readiness per track, 0..100. Pure.
// 60% flashcard mastery, 25% mock round scores (last 3 for that track), 15% labs (SQL / Python tracks only).
import { mastery } from './srs.js';

export function trackReadiness(trackId, questions, state, labTasks = {}) {
  const qs = questions.filter(q => q.track === trackId);
  if (!qs.length) return { score: 0, recall: 0, mock: null, lab: null, seen: 0, total: 0 };
  const recall = qs.reduce((a, q) => a + mastery(state.cards[q.id]), 0) / qs.length;
  const seen = qs.filter(q => state.cards[q.id]).length;

  const ids = new Set(qs.map(q => q.id));
  const ratios = [];
  for (const m of [...(state.mocks || [])].reverse()) {
    for (const [qid, s] of Object.entries(m.scores || {})) {
      if (ids.has(qid) && s.total > 0) ratios.push(s.hit.length / s.total);
    }
    if (ratios.length >= 3) break;
  }
  const mock = ratios.length ? ratios.slice(0, 3).reduce((a, b) => a + b, 0) / Math.min(3, ratios.length) : null;

  let lab = null;
  const tasks = labTasks[trackId];
  if (tasks && tasks.length) {
    const solved = trackId === 'sql' ? state.sqlSolved : state.pySolved;
    lab = tasks.filter(t => solved[t.id]).length / tasks.length;
  }

  // Missing parts don't count against you: re-weight over what exists.
  const parts = [[recall, 0.6], [mock, 0.25], [lab, 0.15]].filter(([v]) => v !== null);
  const wsum = parts.reduce((a, [, w]) => a + w, 0);
  const score = Math.round(100 * parts.reduce((a, [v, w]) => a + v * w, 0) / wsum);
  return { score, recall, mock, lab, seen, total: qs.length };
}

export function overallReadiness(tracks, questions, state, role, labTasks) {
  let num = 0, den = 0;
  for (const t of tracks) {
    const w = t.weight[role] ?? 1;
    if (!w) continue;
    num += w * trackReadiness(t.id, questions, state, labTasks).score;
    den += w;
  }
  return den ? Math.round(num / den) : 0;
}

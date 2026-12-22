// Study plan generator. Pure: same inputs -> same plan.
// need(track) = roleWeight * (5 - selfLevel)  (level 1..5, default 2)
// Each day gets  floor(hoursPerDay * 60 / 30)  half-hour blocks, handed out by largest remaining need.
// Last day before the interview = light review + a full mock; the day before that = a mock.

const DAY = 86400000;

export function daysBetween(fromISO, toISO) {
  return Math.round((Date.parse(toISO) - Date.parse(fromISO)) / DAY);
}

export function addDays(iso, n) {
  return new Date(Date.parse(iso) + n * DAY).toISOString().slice(0, 10);
}

const KIND_BY_TRACK = {
  sql: ['lab-sql', 'cards'],
  python: ['lab-py', 'cards'],
  behavioral: ['stories', 'cards'],
  aicollab: ['drill', 'cards'],
};

const LABEL = {
  cards: t => `Flashcards: ${t.name} (30 min)`,
  'lab-sql': () => 'SQL lab: solve 2 tasks (30 min)',
  'lab-py': () => 'Python lab: solve 1–2 tasks (30 min)',
  stories: () => 'Story bank: write or polish 1 STAR story, say it out loud (30 min)',
  drill: () => 'AI-review drill: find the bugs in 2 AI-written snippets (30 min)',
  read: t => `Question bank: read 3 ${t.name} answers + rubrics (30 min)`,
};

export function makePlan({ start, interviewDate, hoursPerDay = 2, role = 'product', levels = {}, tracks, maxDays = 60 }) {
  const total = interviewDate ? Math.min(maxDays, Math.max(1, daysBetween(start, interviewDate))) : 14;
  const blocksPerDay = Math.max(1, Math.floor(hoursPerDay * 60 / 30));
  const need = {};
  for (const t of tracks) {
    const w = t.weight[role] ?? 1;
    const lvl = Math.min(5, Math.max(1, levels[t.id] ?? 2));
    need[t.id] = w * (5 - lvl);
  }
  const used = Object.fromEntries(tracks.map(t => [t.id, 0]));
  const byId = Object.fromEntries(tracks.map(t => [t.id, t]));
  const days = [];

  for (let d = 0; d < total; d++) {
    const date = addDays(start, d);
    const left = total - d;
    const tasks = [];
    let blocks = blocksPerDay;

    if (interviewDate && left === 1) {
      tasks.push({ id: `${date}-mock`, track: null, kind: 'mock', label: 'Full mock round for your role, then rest. No new topics.', done: false });
      tasks.push({ id: `${date}-review`, track: null, kind: 'cards', label: 'Flashcards: only cards that are due (20 min)', done: false });
      days.push({ date, tasks });
      continue;
    }
    if ((interviewDate && left === 3) || (d > 0 && d % 7 === 6)) {
      tasks.push({ id: `${date}-mock`, track: null, kind: 'mock', label: 'Mock interview round (45 min) + review your rubric misses', done: false });
      blocks -= 2;
    }
    tasks.push({ id: `${date}-due`, track: null, kind: 'cards', label: 'Flashcards: everything due today (15 min)', done: false });

    for (let b = 0; b < blocks; b++) {
      // pick track with highest need / (1 + times used), ties -> track order
      let best = null, bestV = -1;
      for (const t of tracks) {
        if (!need[t.id]) continue;
        const v = need[t.id] / (1 + used[t.id]);
        if (v > bestV) { bestV = v; best = t.id; }
      }
      if (!best) break;
      const kinds = KIND_BY_TRACK[best] || ['cards', 'read'];
      const kind = kinds[used[best] % kinds.length];
      used[best]++;
      tasks.push({ id: `${date}-${b}-${best}`, track: best, kind, label: LABEL[kind](byId[best]), done: false });
    }
    days.push({ date, tasks });
  }
  return { created: start, interviewDate, role, hoursPerDay, days, share: used };
}

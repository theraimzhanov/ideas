// Spaced repetition, SM-2 style. Pure functions so they can be unit tested.
// grade: 0 = Again, 1 = Hard, 2 = Good, 3 = Easy

export const GRADES = ['Again', 'Hard', 'Good', 'Easy'];
const DAY = 86400000;

export function newCard() {
  return { ef: 2.5, interval: 0, reps: 0, lapses: 0, due: 0, last: 0 };
}

export function review(card, grade, now = Date.now()) {
  const c = { ...(card || newCard()) };
  if (grade === 0) {
    c.reps = 0;
    c.lapses += 1;
    c.interval = 0;              // relearn: due again in 10 minutes
    c.ef = Math.max(1.3, c.ef - 0.2);
    c.due = now + 10 * 60000;
  } else {
    const q = grade + 2;          // map Hard/Good/Easy to SM-2 q = 3/4/5
    c.ef = Math.max(1.3, c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    if (c.reps === 0) c.interval = grade === 3 ? 3 : grade === 1 ? 0.5 : 1;
    else if (c.reps === 1) c.interval = grade === 1 ? 3 : grade === 3 ? 8 : 6;
    else {
      const mult = grade === 1 ? 1.2 : grade === 3 ? c.ef * 1.3 : c.ef;
      c.interval = Math.max(c.interval + 1, Math.round(c.interval * mult));
    }
    c.reps += 1;
    c.due = now + c.interval * DAY;
  }
  c.last = now;
  return c;
}

export function isDue(card, now = Date.now()) {
  return !card || card.due <= now;
}

// Order: overdue learned cards first (most overdue first), then new cards.
export function dueQueue(questionIds, cards, now = Date.now(), { newLimit = 10 } = {}) {
  const learned = [], fresh = [];
  for (const id of questionIds) {
    const c = cards[id];
    if (!c) fresh.push(id);
    else if (c.due <= now) learned.push([id, c.due]);
  }
  learned.sort((a, b) => a[1] - b[1]);
  return [...learned.map(x => x[0]), ...fresh.slice(0, newLimit)];
}

// Mastery 0..1 of one card: grows with interval, capped at 21 days.
export function mastery(card) {
  if (!card || card.reps === 0) return 0;
  return Math.min(1, card.interval / 21);
}

export function previewIntervals(card, now = Date.now()) {
  return GRADES.map((_, g) => {
    const r = review(card, g, now);
    const mins = Math.round((r.due - now) / 60000);
    return mins < 60 ? `${mins}m` : mins < 1440 ? `${Math.round(mins / 60)}h` : `${Math.round(mins / 1440)}d`;
  });
}

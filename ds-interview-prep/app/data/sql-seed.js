// Builds a small, deterministic product database (same data every time).
// Tables: users, events, orders, assignments, subscriptions, daily_revenue.

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAY = 86400000;
const START = Date.UTC(2026, 0, 1);
const iso = ms => new Date(ms).toISOString().slice(0, 10);
const q = v => (v === null ? 'NULL' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);

export const SCHEMA = `
CREATE TABLE users (user_id INTEGER PRIMARY KEY, signup_date TEXT, country TEXT, platform TEXT, channel TEXT);
CREATE TABLE events (user_id INTEGER, event_date TEXT, event_name TEXT);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, user_id INTEGER, created_at TEXT, amount REAL, status TEXT);
CREATE TABLE assignments (user_id INTEGER, experiment TEXT, variant TEXT, assigned_at TEXT);
CREATE TABLE subscriptions (user_id INTEGER, plan TEXT, started_at TEXT);
CREATE TABLE daily_revenue (day TEXT PRIMARY KEY, revenue REAL);
`;

export const TABLE_DOCS = {
  users: 'user_id, signup_date (YYYY-MM-DD), country (DE/FR/KG/US/IN), platform (ios/android/web), channel (organic/paid/referral)',
  events: 'user_id, event_date, event_name (open / view_item / add_to_cart / purchase). One row per event.',
  orders: 'order_id, user_id, created_at (YYYY-MM-DD), amount, status (completed / cancelled)',
  assignments: 'user_id, experiment (checkout_v2 / reco_v3), variant (control / treatment), assigned_at',
  subscriptions: 'user_id, plan (free / plus / pro), started_at. Many rows per user: a plan change adds a row.',
  daily_revenue: 'day, revenue. Days with no sales are MISSING (no row).',
};

export function seedSQL(seed = 42) {
  const r = rng(seed);
  const pick = arr => arr[Math.floor(r() * arr.length)];
  const out = [];
  const users = [], events = [], orders = [], assigns = [], subs = [];
  const countries = ['DE', 'DE', 'FR', 'KG', 'US', 'US', 'US', 'IN'];
  const platforms = ['ios', 'android', 'android', 'web'];
  const channels = ['organic', 'organic', 'paid', 'referral'];
  let orderId = 1000;
  const N = 240;
  for (let id = 1; id <= N; id++) {
    const signup = START + Math.floor(r() * 75) * DAY;
    const country = pick(countries), platform = pick(platforms), channel = pick(channels);
    users.push([id, iso(signup), country, platform, channel]);
    const engaged = r() < 0.45 + (channel === 'referral' ? 0.15 : 0);
    // experiment: checkout_v2 for users signed up in Feb–Mar
    let variant = null;
    if (signup >= Date.UTC(2026, 1, 1)) {
      variant = r() < 0.5 ? 'control' : 'treatment';
      assigns.push([id, 'checkout_v2', variant, iso(signup)]);
    }
    if (r() < 0.3) assigns.push([id, 'reco_v3', r() < 0.5 ? 'control' : 'treatment', iso(signup + DAY)]);
    // events over 30 days
    for (let d = 0; d < 30; d++) {
      const day = signup + d * DAY;
      if (day > Date.UTC(2026, 2, 31)) break;
      const p = d === 0 ? 1 : engaged ? 0.35 : 0.07;
      if (r() < p) {
        events.push([id, iso(day), 'open']);
        if (r() < 0.7) events.push([id, iso(day), 'view_item']);
        else continue;
        if (r() < 0.45) events.push([id, iso(day), 'add_to_cart']);
        else continue;
        const pBuy = 0.4 + (variant === 'treatment' ? 0.12 : 0);
        if (r() < pBuy) {
          events.push([id, iso(day), 'purchase']);
          const amount = Math.round((12 + r() * 60 + (r() < 0.08 ? 150 : 0)) * 100) / 100;
          orders.push([orderId++, id, iso(day), amount, r() < 0.1 ? 'cancelled' : 'completed']);
        }
      }
    }
    // subscriptions
    subs.push([id, 'free', iso(signup)]);
    if (r() < 0.35) {
      const up = signup + Math.floor(1 + r() * 20) * DAY;
      subs.push([id, r() < 0.7 ? 'plus' : 'pro', iso(up)]);
      if (r() < 0.3) subs.push([id, r() < 0.5 ? 'free' : 'pro', iso(up + Math.floor(1 + r() * 25) * DAY)]);
    }
  }
  // daily revenue from completed orders, with gaps where no sales
  const rev = new Map();
  for (const o of orders) if (o[4] === 'completed') rev.set(o[2], Math.round(((rev.get(o[2]) || 0) + o[3]) * 100) / 100);
  const ins = (table, rows) => {
    for (let i = 0; i < rows.length; i += 200)
      out.push(`INSERT INTO ${table} VALUES ${rows.slice(i, i + 200).map(row => `(${row.map(q).join(',')})`).join(',')};`);
  };
  ins('users', users); ins('events', events); ins('orders', orders);
  ins('assignments', assigns); ins('subscriptions', subs);
  ins('daily_revenue', [...rev.entries()].sort());
  return SCHEMA + out.join('\n');
}

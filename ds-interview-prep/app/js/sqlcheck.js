// Compare two SQL result sets ({columns, values}). Pure.
// Column names are ignored (aliases differ); column count and values matter.
// Numbers are compared with a tolerance; row order matters only if orderMatters.

function norm(v) {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : v.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');
  if (typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v.trim())) return norm(Number(v));
  return String(v);
}

export function compareResults(got, want, { orderMatters = false } = {}) {
  const g = got || { columns: [], values: [] };
  const w = want || { columns: [], values: [] };
  if (g.values.length !== w.values.length)
    return { ok: false, reason: `Expected ${w.values.length} row(s), got ${g.values.length}.` };
  if (w.values.length && g.columns.length !== w.columns.length)
    return { ok: false, reason: `Expected ${w.columns.length} column(s), got ${g.columns.length}.` };
  const key = r => r.map(norm).join('\u0001');
  const gk = g.values.map(key), wk = w.values.map(key);
  if (orderMatters) {
    for (let i = 0; i < wk.length; i++) if (gk[i] !== wk[i])
      return { ok: false, reason: `Row ${i + 1} differs (order matters for this task).` };
    return { ok: true };
  }
  const count = new Map();
  for (const k of wk) count.set(k, (count.get(k) || 0) + 1);
  for (const k of gk) {
    if (!count.get(k)) return { ok: false, reason: 'Some rows have different values.' };
    count.set(k, count.get(k) - 1);
  }
  return { ok: true };
}

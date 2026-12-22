export default [
  {
    id: 'py-groupby-share', track: 'python', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite', 'ai-allowed'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Share of revenue per category within each country',
    prompt: 'DataFrame `df(country, category, revenue)`. Add a column `share` = revenue of the row\'s (country, category) divided by total revenue of that country.',
    hints: ['Aggregate first, then use groupby().transform("sum")'],
    answer: `\`\`\`python
agg = df.groupby(["country", "category"], as_index=False)["revenue"].sum()
agg["share"] = agg["revenue"] / agg.groupby("country")["revenue"].transform("sum")
\`\`\`

- \`transform\` returns a Series aligned to the original rows, so the division lines up row by row.
- If the question means each **original row's** share, skip the first aggregation and use \`df.groupby("country")["revenue"].transform("sum")\` on \`df\`.
- Check: \`agg.groupby("country")["share"].sum()\` should be 1.0 for every country.`,
    rubric: ['Uses transform (or a merge back) to align totals', 'Clarifies row-level vs aggregated share', 'Adds a sanity check that shares sum to 1'],
    followups: ['Top 2 categories per country by share?', 'How would you do the same in SQL?'],
    pitfalls: ['Using .agg and then dividing misaligned Series', 'apply with a Python loop on large data'],
  },
  {
    id: 'py-simulate-birthday', track: 'python', diff: 2, trend: 'core', time: 8,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'ml', 'genai'],
    title: 'Simulate instead of derive',
    prompt: 'Write a quick simulation estimating the probability that, in a group of 23 people, at least two share a birthday. Then say how you know your simulation is right.',
    hints: ['numpy random integers 0..364', 'Compare with the exact formula 1 − ∏(365−k)/365'],
    answer: `\`\`\`python
import numpy as np
rng = np.random.default_rng(0)
trials = 100_000
b = rng.integers(0, 365, size=(trials, 23))
b.sort(axis=1)
has_dup = (np.diff(b, axis=1) == 0).any(axis=1)
print(has_dup.mean())          # ≈ 0.507
\`\`\`

How to check it:
- Exact answer: \`1 - prod((365-k)/365 for k in range(23))\` = **0.5073**.
- Monte Carlo standard error ≈ sqrt(p(1−p)/n) ≈ 0.0016. A result within about ±0.003 is consistent.
- Set a seed so the run is reproducible. Vectorise instead of looping in Python, which is about 100× faster.`,
    rubric: ['Correct vectorised simulation', 'Validates against the exact formula', 'Mentions Monte Carlo standard error', 'Uses a seed'],
    followups: ['How many people for a 90% chance?', 'Simulate the chance that the max of 10 uniform variables is > 0.9 and check analytically.'],
    pitfalls: ['Python loops over 100k × 23 values', 'No validation of the result'],
  },
  {
    id: 'py-sessionize', track: 'python', diff: 3, trend: 'core', time: 12,
    formats: ['onsite', 'take-home', 'ai-allowed'], roles: ['product', 'ml', 'analytics'],
    title: 'Sessionize click events',
    prompt: 'DataFrame `clicks(user_id, ts)`, where ts is a datetime. A new session starts if a user is idle for more than 30 minutes. Add `session_id` per user (1, 2, 3, …) and return the number of sessions per user.',
    hints: ['Sort by user and time', 'diff() within user, then cumsum of "new session" flags'],
    answer: `\`\`\`python
clicks = clicks.sort_values(["user_id", "ts"])
gap = clicks.groupby("user_id")["ts"].diff()
new_session = gap.isna() | (gap > pd.Timedelta(minutes=30))
clicks["session_id"] = new_session.astype(int).groupby(clicks["user_id"]).cumsum()
sessions_per_user = clicks.groupby("user_id")["session_id"].max()
\`\`\`

- The first click of each user has a NaN gap, so it counts as a new session.
- \`cumsum\` within the user turns the flags into 1, 2, 3, …
- Edge cases: exactly 30 minutes counts as the same session (the rule is "more than"), unsorted input, duplicate timestamps, and time zones.
- It is vectorised, so it is fast on millions of rows.`,
    rubric: ['Sorts by user and time', 'Computes per-user diff', 'Flags new sessions including first click', 'cumsum within user', 'Discusses boundary and edge cases'],
    followups: ['Average session length per user?', 'Write the same in SQL with LAG and SUM OVER.'],
    pitfalls: ['diff() across users (no groupby)', 'Looping row by row'],
  },
];

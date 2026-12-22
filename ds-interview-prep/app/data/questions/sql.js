export default [
  {
    id: 'sql-dedupe-latest', track: 'sql', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Latest row per user',
    prompt: 'Table `subscriptions(user_id, plan, started_at)` has many rows per user. Return each user\'s current plan (the row with the latest `started_at`).',
    hints: ['Window function ROW_NUMBER()', 'What if two rows tie on started_at?'],
    answer: `\`\`\`sql
SELECT user_id, plan, started_at
FROM (
  SELECT *,
         ROW_NUMBER() OVER (PARTITION BY user_id
                            ORDER BY started_at DESC) AS rn
  FROM subscriptions
) t
WHERE rn = 1;
\`\`\`

- \`ROW_NUMBER\` gives exactly one row per user. On ties it picks one arbitrarily, so add a tie-breaker (\`, plan_id DESC\`) to make it deterministic.
- \`RANK()\` would keep all tied rows. Say which one you want.
- An alternative is a self-join on \`MAX(started_at)\`. It returns duplicates on ties and is usually slower.`,
    rubric: ['Uses ROW_NUMBER partitioned by user ordered by time desc', 'Filters rn = 1 in an outer query', 'Discusses ties and a tie-breaker', 'Knows the RANK vs ROW_NUMBER difference'],
    followups: ['Now return each user\'s previous plan too (LAG).', 'How many users changed plan in the last 30 days?'],
    pitfalls: ['Filtering on the window function in the same WHERE clause', 'GROUP BY user_id with plan not aggregated'],
  },
  {
    id: 'sql-d7-retention', track: 'sql', diff: 2, trend: 'core', time: 12,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'analytics', 'genai'],
    title: 'Day-7 retention by signup week',
    prompt: 'Tables: `users(user_id, signup_date)` and `events(user_id, event_date)`. Compute, for each signup week, the share of users active on day 7 after signup (exactly day 7).',
    hints: ['LEFT JOIN so users with no day-7 event stay in the denominator', 'Count distinct users in the numerator'],
    answer: `\`\`\`sql
SELECT
  DATE(u.signup_date, 'weekday 0', '-6 days') AS signup_week,  -- Monday; dialect-specific
  COUNT(DISTINCT u.user_id)                          AS users,
  COUNT(DISTINCT e.user_id)                          AS retained_d7,
  ROUND(1.0 * COUNT(DISTINCT e.user_id) / COUNT(DISTINCT u.user_id), 3) AS d7_rate
FROM users u
LEFT JOIN events e
  ON e.user_id = u.user_id
 AND e.event_date = DATE(u.signup_date, '+7 days')
GROUP BY 1
ORDER BY 1;
\`\`\`

Key points:
- The date condition goes in the **ON** clause. In WHERE it would turn the LEFT JOIN into an inner join and drop non-retained users from the denominator.
- \`COUNT(DISTINCT e.user_id)\` counts NULLs as 0, so non-retained users are counted correctly.
- Exclude cohorts that are too recent to have a day 7 (signup_date > today − 7).
- Use \`1.0 *\` to avoid integer division.`,
    rubric: ['LEFT JOIN with the date condition in ON', 'Distinct users in numerator and denominator', 'Avoids integer division', 'Handles incomplete recent cohorts', 'Groups by week correctly'],
    followups: ['Change to "active on any day 1–7".', 'Why might D7 look better for users who signed up on Fridays?'],
    pitfalls: ['Putting the event filter in WHERE', 'Integer division giving 0', 'Counting events instead of users'],
  },
  {
    id: 'sql-running-total', track: 'sql', diff: 2, trend: 'core', time: 8,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics'],
    title: '7-day rolling average of revenue',
    prompt: 'Table `daily_revenue(day, revenue)` has one row per day, but some days are missing (zero sales). Return each day with the 7-day rolling average revenue.',
    hints: ['Missing days break ROWS BETWEEN 6 PRECEDING', 'Build a calendar first'],
    answer: `Missing days matter. \`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\` counts **rows**, not days, so a gap makes the window span more than 7 days.

\`\`\`sql
WITH RECURSIVE cal(day) AS (
  SELECT MIN(day) FROM daily_revenue
  UNION ALL
  SELECT DATE(day, '+1 day') FROM cal
  WHERE day < (SELECT MAX(day) FROM daily_revenue)
),
filled AS (
  SELECT c.day, COALESCE(d.revenue, 0) AS revenue
  FROM cal c LEFT JOIN daily_revenue d ON d.day = c.day
)
SELECT day,
       AVG(revenue) OVER (ORDER BY day
                          ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7d
FROM filled
ORDER BY day;
\`\`\`

- Fill the gaps with 0, because there were no sales.
- The first 6 days have a partial window. Either flag them, or return NULL with \`CASE WHEN COUNT(*) OVER (...) = 7\`.
- In Postgres, \`RANGE BETWEEN INTERVAL '6 days' PRECEDING\` works on dates directly.`,
    rubric: ['Notices missing days break a ROWS window', 'Builds a calendar / fills zeros', 'Correct window frame', 'Handles the partial first window'],
    followups: ['Now do it per store.', 'Rolling 7-day distinct users: why is that harder?'],
    pitfalls: ['ROWS window over data with gaps', 'Averaging only non-zero days'],
  },
];

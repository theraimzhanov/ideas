// SQL lab tasks. `solution` runs against the same database to make the expected result.
// orderMatters: true only when the task asks for a specific order.
export const SQL_TASKS = [
  { id: 'sql-t-countries', diff: 1, title: 'Users per country',
    prompt: 'Return each country and its number of users, most users first.',
    orderMatters: true,
    solution: `SELECT country, COUNT(*) AS users FROM users GROUP BY country ORDER BY users DESC, country;`,
    hint: 'GROUP BY country. For ties, order by country name too.' },

  { id: 'sql-t-latest-plan', diff: 1, title: 'Current plan per user',
    prompt: 'Return `user_id, plan` with each user\'s **latest** plan from `subscriptions`. One row per user.',
    solution: `SELECT user_id, plan FROM (
  SELECT user_id, plan, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY started_at DESC) rn FROM subscriptions
) WHERE rn = 1;`,
    hint: 'ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY started_at DESC)' },

  { id: 'sql-t-plan-mix', diff: 1, title: 'Current plan mix',
    prompt: 'How many users are currently on each plan? Return `plan, users`.',
    solution: `WITH cur AS (SELECT user_id, plan, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY started_at DESC) rn FROM subscriptions)
SELECT plan, COUNT(*) FROM cur WHERE rn = 1 GROUP BY plan;`,
    hint: 'Reuse the latest-plan query as a CTE.' },

  { id: 'sql-t-revenue-country', diff: 1, title: 'Completed revenue by country',
    prompt: 'Total revenue of **completed** orders per country, rounded to 2 decimals. Return `country, revenue`.',
    solution: `SELECT u.country, ROUND(SUM(o.amount), 2) FROM orders o JOIN users u USING (user_id)
WHERE o.status = 'completed' GROUP BY u.country;`,
    hint: 'Join orders to users. Filter status.' },

  { id: 'sql-t-conv7', diff: 2, title: '7-day conversion by country',
    prompt: 'For each country: share of users who placed at least one **completed** order within 7 days of signup (signup day = day 0, so days 0–6). Return `country, conv_rate` rounded to 3 decimals. Every user counts in the denominator.',
    solution: `SELECT u.country,
  ROUND(1.0 * COUNT(DISTINCT o.user_id) / COUNT(DISTINCT u.user_id), 3)
FROM users u LEFT JOIN orders o
  ON o.user_id = u.user_id AND o.status = 'completed'
 AND o.created_at >= u.signup_date AND o.created_at < DATE(u.signup_date, '+7 days')
GROUP BY u.country;`,
    hint: 'LEFT JOIN with all conditions in ON. COUNT(DISTINCT). Multiply by 1.0.' },

  { id: 'sql-t-d7', diff: 2, title: 'Day-7 retention by platform',
    prompt: 'Share of users who had an `open` event exactly 7 days after signup, per platform. Only include users who signed up on or before 2026-03-24 (so day 7 exists). Return `platform, d7` rounded to 3 decimals.',
    solution: `SELECT u.platform, ROUND(1.0 * COUNT(DISTINCT e.user_id) / COUNT(DISTINCT u.user_id), 3)
FROM users u LEFT JOIN events e
  ON e.user_id = u.user_id AND e.event_name = 'open' AND e.event_date = DATE(u.signup_date, '+7 days')
WHERE u.signup_date <= '2026-03-24'
GROUP BY u.platform;`,
    hint: "DATE(signup_date, '+7 days') in the ON clause; the cohort filter on users goes in WHERE." },

  { id: 'sql-t-funnel', diff: 2, title: 'Purchase funnel',
    prompt: 'Count distinct users who ever did each step: `view_item`, `add_to_cart`, `purchase`. Return one row with three columns: `viewers, carters, buyers`.',
    solution: `SELECT COUNT(DISTINCT CASE WHEN event_name='view_item' THEN user_id END),
       COUNT(DISTINCT CASE WHEN event_name='add_to_cart' THEN user_id END),
       COUNT(DISTINCT CASE WHEN event_name='purchase' THEN user_id END)
FROM events;`,
    hint: 'COUNT(DISTINCT CASE WHEN … THEN user_id END)' },

  { id: 'sql-t-srm', diff: 2, title: 'Experiment: check the split (SRM)',
    prompt: 'For experiment `checkout_v2`, return `variant, users` (distinct users per variant). Is the split close to 50/50?',
    solution: `SELECT variant, COUNT(DISTINCT user_id) FROM assignments WHERE experiment = 'checkout_v2' GROUP BY variant;`,
    hint: 'Filter on experiment, group by variant.' },

  { id: 'sql-t-exp-result', diff: 2, title: 'Experiment: conversion per variant',
    prompt: 'For `checkout_v2`: per variant, the number of assigned users, the number who made a completed order **on or after** assignment, and the conversion rate (3 decimals). Return `variant, users, converters, rate`.',
    solution: `SELECT a.variant, COUNT(DISTINCT a.user_id), COUNT(DISTINCT o.user_id),
  ROUND(1.0 * COUNT(DISTINCT o.user_id) / COUNT(DISTINCT a.user_id), 3)
FROM assignments a LEFT JOIN orders o
  ON o.user_id = a.user_id AND o.status = 'completed' AND o.created_at >= a.assigned_at
WHERE a.experiment = 'checkout_v2'
GROUP BY a.variant;`,
    hint: 'Start from assignments (the denominator), LEFT JOIN orders.' },

  { id: 'sql-t-top-spenders', diff: 2, title: 'Top 2 spenders per country',
    prompt: 'For each country, the 2 users with the highest completed spend. Return `country, user_id, spend` (spend rounded to 2). If there is a tie for 2nd place, keep all tied users.',
    solution: `WITH s AS (
  SELECT u.country, o.user_id, ROUND(SUM(o.amount), 2) AS spend
  FROM orders o JOIN users u USING (user_id) WHERE o.status = 'completed'
  GROUP BY u.country, o.user_id
)
SELECT country, user_id, spend FROM (
  SELECT *, RANK() OVER (PARTITION BY country ORDER BY spend DESC) rk FROM s
) WHERE rk <= 2;`,
    hint: 'Aggregate first, then RANK() (keeps ties) partitioned by country.' },

  { id: 'sql-t-mom', diff: 2, title: 'Month-over-month revenue growth',
    prompt: 'Monthly completed revenue and growth vs the previous month in % (1 decimal). Return `month (YYYY-MM), revenue (2 dec), growth_pct` ordered by month. The first month has NULL growth.',
    orderMatters: true,
    solution: `WITH m AS (
  SELECT substr(created_at, 1, 7) AS month, SUM(amount) AS rev
  FROM orders WHERE status = 'completed' GROUP BY 1
)
SELECT month, ROUND(rev, 2),
  ROUND(100.0 * (rev - LAG(rev) OVER (ORDER BY month)) / LAG(rev) OVER (ORDER BY month), 1)
FROM m ORDER BY month;`,
    hint: 'LAG(rev) OVER (ORDER BY month)' },

  { id: 'sql-t-rolling', diff: 3, title: '7-day rolling revenue (with missing days)',
    prompt: '`daily_revenue` has no row on days without sales. Return `day, avg_7d` for **every** calendar day from the first to the last day in the table, where avg_7d is the average over that day and the 6 days before (missing days count as 0; for the first 6 days average over the days available). Round to 2. Order by day.',
    orderMatters: true,
    solution: `WITH RECURSIVE cal(day) AS (
  SELECT MIN(day) FROM daily_revenue
  UNION ALL SELECT DATE(day, '+1 day') FROM cal WHERE day < (SELECT MAX(day) FROM daily_revenue)
), f AS (SELECT c.day, COALESCE(d.revenue, 0) AS revenue FROM cal c LEFT JOIN daily_revenue d USING (day))
SELECT day, ROUND(AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW), 2) FROM f ORDER BY day;`,
    hint: 'Build a calendar with a recursive CTE, fill zeros, then a ROWS window.' },

  { id: 'sql-t-first-cancelled', diff: 3, title: 'Users whose first order was cancelled',
    prompt: 'How many users had a **cancelled** first order (earliest created_at; break ties by lowest order_id) and then still placed a completed order later? Return one number.',
    solution: `WITH r AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at, order_id) rn FROM orders
)
SELECT COUNT(*) FROM r f
WHERE f.rn = 1 AND f.status = 'cancelled'
  AND EXISTS (SELECT 1 FROM r l WHERE l.user_id = f.user_id AND l.rn > 1 AND l.status = 'completed');`,
    hint: 'ROW_NUMBER for the first order, EXISTS for a later completed one.' },

  { id: 'sql-t-median', diff: 3, title: 'Median order value per country',
    prompt: 'SQLite has no MEDIAN(). Compute the median amount of completed orders per country (average the two middle values when the count is even). Return `country, median` rounded to 2.',
    solution: `WITH o AS (
  SELECT u.country, o.amount,
    ROW_NUMBER() OVER (PARTITION BY u.country ORDER BY o.amount) rn,
    COUNT(*) OVER (PARTITION BY u.country) n
  FROM orders o JOIN users u USING (user_id) WHERE o.status = 'completed'
)
SELECT country, ROUND(AVG(amount), 2) FROM o
WHERE rn IN ((n + 1) / 2, (n + 2) / 2) GROUP BY country;`,
    hint: 'ROW_NUMBER and COUNT(*) as windows; keep rows (n+1)/2 and (n+2)/2 with integer division.' },

  { id: 'sql-t-fix-ai', diff: 2, title: 'Fix the AI\'s query', ai: true,
    prompt: 'An AI assistant wrote this to get "share of users with a completed order, per channel". It returns wrong numbers. Fix it so it returns `channel, share` (3 decimals), every user in the denominator.\n\n```sql\nSELECT u.channel, COUNT(o.order_id) / COUNT(u.user_id) AS share\nFROM users u LEFT JOIN orders o ON o.user_id = u.user_id\nWHERE o.status = \'completed\'\nGROUP BY u.channel;\n```',
    starter: `SELECT u.channel, COUNT(o.order_id) / COUNT(u.user_id) AS share
FROM users u LEFT JOIN orders o ON o.user_id = u.user_id
WHERE o.status = 'completed'
GROUP BY u.channel;`,
    solution: `SELECT u.channel, ROUND(1.0 * COUNT(DISTINCT o.user_id) / COUNT(DISTINCT u.user_id), 3)
FROM users u LEFT JOIN orders o ON o.user_id = u.user_id AND o.status = 'completed'
GROUP BY u.channel;`,
    hint: 'Three bugs: WHERE on the right table, counting orders not users, integer division.' },

  { id: 'sql-t-dau-week', diff: 1, title: 'Daily active users, first week of March',
    prompt: 'For each day from 2026-03-01 to 2026-03-07, count the distinct users with **any** event. Return `event_date, dau`, ordered by day.',
    orderMatters: true,
    solution: `SELECT event_date, COUNT(DISTINCT user_id) AS dau FROM events
WHERE event_date BETWEEN '2026-03-01' AND '2026-03-07'
GROUP BY event_date ORDER BY event_date;`,
    hint: 'COUNT(DISTINCT user_id), not COUNT(*): one user has many events per day.' },

  { id: 'sql-t-repeat-buyers', diff: 1, title: 'Repeat buyer rate',
    prompt: 'Among users with at least one **completed** order, what share have **two or more** completed orders? Return one value `repeat_rate`, rounded to 3 decimals.',
    solution: `WITH b AS (SELECT user_id, COUNT(*) AS n FROM orders WHERE status = 'completed' GROUP BY user_id)
SELECT ROUND(1.0 * SUM(CASE WHEN n >= 2 THEN 1 ELSE 0 END) / COUNT(*), 3) FROM b;`,
    hint: 'Count completed orders per user in a CTE first; then the share of those users with n >= 2.' },

  { id: 'sql-t-revenue-share', diff: 2, title: 'Each country\'s share of revenue',
    prompt: 'For each country, return `country, revenue, share` where revenue is total **completed** revenue (2 decimals) and share is the country\'s fraction of the total across all countries (3 decimals).',
    solution: `WITH r AS (
  SELECT u.country, SUM(o.amount) AS rev FROM orders o JOIN users u USING (user_id)
  WHERE o.status = 'completed' GROUP BY u.country
)
SELECT country, ROUND(rev, 2), ROUND(rev / SUM(rev) OVER (), 3) FROM r;`,
    hint: 'SUM(rev) OVER () gives the grand total on every row. No GROUP BY is needed for it.' },

  { id: 'sql-t-time-to-order', diff: 2, title: 'Days to first purchase by channel',
    prompt: 'For users who placed at least one **completed** order, compute the number of days from signup to their **first** completed order. Return `channel, avg_days` (1 decimal) and `buyers` (count of such users).',
    solution: `WITH f AS (
  SELECT user_id, MIN(created_at) AS first_at FROM orders WHERE status = 'completed' GROUP BY user_id
)
SELECT u.channel,
       ROUND(AVG(julianday(f.first_at) - julianday(u.signup_date)), 1) AS avg_days,
       COUNT(*) AS buyers
FROM f JOIN users u USING (user_id)
GROUP BY u.channel;`,
    hint: 'First order per user with MIN(created_at); SQLite date difference: julianday(a) - julianday(b).' },

  { id: 'sql-t-upgrades', diff: 2, title: 'Free-to-paid upgrades',
    prompt: 'A user **upgraded** if their `subscriptions` history has a `free` row followed directly (next by `started_at`) by a `plus` or `pro` row. Return `to_plan, upgrades`: the number of such upgrade steps per paid plan.',
    solution: `WITH s AS (
  SELECT user_id, plan, LAG(plan) OVER (PARTITION BY user_id ORDER BY started_at) AS prev_plan
  FROM subscriptions
)
SELECT plan AS to_plan, COUNT(*) AS upgrades FROM s
WHERE prev_plan = 'free' AND plan IN ('plus', 'pro')
GROUP BY plan;`,
    hint: 'LAG(plan) OVER (PARTITION BY user_id ORDER BY started_at) gives the previous plan on each row.' },

  { id: 'sql-t-open-streak', diff: 3, title: 'Longest streak of days with an open',
    prompt: 'For each user, find the longest run of **consecutive days** with at least one `open` event. Return the top 5 as `user_id, streak`, ordered by streak descending, then user_id ascending.',
    orderMatters: true,
    solution: `WITH d AS (SELECT DISTINCT user_id, event_date FROM events WHERE event_name = 'open'),
g AS (
  SELECT user_id, event_date,
         julianday(event_date) - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_date) AS grp
  FROM d
),
s AS (SELECT user_id, grp, COUNT(*) AS len FROM g GROUP BY user_id, grp)
SELECT user_id, MAX(len) AS streak FROM s
GROUP BY user_id ORDER BY streak DESC, user_id LIMIT 5;`,
    hint: 'Gaps and islands: deduplicate days, then julianday(day) − ROW_NUMBER() is constant inside a streak.' },

  { id: 'sql-t-fix-ai-no-order', diff: 2, title: 'Fix the AI: users without a completed order', ai: true,
    prompt: 'The AI was asked for "number of users with **no completed order**, per country". Its query counts the wrong users. Fix it. Return `country, users`.\n\n```sql\nSELECT u.country, COUNT(DISTINCT u.user_id) AS users\nFROM users u LEFT JOIN orders o ON o.user_id = u.user_id\nWHERE o.order_id IS NULL OR o.status <> \'completed\'\nGROUP BY u.country;\n```',
    starter: `SELECT u.country, COUNT(DISTINCT u.user_id) AS users
FROM users u LEFT JOIN orders o ON o.user_id = u.user_id
WHERE o.order_id IS NULL OR o.status <> 'completed'
GROUP BY u.country;`,
    solution: `SELECT u.country, COUNT(*) AS users FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.user_id AND o.status = 'completed')
GROUP BY u.country;`,
    hint: 'A user with one cancelled and one completed order passes the AI\'s WHERE through the cancelled row. Test "no completed order" per user: NOT EXISTS.' },

  { id: 'sql-t-fix-ai-arpu', diff: 2, title: 'Fix the AI: revenue per user in the experiment', ai: true,
    prompt: 'For experiment `checkout_v2`, the AI computed "average revenue per user" per variant. Fix it: count only **completed** orders, and every assigned user counts (users with no orders have revenue 0). Return `variant, arpu` (2 decimals).\n\n```sql\nSELECT a.variant, ROUND(AVG(o.amount), 2) AS arpu\nFROM assignments a JOIN orders o ON o.user_id = a.user_id\nWHERE a.experiment = \'checkout_v2\'\nGROUP BY a.variant;\n```',
    starter: `SELECT a.variant, ROUND(AVG(o.amount), 2) AS arpu
FROM assignments a JOIN orders o ON o.user_id = a.user_id
WHERE a.experiment = 'checkout_v2'
GROUP BY a.variant;`,
    solution: `WITH per_user AS (
  SELECT a.variant, a.user_id, COALESCE(SUM(o.amount), 0) AS rev
  FROM assignments a
  LEFT JOIN orders o ON o.user_id = a.user_id AND o.status = 'completed'
  WHERE a.experiment = 'checkout_v2'
  GROUP BY a.variant, a.user_id
)
SELECT variant, ROUND(AVG(rev), 2) FROM per_user GROUP BY variant;`,
    hint: 'The AI averages over orders (revenue per order) and drops users without orders. Sum per user first with a LEFT JOIN, then average.' },

  { id: 'sql-t-fix-ai-avg-dau', diff: 2, title: 'Fix the AI: average DAU in March', ai: true,
    prompt: 'The AI was asked for "average daily active users in March 2026" (a user is active on a day with any event). Its answer is far too low. Fix it. Return one value `avg_dau` (1 decimal), averaged over the March days that have events.\n\n```sql\nSELECT ROUND(COUNT(DISTINCT user_id) / 31.0, 1) AS avg_dau\nFROM events\nWHERE event_date >= \'2026-03-01\' AND event_date < \'2026-04-01\';\n```',
    starter: `SELECT ROUND(COUNT(DISTINCT user_id) / 31.0, 1) AS avg_dau
FROM events
WHERE event_date >= '2026-03-01' AND event_date < '2026-04-01';`,
    solution: `WITH d AS (
  SELECT event_date, COUNT(DISTINCT user_id) AS dau FROM events
  WHERE event_date >= '2026-03-01' AND event_date < '2026-04-01'
  GROUP BY event_date
)
SELECT ROUND(AVG(dau), 1) FROM d;`,
    hint: 'Monthly distinct users ÷ 31 is not average DAU: a user active on 10 days counts once. Count per day first, then average.' },

  { id: 'sql-t-fix-ai-fanout', diff: 3, title: 'Fix the AI: the join that multiplies revenue', ai: true,
    prompt: 'The AI was asked for "per country: completed revenue and number of `purchase` events". Revenue comes out many times too large. Fix it. Return `country, revenue` (2 decimals) and `purchases`.\n\n```sql\nSELECT u.country, ROUND(SUM(o.amount), 2) AS revenue, COUNT(e.user_id) AS purchases\nFROM users u\nJOIN orders o ON o.user_id = u.user_id AND o.status = \'completed\'\nJOIN events e ON e.user_id = u.user_id AND e.event_name = \'purchase\'\nGROUP BY u.country;\n```',
    starter: `SELECT u.country, ROUND(SUM(o.amount), 2) AS revenue, COUNT(e.user_id) AS purchases
FROM users u
JOIN orders o ON o.user_id = u.user_id AND o.status = 'completed'
JOIN events e ON e.user_id = u.user_id AND e.event_name = 'purchase'
GROUP BY u.country;`,
    solution: `WITH r AS (
  SELECT u.country, SUM(o.amount) AS revenue FROM orders o JOIN users u USING (user_id)
  WHERE o.status = 'completed' GROUP BY u.country
),
p AS (
  SELECT u.country, COUNT(*) AS purchases FROM events e JOIN users u USING (user_id)
  WHERE e.event_name = 'purchase' GROUP BY u.country
)
SELECT r.country, ROUND(r.revenue, 2), COALESCE(p.purchases, 0)
FROM r LEFT JOIN p USING (country);`,
    hint: 'Each order row is repeated once per purchase event of the same user. Aggregate each table separately, then join the small results.' },
];

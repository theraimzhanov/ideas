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
- \`COUNT(DISTINCT e.user_id)\` skips the NULLs from the LEFT JOIN, so non-retained users add nothing to the numerator but still count in the denominator.
- Exclude cohorts that are too recent to have a day 7 (signup_date > today − 7).
- Use \`1.0 *\` to avoid integer division.`,
    rubric: ['LEFT JOIN with the date condition in ON', 'Distinct users in numerator and denominator', 'Avoids integer division', 'Handles incomplete recent cohorts', 'Groups by week correctly'],
    followups: ['Change to "active on any day 1–7".', 'Why might D7 look better for users who signed up on Fridays?'],
    pitfalls: ['Putting the event filter in WHERE', 'Integer division giving 0', 'Counting events instead of users'],
  },
  {
    id: 'sql-running-total', track: 'sql', diff: 2, trend: 'core', time: 8,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics'],
    title: 'Month-to-date revenue and % of the month',
    prompt: 'Table `daily_revenue(day, revenue)`. For each day return `revenue`, the **month-to-date** running total (resetting on the 1st of each month), and that day\'s share of its month\'s total revenue.',
    hints: ['SUM() OVER with PARTITION BY month and ORDER BY day', 'A second window without ORDER BY gives the whole-month total'],
    answer: `\`\`\`sql
SELECT day, revenue,
       SUM(revenue) OVER (PARTITION BY substr(day, 1, 7) ORDER BY day
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS mtd,
       ROUND(revenue / SUM(revenue) OVER (PARTITION BY substr(day, 1, 7)), 4) AS share_of_month
FROM daily_revenue
ORDER BY day;
\`\`\`

Example: Jan 1 = 100, Jan 2 = 50, Jan 3 = 50, Feb 1 = 80
- mtd = 100, 150, 200, then **80** (it resets in February)
- share = 0.5, 0.25, 0.25, 1.0

Points to mention:
- **PARTITION BY month** makes the total reset. Without it you get an all-time running total.
- **ORDER BY inside the window** turns SUM into a running sum. Without ORDER BY, the window is the whole partition, which is what the share needs.
- Write the frame \`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\` explicitly. The default frame with ORDER BY is RANGE, which lumps together rows with the **same** ORDER BY value. That matters if there can be several rows per day.
- Missing days don't break a running total (unlike a rolling average), but a chart of MTD will show no point on those days.`,
    rubric: ['Uses PARTITION BY month to reset', 'ORDER BY in the window for a running sum', 'Window without ORDER BY for the month total', 'Knows ROWS vs RANGE default frame and ties', 'Walks through a small example'],
    followups: ['Compare MTD with the same point last month (day-of-month aligned).', 'How would you forecast the full-month total from MTD?'],
    pitfalls: ['Forgetting to reset each month', 'Ties under the default RANGE frame', 'Computing the share against the all-time total'],
  },

  {
    id: 'sql-join-rowcount', track: 'sql', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'How many rows does this join return?',
    prompt: 'Table `a` has ids (1, 1, 2, 3). Table `b` has ids (1, 1, 1, 3, 4). How many rows do `a INNER JOIN b ON a.id = b.id`, `a LEFT JOIN b`, and `a FULL OUTER JOIN b` return?',
    hints: ['Each matching pair produces a row', 'Unmatched rows: kept on the left side (LEFT) or on both sides (FULL)'],
    answer: `Count the matches per id:
- id 1: 2 rows in a × 3 rows in b = **6** pairs
- id 2: 1 in a, 0 in b → no match
- id 3: 1 × 1 = **1** pair
- id 4: 0 in a, 1 in b → no match

So:
- **INNER JOIN = 7** (6 + 1)
- **LEFT JOIN = 8**: the 7 matches plus id 2 with NULLs
- **FULL OUTER JOIN = 9**: the 7 matches plus id 2 from a plus id 4 from b

Why interviewers ask this: duplicate keys **multiply** rows. This is the most common reason a revenue total is suddenly 3× too big. Before any join, check the key is unique on the side where you expect it:
\`SELECT id, COUNT(*) FROM b GROUP BY id HAVING COUNT(*) > 1;\``,
    rubric: ['Gets 7 / 8 / 9', 'Explains duplicates multiply rows', 'Knows LEFT keeps unmatched left rows with NULLs', 'Suggests a uniqueness check before joining'],
    followups: ['How would you sum b.amount per a.id without the blow-up? (aggregate b first)'],
    pitfalls: ['Answering 4 for the left join', 'Forgetting that unmatched rows come back with NULLs'],
  },
  {
    id: 'sql-gaps-islands', track: 'sql', diff: 3, trend: 'core', time: 12,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'analytics'],
    title: 'Longest streak of consecutive active days',
    prompt: 'Table `activity(user_id, day)` has at most one row per user per day. Return each user\'s longest streak of consecutive active days.',
    hints: ['Gaps and islands: day minus ROW_NUMBER is constant within a streak', 'Group by that constant'],
    answer: `The **gaps-and-islands** trick: within one streak of consecutive days, \`day − row_number\` stays the same.

\`\`\`sql
WITH r AS (
  SELECT user_id, day,
         DATE(day, '-' || ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day) || ' days') AS grp
  FROM activity
),
streaks AS (
  SELECT user_id, grp, COUNT(*) AS len
  FROM r GROUP BY user_id, grp
)
SELECT user_id, MAX(len) AS longest_streak
FROM streaks GROUP BY user_id;
\`\`\`

Example for one user, days 1, 2, 3, 5, 6:
- row numbers 1, 2, 3, 4, 5
- day − rn = 0, 0, 0, 1, 1
- so there are two islands, of length 3 and 2, and the longest is **3**

Notes:
- If there can be duplicate days, deduplicate first (\`SELECT DISTINCT\`), or use \`DENSE_RANK\`.
- In Postgres: \`day - (ROW_NUMBER() OVER (...))::int\`.`,
    rubric: ['Uses day − ROW_NUMBER to label islands', 'Groups by user and island label', 'Takes MAX per user', 'Handles duplicates', 'Walks through a small example'],
    followups: ['Return the start and end date of the longest streak.', 'Current streak as of today?'],
    pitfalls: ['Self-joins for each day (slow, wrong for long streaks)', 'Not handling duplicate days'],
  },
  {
    id: 'sql-not-in-null', track: 'sql', diff: 2, trend: 'core', time: 6,
    formats: ['phone', 'onsite', 'ai-allowed'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'NOT IN returns no rows',
    prompt: '`SELECT * FROM users WHERE user_id NOT IN (SELECT referrer_id FROM referrals);` returns 0 rows, but you know many users never referred anyone. Why?',
    hints: ['What is in referrer_id?', 'x NOT IN (1, NULL) evaluates to…?'],
    answer: `\`referrals.referrer_id\` contains at least one **NULL**.

- \`x NOT IN (1, 2, NULL)\` means \`x <> 1 AND x <> 2 AND x <> NULL\`.
- \`x <> NULL\` is **UNKNOWN**, not TRUE, so the whole condition is never TRUE. No rows come back.

Fixes:
\`\`\`sql
-- 1. NOT EXISTS (NULL-safe, usually the best choice)
SELECT u.* FROM users u
WHERE NOT EXISTS (SELECT 1 FROM referrals r WHERE r.referrer_id = u.user_id);

-- 2. Filter NULLs out of the subquery
... WHERE user_id NOT IN (SELECT referrer_id FROM referrals WHERE referrer_id IS NOT NULL);

-- 3. Anti-join
SELECT u.* FROM users u LEFT JOIN referrals r ON r.referrer_id = u.user_id
WHERE r.referrer_id IS NULL;
\`\`\`

This is a classic bug in AI-written SQL too. \`NOT IN (subquery)\` looks right, so check whether the column can be NULL.`,
    rubric: ['Identifies NULL in the subquery', 'Explains three-valued logic (UNKNOWN)', 'Gives NOT EXISTS or anti-join fix', 'Mentions checking nullable columns'],
    followups: ['Does `IN` have the same problem? (no: NULLs just don\'t match)'],
    pitfalls: ['Blaming the data or the join', 'Using NOT IN on nullable columns'],
  },
  {
    id: 'sql-nth-highest', track: 'sql', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Second-highest order value per country (with ties)',
    prompt: 'Table `orders(order_id, country, amount)`. Return the **second-highest distinct** amount per country. If a country has only one distinct amount, return NULL for it.',
    hints: ['DENSE_RANK vs RANK vs ROW_NUMBER', 'Countries with no second value still need a row'],
    answer: `\`\`\`sql
WITH ranked AS (
  SELECT country, amount,
         DENSE_RANK() OVER (PARTITION BY country ORDER BY amount DESC) AS dr
  FROM orders
)
SELECT c.country, MAX(r.amount) AS second_highest
FROM (SELECT DISTINCT country FROM orders) c
LEFT JOIN ranked r ON r.country = c.country AND r.dr = 2
GROUP BY c.country;
\`\`\`

Why **DENSE_RANK**: for amounts 100, 100, 80:
- ROW_NUMBER gives 1, 2, 3, so the "second" would be 100 (wrong)
- RANK gives 1, 1, 3, so there is no rank 2 at all (wrong)
- DENSE_RANK gives 1, 1, 2, so the second is **80** (right)

The LEFT JOIN from the list of countries keeps countries with only one distinct amount, returning NULL. \`MAX\` collapses the tied rows at rank 2 into one value.`,
    rubric: ['Chooses DENSE_RANK and explains vs RANK/ROW_NUMBER', 'Partitions by country', 'Returns NULL for countries without a second value', 'Collapses duplicates at rank 2'],
    followups: ['Now the N-th highest as a parameter.'],
    pitfalls: ['LIMIT 1 OFFSET 1 (not per country, breaks on ties)', 'Dropping countries with one value'],
  },
  {
    id: 'sql-pivot', track: 'sql', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics'],
    title: 'Pivot: revenue by country and month',
    prompt: 'From `orders(user_id, created_at, amount, status)` joined to `users(user_id, country)`, return one row per country with columns `jan`, `feb`, `mar` = completed revenue in each month of 2026.',
    hints: ['Conditional aggregation: SUM(CASE WHEN … THEN amount END)'],
    answer: `\`\`\`sql
SELECT u.country,
  COALESCE(SUM(CASE WHEN o.created_at >= '2026-01-01' AND o.created_at < '2026-02-01' THEN o.amount END), 0) AS jan,
  COALESCE(SUM(CASE WHEN o.created_at >= '2026-02-01' AND o.created_at < '2026-03-01' THEN o.amount END), 0) AS feb,
  COALESCE(SUM(CASE WHEN o.created_at >= '2026-03-01' AND o.created_at < '2026-04-01' THEN o.amount END), 0) AS mar
FROM users u
LEFT JOIN orders o ON o.user_id = u.user_id AND o.status = 'completed'
GROUP BY u.country;
\`\`\`

- **Conditional aggregation** works in every SQL dialect. \`PIVOT\` syntax differs per database.
- Use **half-open date ranges** (\`>= start AND < next start\`). They work for timestamps too. \`BETWEEN '2026-01-01' AND '2026-01-31'\` would drop 31 Jan after midnight.
- COALESCE turns "no sales" into 0 instead of NULL.
- The status filter is in the ON clause, so countries with no completed orders still appear.`,
    rubric: ['Uses conditional aggregation', 'Half-open date ranges', 'Handles NULL/zero months', 'Keeps countries without sales (filter in ON)'],
    followups: ['What if the months are dynamic? (unpivot in SQL, pivot in pandas or the BI tool)'],
    pitfalls: ['BETWEEN on timestamps', 'One query per month and UNION'],
  },
  {
    id: 'sql-new-returning', track: 'sql', diff: 2, trend: 'core', time: 10,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'analytics', 'genai'],
    title: 'New, retained and resurrected users per month',
    prompt: 'From `events(user_id, event_date)`, label each user in each month they were active as **new** (first month ever), **retained** (also active last month) or **resurrected** (active before, but not last month). Count each label per month.',
    hints: ['One row per user per active month first', 'LAG over months, plus the first month per user'],
    answer: `\`\`\`sql
WITH m AS (
  SELECT DISTINCT user_id, substr(event_date, 1, 7) AS month FROM events
),
lbl AS (
  SELECT user_id, month,
         LAG(month) OVER (PARTITION BY user_id ORDER BY month) AS prev_month
  FROM m
)
SELECT month,
  SUM(CASE WHEN prev_month IS NULL THEN 1 ELSE 0 END) AS new_users,
  SUM(CASE WHEN prev_month = substr(DATE(month || '-01', '-1 month'), 1, 7) THEN 1 ELSE 0 END) AS retained,
  SUM(CASE WHEN prev_month IS NOT NULL
            AND prev_month <> substr(DATE(month || '-01', '-1 month'), 1, 7) THEN 1 ELSE 0 END) AS resurrected
FROM lbl GROUP BY month ORDER BY month;
\`\`\`

- \`prev_month\` is the user's **previous active month**, not the previous calendar month.
- Compare it with the calendar month before \`month\` to tell retained users from resurrected ones.
- **Check:** new + retained + resurrected = monthly active users.
- Churned users (active last month, not this month) need the opposite join: last month's users minus this month's.

This "growth accounting" table is a favourite product-DS question. It shows whether growth comes from acquisition or retention.`,
    rubric: ['Deduplicates to user-month', 'Uses LAG of active months', 'Correctly separates retained vs resurrected', 'Sanity check that labels sum to MAU', 'Explains the product use (growth accounting)'],
    followups: ['Add churned users per month.', 'Compute the quick ratio = (new + resurrected) / churned.'],
    pitfalls: ['Comparing to previous active month as if it were the previous calendar month', 'Counting events not users'],
  },
  {
    id: 'sql-ab-stats', track: 'sql', diff: 2, trend: 'rising', time: 10,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'analytics', 'genai'],
    title: 'Compute t-test inputs in SQL',
    prompt: 'Tables `assignments(user_id, variant)` and `orders(user_id, amount)`. Compute per variant: users, mean revenue per user, and variance of revenue per user, **including users with zero orders**. Then explain how you get the z/t statistic.',
    hints: ['Aggregate orders per user first', 'LEFT JOIN from assignments and COALESCE to 0', 'Var = E[x²] − E[x]² (times n/(n−1))'],
    answer: `\`\`\`sql
WITH per_user AS (
  SELECT a.variant, a.user_id, COALESCE(SUM(o.amount), 0) AS rev
  FROM assignments a
  LEFT JOIN orders o ON o.user_id = a.user_id
  GROUP BY a.variant, a.user_id
)
SELECT variant,
       COUNT(*)                                   AS n,
       AVG(rev)                                   AS mean_rev,
       (SUM(rev * rev) - SUM(rev) * SUM(rev) / COUNT(*)) / (COUNT(*) - 1) AS var_rev
FROM per_user GROUP BY variant;
\`\`\`

Then (Welch):
- \`se = sqrt(var_t / n_t + var_c / n_c)\`
- \`t = (mean_t − mean_c) / se\`
- with large n, |t| > 1.96 means p < 0.05

Key points:
- **Aggregate to the randomization unit (user) first**, then compute the stats. Order-level rows would understate the variance.
- **Zero-revenue users must be included.** Without the LEFT JOIN + COALESCE you'd be measuring revenue per *buyer*, a different and biased metric.
- The variance formula uses the sample (n − 1) version. Many warehouses also have \`VAR_SAMP\`.`,
    rubric: ['Aggregates to user level first', 'Includes zero-revenue users via LEFT JOIN + COALESCE', 'Correct mean and sample variance', 'Shows how to form the t/z statistic', 'Explains why order-level analysis is wrong'],
    followups: ['How would you add CUPED in SQL?'],
    pitfalls: ['Dropping non-buyers', 'Computing variance over orders'],
  },
  {
    id: 'sql-slow-query', track: 'sql', diff: 2, trend: 'core', time: 8,
    formats: ['onsite'], roles: ['analytics', 'product', 'ml'],
    title: 'A dashboard query takes 20 minutes',
    prompt: 'A daily dashboard query over a 3-billion-row `events` table in a cloud warehouse takes 20 minutes and costs a lot. What do you look at, and what would you change?',
    hints: ['How much data does it scan?', 'Partitions and clustering', 'Can you pre-aggregate?'],
    answer: `**First, measure:** read the query plan / profile. How many bytes are scanned? Which step is slowest: the scan, a join, a sort, or a shuffle?

**Common fixes, roughly in order of impact:**
1. **Partition pruning:** filter on the partition column (\`event_date >= current_date - 30\`). Make sure the filter isn't wrapped in a function that blocks pruning, like \`DATE(ts)\` on a timestamp partition.
2. **Select only the columns you need.** Warehouses are columnar, so \`SELECT *\` scans every column.
3. **Pre-aggregate:** build a daily summary table (user × day × counts) incrementally, and point the dashboard at it. Billions of rows become millions.
4. **Joins:**
   - aggregate before joining
   - join on clustered or sorted keys
   - avoid exploding many-to-many joins
   - check for skew (one huge key, such as user_id NULL)
5. **Approximate functions** where exact numbers aren't needed: \`APPROX_COUNT_DISTINCT\` (HyperLogLog) is much cheaper than \`COUNT(DISTINCT)\`.
6. **Clustering / sort keys** on common filters (event_name, country).
7. **Materialize** repeated CTEs that are read several times.

**Then verify:** the same results on a sample day, and a lower scan size and runtime.`,
    rubric: ['Starts by reading the plan / bytes scanned', 'Partition pruning (and the function-wrapping trap)', 'Column pruning', 'Pre-aggregation / incremental tables', 'Join fixes incl. skew', 'Approximate distinct', 'Verifies results unchanged'],
    followups: ['When is a pre-aggregated table a bad idea?'],
    pitfalls: ['Only "add an index" (warehouses differ)', 'Optimising without measuring'],
  },
  {
    id: 'sql-ordered-funnel', track: 'sql', diff: 3, trend: 'core', time: 12,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'analytics'],
    title: 'Ordered funnel within 24 hours',
    prompt: 'From `events(user_id, ts, event_name)`, count users who did `view_item`, then `add_to_cart` **after** it, then `purchase` **after** that, all within 24 hours of the first view.',
    hints: ['Find each user\'s first view, then the first cart after it, then a purchase after the cart', 'Join step by step with time conditions'],
    answer: `\`\`\`sql
WITH v AS (
  SELECT user_id, MIN(ts) AS t_view FROM events
  WHERE event_name = 'view_item' GROUP BY user_id
),
c AS (
  SELECT v.user_id, v.t_view, MIN(e.ts) AS t_cart
  FROM v JOIN events e
    ON e.user_id = v.user_id AND e.event_name = 'add_to_cart'
   AND e.ts > v.t_view AND e.ts <= datetime(v.t_view, '+24 hours')
  GROUP BY v.user_id, v.t_view
),
p AS (
  SELECT DISTINCT c.user_id
  FROM c JOIN events e
    ON e.user_id = c.user_id AND e.event_name = 'purchase'
   AND e.ts > c.t_cart AND e.ts <= datetime(c.t_view, '+24 hours')
)
SELECT (SELECT COUNT(*) FROM v) AS viewed,
       (SELECT COUNT(*) FROM c) AS carted,
       (SELECT COUNT(*) FROM p) AS purchased;
\`\`\`

Design choices to say out loud:
- **"First view" anchoring:** the window starts at the first view. Another valid definition takes *any* view and looks for the best path. That gives higher numbers, so pick one and state it.
- Use **strictly after** for the order (\`>\`). Decide how to treat events with the same timestamp.
- Each step's denominator is the previous step: carted/viewed, then purchased/carted.
- Big tables: some warehouses have funnel functions, such as \`windowFunnel\` in ClickHouse and \`MATCH_RECOGNIZE\` in Snowflake.`,
    rubric: ['Enforces order with time conditions', 'Enforces the 24h window from the anchor', 'Counts distinct users per step', 'States the anchoring definition', 'Handles ties and step-to-step rates'],
    followups: ['How would the numbers change with "any view" anchoring?'],
    pitfalls: ['COUNT DISTINCT of each event ignoring order', 'Window measured from the wrong step'],
  },
];

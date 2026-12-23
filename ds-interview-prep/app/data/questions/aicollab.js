// "Working with AI" drills: an AI assistant produced this code; find what's wrong.
export default [
  {
    id: 'ai-sql-leftjoin-where', track: 'aicollab', diff: 2, trend: 'new', time: 8,
    formats: ['ai-allowed', 'onsite'], roles: ['product', 'analytics', 'genai', 'ml'],
    title: 'AI wrote a retention query: review it',
    prompt: 'You asked an AI assistant: "conversion rate from signup to first order within 7 days, by country". It returned the query below. Find every problem before you run it.',
    artifact: { lang: 'sql', code: `SELECT u.country,
       COUNT(o.order_id) / COUNT(u.user_id) AS conv_rate
FROM users u
LEFT JOIN orders o ON o.user_id = u.user_id
WHERE o.created_at <= u.signup_date + INTERVAL '7 days'
GROUP BY u.country;` },
    hints: ['What does the WHERE do to the LEFT JOIN?', 'Users vs orders in the numerator', 'Integer division', 'Lower bound on the date?'],
    answer: `Bugs:
1. **WHERE on the right table turns the LEFT JOIN into an INNER JOIN.** Users with no order disappear from the denominator, so the rate is inflated, possibly to 100%. Move the condition into \`ON\`.
2. **Counts orders, not users.** A user with 3 orders counts 3 times. Use \`COUNT(DISTINCT o.user_id)\`.
3. **Integer division.** In many dialects INT/INT gives 0 or 1. Multiply by \`1.0\` or cast.
4. **No lower bound.** Orders before signup (data errors, guest checkouts later linked to the account) are counted. Add \`o.created_at >= u.signup_date\`.
5. **Incomplete cohorts.** Users who signed up in the last 7 days haven't had a full window. Exclude them.

Fixed:
\`\`\`sql
SELECT u.country,
       1.0 * COUNT(DISTINCT o.user_id) / COUNT(DISTINCT u.user_id) AS conv_rate_7d
FROM users u
LEFT JOIN orders o
  ON o.user_id = u.user_id
 AND o.created_at >= u.signup_date
 AND o.created_at <  u.signup_date + INTERVAL '7 days'
WHERE u.signup_date < CURRENT_DATE - INTERVAL '7 days'
GROUP BY u.country;
\`\`\`

**How to verify:** run it for one country and check against a hand count on 10 users. The rate must be ≤ 1.`,
    rubric: ['Finds LEFT JOIN + WHERE problem', 'Finds orders vs users (DISTINCT)', 'Finds integer division', 'Finds missing lower bound or incomplete cohorts', 'Says how they would verify the fix'],
    followups: ['What prompt would have made the AI get this right the first time?'],
    pitfalls: ['Running it and trusting the plausible-looking number', 'Finding only one bug'],
  },
  {
    id: 'ai-pandas-merge', track: 'aicollab', diff: 2, trend: 'new', time: 8,
    formats: ['ai-allowed', 'take-home'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'AI wrote pandas for average order value: review it',
    prompt: 'The AI wrote this to compute average order value (AOV) per marketing channel. The result looks too high. Why?',
    artifact: { lang: 'python', code: `users = pd.read_csv("users.csv")        # user_id, channel
touches = pd.read_csv("touches.csv")    # user_id, channel, touched_at  (many per user)
orders = pd.read_csv("orders.csv")      # order_id, user_id, amount

df = orders.merge(touches, on="user_id")
aov = df.groupby("channel")["amount"].mean()
total = df["amount"].sum()
print(aov, total)` },
    hints: ['How many rows does a user with 4 touches create?', 'Check len(df) vs len(orders)'],
    answer: `The problem is a **one-to-many merge that duplicates orders.**

- \`touches\` has many rows per user, so each order is repeated once per touch. Users with more touches (often heavy buyers) get more weight. \`total\` is inflated several times over.
- \`users\` is loaded but not used. Which channel definition did we want: the signup channel or the touch channel?

Fixes:
- Decide on the attribution rule, then reduce \`touches\` to **one row per user** before merging. For example, last touch before the order, or use \`users.channel\`.
- Use \`validate="many_to_one"\` in \`merge\`, so pandas raises an error if the join duplicates rows.
- Check: \`len(df) == len(orders)\` and \`df["amount"].sum() == orders["amount"].sum()\`.

\`\`\`python
df = orders.merge(users[["user_id", "channel"]], on="user_id",
                  how="left", validate="many_to_one")
assert len(df) == len(orders)
aov = df.groupby("channel")["amount"].mean()
\`\`\``,
    rubric: ['Identifies row duplication from one-to-many merge', 'Notices the attribution ambiguity / unused users table', 'Uses validate= or row-count asserts', 'Proposes a clear attribution rule'],
    followups: ['Implement last-touch-before-order attribution with merge_asof.'],
    pitfalls: ['Blaming outliers', 'Not checking row counts'],
  },
  {
    id: 'ai-prompt-verify', track: 'aicollab', diff: 1, trend: 'new', time: 6,
    formats: ['ai-allowed'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'How do you work with the AI in an AI-allowed round?',
    prompt: 'The interviewer says: "You can use the AI assistant in this round." What is your process, and what are they grading?',
    hints: ['They grade the process, not just the output', 'Plan → prompt → verify'],
    answer: `They grade **judgment**: how you break down the problem, steer the AI, catch its mistakes and explain the result. Typing speed and memory matter less.

A good process, said out loud:
1. **Understand first, without AI:** restate the problem, clarify the inputs and edge cases, and sketch the approach (tables, joins, grain).
2. **Prompt with context:** give the schema, the grain, the definitions ("conversion = distinct users with ≥ 1 order within 7 days of signup") and the edge cases. Ask for small pieces, not the whole solution.
3. **Read every line** before running it. Look for the usual AI mistakes:
   - wrong join type, or a filter that changes the join
   - duplicate rows from one-to-many joins
   - integer division
   - off-by-one date windows
   - invented column names
   - silent NaN handling
4. **Verify:** run it on a tiny example you can check by hand, assert row counts and totals, and test the edge cases.
5. **Own the result:** explain why the code is right, what you changed, and what the limits are.

Red flags for interviewers: pasting the whole prompt into the AI and accepting the first answer, being unable to explain the code, and not testing.`,
    rubric: ['Plans before prompting', 'Prompts with schema/definitions/edge cases', 'Reviews output for typical AI mistakes', 'Verifies with small tests/asserts', 'Can explain and own the final code'],
    followups: ['The AI suggests a function that doesn\'t exist in pandas. How do you notice quickly?'],
    pitfalls: ['Using AI as an oracle', 'Never testing the output'],
  },
  {
    id: 'ai-ttest-paired', track: 'aicollab', diff: 2, trend: 'new', time: 8,
    formats: ['ai-allowed', 'onsite'], roles: ['product', 'analytics', 'ml', 'genai'],
    title: 'AI analysed your A/B test: review it',
    prompt: 'You asked an AI assistant to test whether the new checkout increased revenue per user. Users were randomized per user. Review its code and conclusion.',
    artifact: { lang: 'python', code: `from scipy import stats
orders = df[df["revenue"] > 0]                     # only rows with revenue
a = orders[orders.variant == "control"]["revenue"]
b = orders[orders.variant == "treatment"]["revenue"]
t, p = stats.ttest_rel(a[:len(b)], b[:len(a)])     # paired t-test
print("p =", p, "-> significant!" if p < 0.05 else "-> no effect")` },
    hints: ['Which users are dropped?', 'Paired test on independent groups?', 'Order rows vs user rows', '"No effect"?'],
    answer: `Problems:
1. **Drops users with zero revenue.** The metric is revenue per *user*, so non-buyers must stay in with 0. Filtering to buyers measures revenue per buyer. If treatment changes *who* buys, this is biased.
2. **Rows may be orders, not users.** Aggregate to one row per user (the randomization unit) first: \`df.groupby(["variant","user_id"])["revenue"].sum()\`.
3. **\`ttest_rel\` is wrong.** A paired test assumes matched pairs (the same user measured twice). The groups here are **independent**. Truncating to equal length (\`a[:len(b)]\`) pairs random users and throws data away. Use Welch's \`ttest_ind(a, b, equal_var=False)\`.
4. **"p ≥ 0.05 → no effect" is wrong.** It means we can't detect an effect at this sample size. Report the **difference with a 95% CI**, and check it against the minimum effect you care about.
5. Missing checks: **sample ratio mismatch** (are the group sizes as planned?), and outliers (revenue is heavy-tailed; consider winsorizing, as long as it was pre-specified).

Fixed core:
\`\`\`python
per_user = df.groupby(["variant", "user_id"])["revenue"].sum().reset_index()
a = per_user.query("variant == 'control'")["revenue"]
b = per_user.query("variant == 'treatment'")["revenue"]
t, p = stats.ttest_ind(b, a, equal_var=False)
diff = b.mean() - a.mean()
se = (b.var() / len(b) + a.var() / len(a)) ** 0.5
print(diff, (diff - 1.96 * se, diff + 1.96 * se), p)
\`\`\``,
    rubric: ['Keeps zero-revenue users', 'Aggregates to the randomization unit', 'Identifies wrong paired test and truncation', 'Corrects the "no effect" interpretation, adds CI', 'Mentions SRM / outliers'],
    followups: ['When is a paired test the right choice in experimentation?'],
    pitfalls: ['Only fixing the test function', 'Accepting the p-value interpretation'],
  },
  {
    id: 'ai-leaky-pipeline', track: 'aicollab', diff: 2, trend: 'new', time: 8,
    formats: ['ai-allowed', 'take-home'], roles: ['ml', 'genai', 'product'],
    title: 'AI built a churn model with 0.97 AUC',
    prompt: 'An AI assistant wrote this churn model for your take-home and reports AUC 0.97. Review it before you put it in your report.',
    artifact: { lang: 'python', code: `from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import roc_auc_score

X = df.drop(columns=["churned"])          # includes days_since_last_login, cancel_reason
X = StandardScaler().fit_transform(X)
X_tr, X_te, y_tr, y_te = train_test_split(X, df.churned, test_size=0.2)
m = GradientBoostingClassifier().fit(X_tr, y_tr)
print(roc_auc_score(y_te, m.predict(X_te)))` },
    hints: ['Which features are known only after churn?', 'Where is the scaler fitted?', 'predict vs predict_proba', 'Random split?'],
    answer: `0.97 should make you suspicious. Problems:
1. **Target leakage:** \`cancel_reason\` exists only for users who cancelled, so it practically *is* the label. \`days_since_last_login\` computed at the **end** of the period also reveals churn. Use only features known **at the prediction date**.
2. **Scaler fitted on all the data** before the split, which leaks test statistics into training. It is minor here, and trees don't need scaling anyway, but in general put preprocessing **inside a Pipeline** fitted on the training data.
3. **\`roc_auc_score\` on \`predict()\`** uses hard 0/1 labels, so the AUC is wrong. Use \`predict_proba(X_te)[:, 1]\`.
4. **Random split** of a time-based problem. Train on earlier months and test on a later month. If there are several rows per user, group by user.
5. **No baseline** (e.g. logistic regression, or "churn if inactive 14 days"), and no class balance report.
6. Non-string columns: \`cancel_reason\` is a string, so StandardScaler would fail. Either the AI didn't run this code, or the column was encoded somewhere else. Check that it runs.

After the fixes, expect a much lower, honest AUC (often 0.7–0.8). Say in the report what you removed and why. That is a strong signal in a take-home.`,
    rubric: ['Spots target leakage features', 'Preprocessing inside pipeline / after split', 'predict vs predict_proba for AUC', 'Time-based (and grouped) split', 'Baseline comparison', 'Notes the code may not even run'],
    followups: ['How would you systematically detect leaky features? (single-feature AUC, timestamp audit)'],
    pitfalls: ['Reporting 0.97', 'Fixing only the metric call'],
  },
  {
    id: 'ai-window-frame', track: 'aicollab', diff: 3, trend: 'new', time: 8,
    formats: ['ai-allowed', 'onsite'], roles: ['product', 'analytics'],
    title: 'AI wrote a 7-day rolling average',
    prompt: 'You asked for "7-day rolling average of daily revenue". The table `daily_revenue(day, revenue)` has no row on days with zero revenue. Review the AI\'s query.',
    artifact: { lang: 'sql', code: `SELECT day,
       AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 7 PRECEDING AND CURRENT ROW) AS avg_7d
FROM daily_revenue;` },
    hints: ['How many rows is 7 PRECEDING + CURRENT ROW?', 'Missing days', 'First days of the series'],
    answer: `Problems:
1. **Off by one:** \`7 PRECEDING AND CURRENT ROW\` is **8 rows**. Use \`6 PRECEDING\`.
2. **Missing days:** ROWS counts rows, not days. When zero-revenue days have no row, the window reaches back more than 7 calendar days **and** leaves the zeros out, so the average is too high. Fix: build a **calendar** (date spine), LEFT JOIN it, and fill with 0.
3. **First 6 days:** they average fewer than 7 days. Either return NULL or flag them.
4. No ORDER BY in the outer query: the result order is not guaranteed.

Fixed (SQLite):
\`\`\`sql
WITH RECURSIVE cal(day) AS (
  SELECT MIN(day) FROM daily_revenue
  UNION ALL
  SELECT DATE(day, '+1 day') FROM cal WHERE day < (SELECT MAX(day) FROM daily_revenue)
),
filled AS (
  SELECT c.day, COALESCE(d.revenue, 0) AS revenue
  FROM cal c LEFT JOIN daily_revenue d ON d.day = c.day
)
SELECT day,
       CASE WHEN COUNT(*) OVER w = 7 THEN AVG(revenue) OVER w END AS avg_7d
FROM filled
WINDOW w AS (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)
ORDER BY day;
\`\`\`

Example: revenue 10 on days 1–6, no row for day 7, 10 on day 8. The AI query on day 8 averages 7 rows of 10 = 10. The correct 7-day average for days 2–8 is (6 × 10 + 0) / 7 ≈ **8.57**.`,
    rubric: ['Finds the 8-row off-by-one', 'Finds missing-day problem (ROWS vs days)', 'Uses a date spine + COALESCE', 'Handles incomplete early windows', 'Gives a worked example'],
    followups: ['When would RANGE BETWEEN INTERVAL work instead? (dialects with date RANGE frames, e.g. Postgres)'],
    pitfalls: ['Only fixing 7 → 6', 'Trusting the result on sparse data'],
  },
  {
    id: 'ai-wrong-chart', track: 'aicollab', diff: 1, trend: 'new', time: 6,
    formats: ['ai-allowed', 'take-home'], roles: ['product', 'analytics', 'genai'],
    title: 'AI made the chart for your slide',
    prompt: 'An AI tool produced a bar chart for your exec summary: "Conversion by region", with a y-axis from 11.5% to 12.5%, showing North at 12.3% and South at 11.8%. The title says "North converts much better". The samples are 400 and 380 users. What do you change?',
    hints: ['Axis range', 'Is the difference significant?', 'Title claims'],
    answer: `Problems:
1. **Truncated y-axis:** starting at 11.5% makes a 0.5-point gap look like a 4× difference. **Bars must start at 0.** For small differences, show a dot plot with CIs, or the difference itself.
2. **Not significant:** the standard error of the difference is √(0.123×0.877/400 + 0.118×0.882/380) ≈ √(0.000270 + 0.000274) ≈ 0.0233, i.e. **±2.3 points**. The 95% CI of the difference is about 0.5 ± 4.6 points. That is pure noise.
3. **The title overclaims.** Write a takeaway title that matches the evidence: "Conversion is similar across regions (~12%); the difference is within noise."
4. Add n and the time period to the chart, and the CI bars.

General rule for AI-generated charts: check the **axis, the units, the sample size, and whether the title is supported** before anything goes on a slide.`,
    rubric: ['Fixes truncated axis', 'Computes SE ≈ 2.3pp and concludes not significant', 'Rewrites the title to match evidence', 'Adds n, period, CIs'],
    followups: ['How many users per region would detect a 0.5-point difference? (about 66k each at 80% power and 5% significance)'],
    pitfalls: ['Only restyling the chart', 'Keeping the claim'],
  },
  {
    id: 'ai-hallucinated-api', track: 'aicollab', diff: 1, trend: 'new', time: 5,
    formats: ['ai-allowed', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'The AI used a pandas function that does not exist',
    prompt: 'In a live AI-allowed round, the assistant suggests the code below and it fails. What do you do, and what does this tell you about working with AI in interviews?',
    artifact: { lang: 'python', code: `# "rank users by spend within each country, top 3"
top = df.groupby("country").top_k("spend", k=3)` },
    hints: ['Check the documentation or use a known pattern', 'Narrate your verification'],
    answer: `\`DataFrameGroupBy.top_k\` **doesn't exist**. The assistant hallucinated an API that sounds plausible.

Do it with known functions:
\`\`\`python
top = (df.sort_values("spend", ascending=False)
         .groupby("country")
         .head(3))
# or with ties handled explicitly:
df["r"] = df.groupby("country")["spend"].rank(method="dense", ascending=False)
top = df[df["r"] <= 3]
\`\`\`
\`nlargest\` per group also works: \`df.groupby("country", group_keys=False).apply(lambda g: g.nlargest(3, "spend"))\`.

What interviewers look for in AI-allowed rounds:
- You **notice quickly** and don't loop on "fix it" prompts.
- You know the **core APIs** well enough to write the code yourself.
- You **state the tie-handling** choice (head(3) vs dense rank).
- You **verify** on a small example: print the result for one country.

Say it out loud: "That method doesn't exist. I'll use sort + head, then check one country by hand."`,
    rubric: ['Recognizes the hallucinated method', 'Gives a correct alternative', 'Mentions tie handling', 'Verifies on a small example', 'Explains what AI-allowed rounds assess'],
    followups: ['How do you decide when to stop prompting and write it yourself?'],
    pitfalls: ['Repeatedly asking the AI to fix it', 'Silently guessing an API'],
  },
  {
    id: 'ai-prompt-for-analysis', track: 'aicollab', diff: 2, trend: 'new', time: 8,
    formats: ['ai-allowed'], roles: ['product', 'analytics', 'genai', 'ml'],
    title: 'Write the prompt before you write the code',
    prompt: 'In an AI-allowed live round you must compute "weekly retention by acquisition channel" from tables `users` and `events`. The interviewer watches how you prompt. Write the prompt you would give the assistant, and say what you\'d check in its answer.',
    hints: ['Give schema, definitions and edge cases', 'Ask for assumptions to be listed', 'Ask for a check query'],
    answer: `A strong prompt is **specific about definitions** and asks for things you can verify:

> Tables: \`users(user_id, signup_date, channel)\` and \`events(user_id, event_date)\`, in SQLite.
> Define the cohort as the signup week (Monday start). A user is "retained in week k" if they have **at least one event** in week k after signup (k = 1..4). Include users with no events (they count as not retained).
> Output: channel, cohort_week, cohort_size, retained_w1..w4 as fractions.
> Exclude cohorts that are too recent to have a full week k.
> List any assumptions you make, and also give a small query that checks the cohort sizes add up to the total number of users.

**Then check the answer:**
- Is the LEFT JOIN kept as a left join (no WHERE on the events table)?
- Is it COUNT(DISTINCT user_id), with the right week arithmetic?
- Are recent cohorts excluded?
- Run the check query: Σ cohort_size = COUNT(*) FROM users.
- Hand-check one user.

Why this matters: interviews in 2025–26 increasingly allow AI and score **specification, verification and judgment** rather than typing speed. Vague prompts ("give me retention") produce plausible but wrong definitions.`,
    rubric: ['Gives schema and dialect', 'Precise metric definition incl. edge cases', 'Asks for assumptions and a check', 'Lists concrete verification steps after', 'Explains why specification matters in AI rounds'],
    followups: ['The AI returns code that uses calendar weeks instead of weeks since signup. How do you catch it?'],
    pitfalls: ['One-line vague prompt', 'Running the output without checks'],
  },
  {
    id: 'ai-summary-claims', track: 'aicollab', diff: 2, trend: 'new', time: 7,
    formats: ['ai-allowed', 'take-home'], roles: ['product', 'analytics', 'genai'],
    title: 'AI summarized your analysis for the stakeholder email',
    prompt: 'You give an AI tool your notebook results and it drafts: "The new onboarding **caused** a 15% increase in retention, which will add **$2M** in annual revenue. All user segments improved." Your actual results: an observational before/after comparison, D30 retention 40% → 46%, segment results mixed (two of five segments flat). What do you fix?',
    hints: ['Causal language', 'Relative vs absolute', 'Where does $2M come from?', 'Segments'],
    answer: `Check every claim against the actual results:
1. **"Caused":** a before/after comparison can't prove causation. Seasonality, a marketing change or a product release could explain it. Write "was followed by" or "is associated with", and propose an A/B test or holdout to confirm.
2. **"15%":** 40% → 46% is **+6 percentage points**, or a **15% relative** increase. Say both clearly: "D30 retention rose from 40% to 46% (+6 pp)".
3. **"$2M":** this number isn't in your results. The AI invented it. Either remove it, or compute it yourself with stated assumptions (users per year × 6 pp × value of a retained user) and label it as an estimate.
4. **"All segments improved":** false. Two of five are flat. Say which segments improved.

Rewritten:
> After the new onboarding launched, D30 retention rose from 40% to 46% (+6 pp). This is a before/after comparison, so other changes may contribute; we propose a 4-week holdout to confirm. Gains came from 3 of 5 segments (new mobile users, …); the others were flat.

Rule: **AI drafts are for wording, not facts.** Every number in an email must come from your own analysis.`,
    rubric: ['Removes causal claim, suggests confirmation test', 'Fixes relative vs absolute (+6pp / 15%)', 'Flags the invented $2M', 'Corrects the segment claim', 'Gives a corrected summary'],
    followups: ['How would you estimate the revenue impact properly?'],
    pitfalls: ['Only softening the tone', 'Leaving the invented number in'],
  },
  {
    id: 'ai-floating-dedupe', track: 'aicollab', diff: 2, trend: 'new', time: 7,
    formats: ['ai-allowed', 'onsite'], roles: ['product', 'analytics', 'ml'],
    title: 'AI deduplicated your events',
    prompt: 'Events are sometimes sent twice by the app (same user, same event, timestamps a few milliseconds apart). The AI wrote this to remove duplicates. Review it.',
    artifact: { lang: 'python', code: `events = events.drop_duplicates()
print(len(events), "unique events")` },
    hints: ['Do the duplicate rows match exactly?', 'Which columns define "the same event"?'],
    answer: `\`drop_duplicates()\` with no arguments removes only rows that are **identical in every column**. These duplicates differ in the timestamp by a few milliseconds (and possibly an event_id or received_at column), so **almost nothing is removed**. The code runs fine, and the bug is silent.

Better:
\`\`\`python
events = events.sort_values(["user_id", "event_name", "ts"])
gap = events.groupby(["user_id", "event_name"])["ts"].diff()
is_dup = gap.notna() & (gap < pd.Timedelta("1s"))
clean = events[~is_dup]
print(f"removed {is_dup.sum()} of {len(events)} ({is_dup.mean():.1%})")
\`\`\`

- Define a duplicate as: same user + same event (+ same properties) **within a short time window**. Choose the window from data: look at the distribution of gaps. Real repeated actions (two separate clicks) usually have larger gaps.
- If the app sends a **client event id**, deduplicate on that. It is the most reliable.
- Always **print how many rows were removed**. A silent 0 or 40% are both warnings.
- Note: this approach compares each event with the previous one, so a chain of events each <1 s apart all collapse into one. Usually fine, but say it.`,
    rubric: ['Explains why exact drop_duplicates fails here', 'Defines duplicates with key + time window', 'Chooses window from data / uses client id', 'Reports how many removed', 'Notes chaining edge case'],
    followups: ['How would you do the same in SQL? (LAG over user and event)'],
    pitfalls: ['Assuming drop_duplicates worked because it ran', 'Rounding timestamps to the second (splits pairs at the boundary)'],
  },
];

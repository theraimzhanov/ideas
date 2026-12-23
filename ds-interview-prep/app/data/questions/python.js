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
  {
    id: 'py-mutable-default', track: 'python', diff: 1, trend: 'core', time: 5,
    formats: ['phone', 'onsite', 'ai-allowed'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Why does this function remember old calls?',
    prompt: 'What does this print, and why?\n\n```python\ndef add_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags\n\nprint(add_tag("a"))\nprint(add_tag("b"))\n```',
    hints: ['When is the default value created?'],
    answer: `It prints:
\`\`\`
['a']
['a', 'b']
\`\`\`

Default values are evaluated **once, when the function is defined**, not on each call. Every call without \`tags\` shares the **same list object**, so it keeps growing.

Fix: use \`None\` as the default sentinel.
\`\`\`python
def add_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags
\`\`\`

The same trap applies to dict and set defaults, and to \`datetime.now()\` as a default, which is frozen at definition time. AI assistants still produce this pattern sometimes, so look for it in code review.`,
    rubric: ['Predicts the output correctly', 'Explains defaults are evaluated once at definition', 'Gives the None-sentinel fix', 'Mentions other mutable/time-based defaults'],
    followups: ['Is `def f(x, cache={})` ever used on purpose? (memoization, but use functools.lru_cache)'],
    pitfalls: ['Saying it prints ["b"] the second time'],
  },
  {
    id: 'py-merge-asof', track: 'python', diff: 3, trend: 'rising', time: 10,
    formats: ['onsite', 'take-home', 'ai-allowed'], roles: ['product', 'analytics', 'ml'],
    title: 'Last marketing touch before each order',
    prompt: 'DataFrames `orders(order_id, user_id, ts, amount)` and `touches(user_id, ts, channel)`. For every order, attach the channel of that user\'s **last touch at or before** the order time (or "direct" if none). Then compute revenue per channel.',
    hints: ['pd.merge_asof with by="user_id"', 'Both frames must be sorted by the "on" key'],
    answer: `\`\`\`python
orders = orders.sort_values("ts")
touches = touches.sort_values("ts")

attributed = pd.merge_asof(
    orders, touches,
    on="ts", by="user_id",
    direction="backward",          # last touch at or before the order
    # tolerance=pd.Timedelta("30D"), # optional attribution window
)
attributed["channel"] = attributed["channel"].fillna("direct")
assert len(attributed) == len(orders)          # one row per order, no blow-up
revenue = attributed.groupby("channel")["amount"].sum().sort_values(ascending=False)
\`\`\`

Key points:
- \`merge_asof\` gives **exactly one match per left row**. That avoids the one-to-many duplication of a normal merge.
- Both frames must be **sorted by \`on\`**. The \`by\` key does the matching within each user.
- \`direction="backward"\` means at or before the order. \`allow_exact_matches=True\` is the default.
- A \`tolerance\` sets an attribution window (for example 30 days).
- Last-touch is only one attribution rule. Say its bias: it gives no credit to earlier touches.`,
    rubric: ['Uses merge_asof with by and direction backward', 'Sorts by the on-key', 'Fills missing with "direct"', 'Asserts one row per order', 'Mentions attribution window and last-touch bias'],
    followups: ['Implement first-touch and linear attribution.', 'How would you do this in SQL? (window/LATERAL join)'],
    pitfalls: ['Regular merge then filtering → duplicates', 'Unsorted inputs (merge_asof raises an error)'],
  },
  {
    id: 'py-cohort-table', track: 'python', diff: 2, trend: 'core', time: 12,
    formats: ['onsite', 'take-home', 'ai-allowed'], roles: ['product', 'analytics', 'genai'],
    title: 'Build a monthly cohort retention table',
    prompt: 'DataFrame `events(user_id, date)`. Build a table where each row is a signup cohort (month of a user\'s first event), each column is months since signup (0, 1, 2, …), and each value is the % of the cohort active in that month.',
    hints: ['Cohort = first month per user (groupby + transform("min"))', 'Months since signup = period difference', 'pivot_table, then divide by the month-0 column'],
    answer: `\`\`\`python
df = events.copy()
df["month"] = df["date"].dt.to_period("M")
df["cohort"] = df.groupby("user_id")["month"].transform("min")
df["age"] = (df["month"] - df["cohort"]).apply(lambda x: x.n)   # months since signup

active = (df.drop_duplicates(["user_id", "month"])
            .pivot_table(index="cohort", columns="age", values="user_id", aggfunc="nunique"))
retention = active.div(active[0], axis=0).round(3) * 100
\`\`\`

- \`transform("min")\` gives each row its user's first month.
- Subtracting periods gives an offset. \`.n\` turns it into an integer number of months.
- Dividing by column 0 (the cohort size) gives percentages. Column 0 is always 100%.
- Recent cohorts have NaN for future months. That is **not** 0% retention, so leave it blank in charts.

Read the table along **diagonals** for calendar effects (one bad month hits every cohort), and down **columns** to see if newer cohorts retain better.`,
    rubric: ['Correct cohort assignment', 'Correct month offset', 'Distinct users per cell', 'Normalizes by cohort size', 'Treats future cells as missing, not zero', 'Explains how to read the table'],
    followups: ['Make it weekly. What edge cases appear?', 'Plot it as a heatmap and as retention curves.'],
    pitfalls: ['Counting events instead of users', 'Using calendar month instead of months since signup'],
  },
  {
    id: 'py-vectorize', track: 'python', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite', 'ai-allowed'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Speed up a slow apply()',
    prompt: 'This takes 3 minutes on 10 million rows. Rewrite it.\n\n```python\ndef tier(row):\n    if row["spend"] >= 1000: return "gold"\n    elif row["spend"] >= 100: return "silver"\n    return "bronze"\n\ndf["tier"] = df.apply(tier, axis=1)\n```',
    hints: ['np.select or pd.cut', 'apply(axis=1) runs a Python function per row'],
    answer: `\`apply(axis=1)\` calls a Python function **per row**. Use vectorised operations instead:

\`\`\`python
import numpy as np
df["tier"] = np.select(
    [df["spend"] >= 1000, df["spend"] >= 100],
    ["gold", "silver"],
    default="bronze",
)

# or, for ranges:
df["tier"] = pd.cut(df["spend"], bins=[-np.inf, 100, 1000, np.inf],
                    labels=["bronze", "silver", "gold"], right=False)
\`\`\`

- Typically **50–100× faster**, because the comparison runs in C over whole arrays.
- \`np.select\` checks the conditions **in order**, like if/elif.
- \`pd.cut\` with \`right=False\` makes the bins [100, 1000), which matches \`>=\`. Check the boundaries: 100 → silver, 1000 → gold.
- NaN spend: the original returns "bronze" (NaN comparisons are False), and so does \`np.select\`. \`pd.cut\` gives NaN. Decide which you want.`,
    rubric: ['Explains why apply(axis=1) is slow', 'Gives np.select or pd.cut', 'Gets boundary conditions right', 'Mentions NaN behaviour'],
    followups: ['When is apply acceptable?'],
    pitfalls: ['Using iterrows', 'Off-by-one at boundaries with pd.cut'],
  },
  {
    id: 'py-missing-values', track: 'python', diff: 2, trend: 'core', time: 7,
    formats: ['phone', 'onsite', 'take-home'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'The average changed after fillna(0)',
    prompt: 'Column `rating` has 40% missing values. `df["rating"].mean()` gives 4.2. After `df["rating"].fillna(0)`, the mean is 2.5. Which is right, and how should you handle the missing values?',
    hints: ['What does pandas mean() do with NaN?', 'Why is the rating missing?'],
    answer: `They answer different questions, and **neither is automatically right**.
- \`mean()\` **skips NaN**, so 4.2 is the average **among users who rated**.
- \`fillna(0)\` pretends non-raters gave 0 stars, which is a 0 that never happened. Check: 0.6 × 4.2 ≈ 2.5.

How to handle it:
1. **Ask why it is missing.**
   - Not shown the prompt (missing at random)? Then 4.2 is fine for raters.
   - Unhappy users skip rating (missing not at random)? Then 4.2 is **too optimistic**.
2. **Report both numbers:** the rating among raters, and the **response rate** (60%). A falling response rate is a signal by itself.
3. **For models:** add a \`rating_missing\` indicator and impute (median, or a model), or use a model that handles NaN natively, such as GBMs.
4. **Never fill with 0** unless 0 truly means "none", as in "number of purchases" for users with no orders.

Also watch other pandas defaults: \`groupby\` drops NaN keys unless \`dropna=False\`, and \`count()\` excludes NaN while \`size()\` includes it.`,
    rubric: ['Explains mean() skips NaN', 'Explains fillna(0) invents data', 'Asks about the missingness mechanism', 'Proposes reporting response rate / indicator variable', 'Knows when 0 is a valid fill'],
    followups: ['How would you test whether missingness is related to churn?'],
    pitfalls: ['Filling with 0 by default', 'Dropping 40% of rows silently'],
  },
  {
    id: 'py-big-csv', track: 'python', diff: 2, trend: 'rising', time: 8,
    formats: ['onsite', 'take-home'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'A 20 GB CSV on a 16 GB laptop',
    prompt: 'You get a 20 GB CSV of events for a take-home and your laptop has 16 GB RAM. `pd.read_csv` crashes. What do you do?',
    hints: ['Read only what you need', 'Better formats and engines', 'Chunks'],
    answer: `Options, roughly from quickest to strongest:
1. **Load less:**
   - \`usecols=[...]\`: only the columns you need
   - \`dtype={...}\`: int32/float32 instead of 64-bit, and \`category\` for repeated strings like country or event_name. This often cuts memory by 5–10×.
   - \`parse_dates\` only where needed
2. **Process in chunks:** \`for chunk in pd.read_csv(path, chunksize=1_000_000)\`. Aggregate each chunk (counts, sums), then combine. This works for sums, counts and min/max. Means need sum + count. Distinct counts need care.
3. **Use a query engine that streams from disk:**
   - **DuckDB:** \`duckdb.sql("SELECT country, COUNT(*) FROM 'events.csv' GROUP BY 1").df()\`. Fast, low memory, and plain SQL.
   - **Polars lazy:** \`pl.scan_csv(...).group_by(...).agg(...).collect()\`
4. **Convert once to Parquet** (columnar and compressed, often 5–10× smaller). Every later read is fast and column-selective.
5. Sample for exploration (for example 1% of users, not 1% of rows, so each user's history stays complete), then run the final numbers on the full data.

In the take-home write-up, say what you did and check the results: totals from chunks should equal totals from DuckDB.`,
    rubric: ['usecols and dtypes / category', 'Chunked aggregation and its limits (distinct, mean)', 'DuckDB or Polars lazy', 'Parquet conversion', 'Sampling by user', 'Verification of results'],
    followups: ['How do you count distinct users across chunks?'],
    pitfalls: ['Buying more RAM / using a bigger machine as the only answer', 'Sampling rows and breaking user histories'],
  },
  {
    id: 'py-timezones', track: 'python', diff: 2, trend: 'core', time: 7,
    formats: ['onsite', 'take-home', 'ai-allowed'], roles: ['product', 'analytics', 'ml'],
    title: 'Daily active users don\'t match the dashboard',
    prompt: 'Your pandas DAU numbers differ from the BI dashboard by 3–8% per day, but weekly totals match. Timestamps are stored in UTC. What is the likely cause, and how do you fix it?',
    hints: ['What is a "day"?', 'Daylight saving time'],
    answer: `Most likely a **time-zone mismatch in the definition of "day"**:
- pandas groups by the **UTC** date.
- The dashboard groups by the **business time zone**, say America/New_York.
- Events between midnight UTC and midnight local time fall on different days. Daily counts differ, but weekly totals mostly match, because the shift moves events between neighbouring days.

Fix:
\`\`\`python
df["ts"] = pd.to_datetime(df["ts"], utc=True)
df["local_day"] = df["ts"].dt.tz_convert("America/New_York").dt.date
dau = df.groupby("local_day")["user_id"].nunique()
\`\`\`

Watch for:
- **Daylight saving time:** use a named zone (America/New_York), never a fixed offset like UTC−5.
- **Naive timestamps:** check whether they are UTC or local. \`tz_localize\` assigns a zone, and \`tz_convert\` converts between zones. Mixing them up shifts the data twice.
- For global products, agree on one reporting zone, or use the user's local day for "user active today" metrics.`,
    rubric: ['Identifies UTC vs local day definition', 'Explains why weekly totals still match', 'Correct tz_convert code', 'Mentions DST / named zones', 'localize vs convert distinction'],
    followups: ['Which zone should a global app use for DAU?'],
    pitfalls: ['Adding a fixed −5h offset', 'Assuming naive timestamps are UTC without checking'],
  },
  {
    id: 'py-reservoir', track: 'python', diff: 3, trend: 'core', time: 10,
    formats: ['onsite'], roles: ['ml', 'product'],
    title: 'Uniform sample from a stream of unknown length',
    prompt: 'Events arrive as a stream too large to store. Write a function that keeps a uniform random sample of k events, without knowing the stream length in advance.',
    hints: ['Reservoir sampling', 'Replace an item with probability k/i'],
    answer: `**Reservoir sampling (Algorithm R):**

\`\`\`python
import random

def reservoir(stream, k, rng=None):
    rng = rng or random.Random(0)
    sample = []
    for i, x in enumerate(stream, start=1):
        if i <= k:
            sample.append(x)
        else:
            j = rng.randrange(i)        # 0 .. i-1
            if j < k:                   # happens with probability k/i
                sample[j] = x
    return sample
\`\`\`

**Why it is uniform:** item i enters with probability k/i. Each later item m replaces it with probability (k/m)·(1/k) = 1/m. So it survives to the end (n items) with
\`(k/i) · Π_{m=i+1..n} (1 − 1/m) = (k/i) · (i/n) = k/n\`
which is the same for every item.

- Memory O(k), one pass, O(n) time.
- **Test it:** sample k = 10 from range(100), 100k times. Each value should appear about 10% of the time.
- Distributed version: keep a random key per item and take the k smallest keys across workers.`,
    rubric: ['Correct algorithm (fill k, then replace with prob k/i)', 'Proof sketch that each item has probability k/n', 'O(k) memory, single pass', 'Suggests an empirical test'],
    followups: ['Weighted sampling from a stream?', 'Sample users (not events) uniformly from an event stream?'],
    pitfalls: ['Replacing with probability 1/i (only correct for k = 1)', 'Storing the stream'],
  },
  {
    id: 'py-unit-tests', track: 'python', diff: 2, trend: 'rising', time: 8,
    formats: ['onsite', 'take-home', 'ai-allowed'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Test a metric function the AI wrote',
    prompt: 'An AI assistant wrote `def conversion_rate(visits, purchases)` that returns purchases / visits per day. Before using it in your take-home, which tests would you write?',
    hints: ['Edge cases: zero, empty, mismatched input', 'A hand-computed example'],
    answer: `Write a few **small tests with known answers**, focused on the edge cases where AI code usually breaks:

\`\`\`python
def test_basic():
    assert conversion_rate([100, 200], [5, 20]) == [0.05, 0.10]

def test_zero_visits():
    # decide the contract: None (or NaN), never ZeroDivisionError or inf
    assert conversion_rate([0], [0]) == [None]

def test_empty():
    assert conversion_rate([], []) == []

def test_length_mismatch():
    import pytest
    with pytest.raises(ValueError):
        conversion_rate([1, 2], [1])

def test_rate_never_above_one():
    import random
    for _ in range(1000):
        v = random.randint(1, 1000); p = random.randint(0, v)
        assert 0 <= conversion_rate([v], [p])[0] <= 1
\`\`\`

What this checks:
- A hand-computed example.
- **Division by zero.**
- Empty input.
- Bad input.
- A **property test** that holds for any valid input.

Also check:
- integer division in other languages
- float comparison (use \`pytest.approx\`)
- whether purchases > visits should raise an error or be allowed (data errors)

In a take-home, a short \`tests/\` file shows interviewers you verify AI-written code.`,
    rubric: ['Hand-computed known-answer test', 'Zero/empty edge cases with a decided contract', 'Invalid input handling', 'Property-based check', 'Float tolerance'],
    followups: ['How would you test a pandas pipeline end to end?'],
    pitfalls: ['Testing only the happy path', 'Comparing floats with =='],
  },
];

// Python lab tasks. `tests` run after your code in the same namespace; an AssertionError = fail.
// packages: loaded by Pyodide before running (first load of pandas takes ~10 s).
export const PY_TASKS = [
  { id: 'py-t-mean-ci', diff: 1, packages: [], title: 'Mean and 95% confidence interval',
    prompt: 'Write `mean_ci(xs)` that returns `(mean, low, high)`: the sample mean and a 95% CI using the normal approximation `mean ± 1.96 · s / √n`, where `s` is the **sample** standard deviation (n − 1).',
    starter: `import math

def mean_ci(xs):
    # your code
    pass
`,
    tests: `m, lo, hi = mean_ci([2, 4, 4, 4, 5, 5, 7, 9])
assert abs(m - 5.0) < 1e-9, f"mean should be 5.0, got {m}"
s = (32/7) ** 0.5
assert abs(lo - (5 - 1.96*s/8**0.5)) < 1e-6, "low bound wrong: use the sample sd (n-1)"
assert abs(hi - (5 + 1.96*s/8**0.5)) < 1e-6, "high bound wrong"
`,
    solution: `import math

def mean_ci(xs):
    n = len(xs)
    m = sum(xs) / n
    s = math.sqrt(sum((x - m) ** 2 for x in xs) / (n - 1))
    half = 1.96 * s / math.sqrt(n)
    return m, m - half, m + half
`,
    hint: 'Sample variance divides by n − 1.' },

  { id: 'py-t-two-prop', diff: 2, packages: [], title: 'Two-proportion z-test',
    prompt: 'Write `two_prop_z(x1, n1, x2, n2)` that returns `(z, p_value)` for H0: p1 = p2, two-sided, using the **pooled** proportion. Use `math.erf` for the normal CDF: Φ(z) = 0.5·(1 + erf(z/√2)).',
    starter: `import math

def two_prop_z(x1, n1, x2, n2):
    pass
`,
    tests: `z, p = two_prop_z(200, 2000, 250, 2000)
assert abs(z - 2.5) < 0.05 or abs(z + 2.5) < 0.05, f"z should be about ±2.5, got {z}"
assert abs(p - 0.0124) < 0.002, f"p should be about 0.012, got {p}"
z0, p0 = two_prop_z(100, 1000, 100, 1000)
assert abs(z0) < 1e-9 and abs(p0 - 1) < 1e-9, "no difference -> z = 0, p = 1"
`,
    solution: `import math

def two_prop_z(x1, n1, x2, n2):
    p1, p2 = x1 / n1, x2 / n2
    p = (x1 + x2) / (n1 + n2)
    se = math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2))
    z = (p2 - p1) / se
    phi = 0.5 * (1 + math.erf(abs(z) / math.sqrt(2)))
    return z, 2 * (1 - phi)
`,
    hint: 'se = sqrt(p̂(1−p̂)(1/n1 + 1/n2)) with p̂ = (x1+x2)/(n1+n2). p = 2·(1 − Φ(|z|)).' },

  { id: 'py-t-sample-size', diff: 2, packages: [], title: 'Sample size calculator',
    prompt: 'Write `n_per_group(p_base, mde_abs, alpha=0.05, power=0.8)` returning the users per group (rounded **up** to an integer) for a two-sided test on a proportion: `n = (z_a + z_b)² · (p1(1−p1) + p2(1−p2)) / mde²`, with p2 = p_base + mde_abs. Use `statistics.NormalDist().inv_cdf`.',
    starter: `import math
from statistics import NormalDist

def n_per_group(p_base, mde_abs, alpha=0.05, power=0.8):
    pass
`,
    tests: `n = n_per_group(0.10, 0.01)
assert 14000 < n < 15500, f"expected ~14,750 per group, got {n}"
assert isinstance(n, int), "return an int (round up)"
assert n_per_group(0.10, 0.02) < n / 3, "doubling the MDE should cut n by ~4x"
`,
    solution: `import math
from statistics import NormalDist

def n_per_group(p_base, mde_abs, alpha=0.05, power=0.8):
    za = NormalDist().inv_cdf(1 - alpha / 2)
    zb = NormalDist().inv_cdf(power)
    p1, p2 = p_base, p_base + mde_abs
    n = (za + zb) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2)) / mde_abs ** 2
    return math.ceil(n)
`,
    hint: 'z for alpha/2 is inv_cdf(1 − alpha/2) ≈ 1.96; z for power 0.8 ≈ 0.84.' },

  { id: 'py-t-sessionize', diff: 2, packages: [], title: 'Sessionize events (pure Python)',
    prompt: 'Write `sessions(events, gap=30)` where `events` is a list of `(user_id, minute)` tuples in **any order**. A new session starts when a user is idle for **more than** `gap` minutes. Return a dict `user_id -> number of sessions`.',
    starter: `def sessions(events, gap=30):
    pass
`,
    tests: `ev = [("a", 0), ("a", 10), ("a", 41), ("b", 5), ("a", 71), ("a", 102), ("b", 200)]
r = sessions(ev)
assert r == {"a": 3, "b": 2}, f"expected a:3 b:2, got {r}"
assert sessions([("x", 0), ("x", 30)]) == {"x": 1}, "exactly 30 min idle is the same session"
assert sessions([]) == {}, "empty input"
`,
    solution: `from collections import defaultdict

def sessions(events, gap=30):
    by = defaultdict(list)
    for u, t in events:
        by[u].append(t)
    out = {}
    for u, ts in by.items():
        ts.sort()
        out[u] = 1 + sum(1 for a, b in zip(ts, ts[1:]) if b - a > gap)
    return out
`,
    hint: 'Group by user, sort the times, count gaps bigger than 30.' },

  { id: 'py-t-bootstrap', diff: 2, packages: [], title: 'Bootstrap a median',
    prompt: 'Write `boot_median_ci(xs, b=2000, seed=0)` that returns a 95% percentile-bootstrap CI `(low, high)` for the median. Use `random.Random(seed)` so it is reproducible, and `statistics.median`.',
    starter: `import random, statistics

def boot_median_ci(xs, b=2000, seed=0):
    pass
`,
    tests: `xs = list(range(1, 101))
lo, hi = boot_median_ci(xs)
assert 40 < lo < 50.5 < hi < 61, f"CI should surround 50.5, got {(lo, hi)}"
assert boot_median_ci(xs) == boot_median_ci(xs), "same seed -> same result"
`,
    solution: `import random, statistics

def boot_median_ci(xs, b=2000, seed=0):
    r = random.Random(seed)
    n = len(xs)
    meds = sorted(statistics.median(r.choices(xs, k=n)) for _ in range(b))
    return meds[int(0.025 * b)], meds[int(0.975 * b) - 1]
`,
    hint: 'Resample with replacement (choices with k = n), take the median each time, then the 2.5th and 97.5th percentiles.' },

  { id: 'py-t-precision-at-k', diff: 1, packages: [], title: 'Precision and recall at k',
    prompt: 'Write `prec_recall_at_k(scores, labels, k)`: rank items by score (highest first), take the top k, and return `(precision, recall)` for label 1.',
    starter: `def prec_recall_at_k(scores, labels, k):
    pass
`,
    tests: `s = [0.9, 0.8, 0.7, 0.6, 0.5, 0.4]
y = [1, 0, 1, 0, 0, 1]
p, r = prec_recall_at_k(s, y, 3)
assert abs(p - 2/3) < 1e-9 and abs(r - 2/3) < 1e-9, f"got {(p, r)}"
p, r = prec_recall_at_k(s, y, 6)
assert abs(p - 0.5) < 1e-9 and abs(r - 1) < 1e-9
`,
    solution: `def prec_recall_at_k(scores, labels, k):
    order = sorted(range(len(scores)), key=lambda i: -scores[i])[:k]
    tp = sum(labels[i] for i in order)
    return tp / k, tp / sum(labels)
`,
    hint: 'Sort indices by score descending; count positives in the top k.' },

  { id: 'py-t-auc', diff: 3, packages: [], title: 'ROC-AUC from scratch',
    prompt: 'Write `auc(scores, labels)` = probability that a random positive scores higher than a random negative (count ties as 0.5). O(n²) is fine.',
    starter: `def auc(scores, labels):
    pass
`,
    tests: `assert abs(auc([0.1, 0.4, 0.35, 0.8], [0, 0, 1, 1]) - 0.75) < 1e-9
assert abs(auc([0.5, 0.5], [0, 1]) - 0.5) < 1e-9, "ties count 0.5"
assert auc([0.9, 0.1], [1, 0]) == 1.0
`,
    solution: `def auc(scores, labels):
    pos = [s for s, y in zip(scores, labels) if y == 1]
    neg = [s for s, y in zip(scores, labels) if y == 0]
    wins = sum(1 if p > n else 0.5 if p == n else 0 for p in pos for n in neg)
    return wins / (len(pos) * len(neg))
`,
    hint: 'Compare every positive with every negative.' },

  { id: 'py-t-cuped', diff: 3, packages: [], title: 'CUPED adjustment',
    prompt: 'Write `cuped(y, x)` returning the adjusted list `y_i − θ(x_i − mean(x))` with `θ = cov(x, y) / var(x)`. Then `var_reduction(y, x)` = 1 − var(adjusted)/var(y).',
    starter: `def cuped(y, x):
    pass

def var_reduction(y, x):
    pass
`,
    tests: `x = [1, 2, 3, 4, 5, 6]
y = [2.1, 3.9, 6.2, 7.8, 10.1, 12.0]
adj = cuped(y, x)
assert abs(sum(adj)/6 - sum(y)/6) < 1e-9, "CUPED keeps the mean"
vr = var_reduction(y, x)
assert vr > 0.99, f"x and y are almost perfectly correlated, reduction should be > 99%, got {vr}"
assert abs(var_reduction([1, 2, 1, 2], [5, 5, 6, 6])) < 1e-9, "uncorrelated -> no reduction"
`,
    solution: `def _mean(a): return sum(a) / len(a)

def cuped(y, x):
    mx, my = _mean(x), _mean(y)
    cov = sum((a - mx) * (b - my) for a, b in zip(x, y))
    var = sum((a - mx) ** 2 for a in x)
    theta = cov / var
    return [b - theta * (a - mx) for a, b in zip(x, y)]

def var_reduction(y, x):
    def v(a):
        m = _mean(a); return sum((t - m) ** 2 for t in a)
    return 1 - v(cuped(y, x)) / v(y)
`,
    hint: 'θ is the regression slope of y on x. The n or n−1 factors cancel.' },

  { id: 'py-t-pandas-share', diff: 1, packages: ['pandas'], title: 'pandas: revenue share within country',
    prompt: 'Given DataFrame `df(country, category, revenue)` (already created), make `agg` with one row per (country, category), total `revenue`, and `share` = that revenue / country total.',
    starter: `import pandas as pd
df = pd.DataFrame({
    "country": ["DE", "DE", "DE", "FR", "FR"],
    "category": ["books", "books", "games", "books", "games"],
    "revenue": [10, 30, 60, 50, 50],
})
# build agg here
agg = None
`,
    tests: `got = agg.set_index(["country", "category"])["share"].to_dict()
assert abs(got[("DE", "books")] - 0.4) < 1e-9, got
assert abs(got[("FR", "games")] - 0.5) < 1e-9, got
assert len(agg) == 4, "one row per (country, category)"
`,
    solution: `import pandas as pd
df = pd.DataFrame({
    "country": ["DE", "DE", "DE", "FR", "FR"],
    "category": ["books", "books", "games", "books", "games"],
    "revenue": [10, 30, 60, 50, 50],
})
agg = df.groupby(["country", "category"], as_index=False)["revenue"].sum()
agg["share"] = agg["revenue"] / agg.groupby("country")["revenue"].transform("sum")
`,
    hint: 'groupby + sum, then groupby("country").transform("sum").' },

  { id: 'py-t-pandas-merge', diff: 2, packages: ['pandas'], ai: true, title: 'Fix the AI\'s merge',
    prompt: 'This AI-written code computes AOV per channel, but `orders` gets duplicated by the merge. Fix it so `aov` is a Series indexed by channel using **each user\'s signup channel from `users`**, and the merged frame keeps exactly one row per order.',
    starter: `import pandas as pd
users = pd.DataFrame({"user_id": [1, 2, 3], "channel": ["paid", "organic", "paid"]})
touches = pd.DataFrame({"user_id": [1, 1, 1, 2, 3, 3], "channel": ["paid", "email", "paid", "organic", "paid", "email"]})
orders = pd.DataFrame({"order_id": [10, 11, 12, 13], "user_id": [1, 1, 2, 3], "amount": [100.0, 50.0, 30.0, 20.0]})

df = orders.merge(touches, on="user_id")
aov = df.groupby("channel")["amount"].mean()
`,
    tests: `assert len(df) == len(orders), f"df has {len(df)} rows, orders has {len(orders)}: the merge duplicates orders"
assert abs(aov["paid"] - 170/3) < 1e-9, f"paid AOV should be 56.67, got {aov.get('paid')}"
assert abs(aov["organic"] - 30) < 1e-9
assert "email" not in aov.index, "use the signup channel from users, not touches"
`,
    solution: `import pandas as pd
users = pd.DataFrame({"user_id": [1, 2, 3], "channel": ["paid", "organic", "paid"]})
touches = pd.DataFrame({"user_id": [1, 1, 1, 2, 3, 3], "channel": ["paid", "email", "paid", "organic", "paid", "email"]})
orders = pd.DataFrame({"order_id": [10, 11, 12, 13], "user_id": [1, 1, 2, 3], "amount": [100.0, 50.0, 30.0, 20.0]})

df = orders.merge(users, on="user_id", how="left", validate="many_to_one")
aov = df.groupby("channel")["amount"].mean()
`,
    hint: 'Merge with users (one row per user) and add validate="many_to_one".' },

  { id: 'py-t-wilson', diff: 2, packages: [], title: 'Wilson interval for a small proportion',
    prompt: 'Write `wilson(x, n, z=1.96)` returning `(low, high)`, the Wilson score interval for a proportion:\n\n`center = (p + z²/(2n)) / (1 + z²/n)`, `half = z·√(p(1−p)/n + z²/(4n²)) / (1 + z²/n)`, with p = x/n.\n\nUnlike the normal ("Wald") interval, it never goes below 0, even for 0 successes.',
    starter: `import math

def wilson(x, n, z=1.96):
    pass
`,
    tests: `lo, hi = wilson(10, 100)
assert abs(lo - 0.0552) < 0.001 and abs(hi - 0.1744) < 0.001, f"10/100 should give about (0.055, 0.174), got {(lo, hi)}"
lo0, hi0 = wilson(0, 20)
assert lo0 > -1e-12 and abs(lo0) < 1e-9, f"0/20: low bound should be 0, got {lo0}"
assert abs(hi0 - 0.1611) < 0.001, f"0/20: high bound should be about 0.161, got {hi0}"
lo1, hi1 = wilson(20, 20)
assert abs(hi1 - 1) < 1e-9 and hi1 <= 1 + 1e-12, "20/20: high bound should be 1"
`,
    solution: `import math

def wilson(x, n, z=1.96):
    p = x / n
    denom = 1 + z * z / n
    center = (p + z * z / (2 * n)) / denom
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom
    return max(0.0, center - half), min(1.0, center + half)
`,
    hint: 'Compute p, then denom = 1 + z²/n. The interval is center ± half.' },

  { id: 'py-t-permutation', diff: 2, packages: [], title: 'Permutation test for a difference in means',
    prompt: 'Write `perm_test(a, b, n_iter=2000, seed=0)` returning a **two-sided** p-value for the difference in means. Shuffle the pooled values `n_iter` times with `random.Random(seed)`, split them into groups of the original sizes, and count how often |mean difference| is **≥** the observed one. Return `(count + 1) / (n_iter + 1)`.',
    starter: `import random

def perm_test(a, b, n_iter=2000, seed=0):
    pass
`,
    tests: `p_same = perm_test([5, 6, 7, 8], [5, 6, 7, 8])
assert p_same > 0.9, f"identical groups should give p close to 1, got {p_same}"
a = [10, 11, 12, 13, 14, 15, 16, 17]
b = [20, 21, 22, 23, 24, 25, 26, 27]
p_diff = perm_test(a, b)
assert p_diff < 0.01, f"clearly different groups should give a small p, got {p_diff}"
assert abs(p_diff - perm_test(b, a)) < 1e-12, "two-sided: swapping groups must give the same p"
assert 0 < p_diff <= 1, "p must be in (0, 1]"
`,
    solution: `import random

def perm_test(a, b, n_iter=2000, seed=0):
    rng = random.Random(seed)
    mean = lambda xs: sum(xs) / len(xs)
    obs = abs(mean(a) - mean(b))
    pooled = list(a) + list(b)
    count = 0
    for _ in range(n_iter):
        rng.shuffle(pooled)
        x, y = pooled[:len(a)], pooled[len(a):]
        if abs(mean(x) - mean(y)) >= obs - 1e-12:
            count += 1
    return (count + 1) / (n_iter + 1)
`,
    hint: 'Use abs() for two-sided, and copy the pooled list once before shuffling. Compare with a tiny tolerance (≥ obs − 1e-12) so float error doesn\'t hide exact ties.' },

  { id: 'py-t-reservoir', diff: 2, packages: [], title: 'Reservoir sampling',
    prompt: 'Write `reservoir(stream, k, rng)` that returns a uniform random sample of `k` items from an iterable of unknown length in one pass, using `rng.randrange`. If the stream has fewer than k items, return all of them.',
    starter: `import random

def reservoir(stream, k, rng):
    pass
`,
    tests: `import random
assert sorted(reservoir(range(3), 5, random.Random(1))) == [0, 1, 2], "short stream: return everything"
s = reservoir(iter(range(100)), 10, random.Random(2))
assert len(s) == 10 and len(set(s)) == 10 and all(0 <= x < 100 for x in s), "need 10 distinct items from the stream"
counts = [0] * 20
for i in range(4000):
    for x in reservoir(range(20), 5, random.Random(i)):
        counts[x] += 1
freq = [c / 4000 for c in counts]
assert max(abs(f - 0.25) for f in freq) < 0.04, f"not uniform: each item should appear about 25% of the time, got {min(freq):.2f}..{max(freq):.2f}"
`,
    solution: `import random

def reservoir(stream, k, rng):
    sample = []
    for i, x in enumerate(stream, start=1):
        if i <= k:
            sample.append(x)
        else:
            j = rng.randrange(i)
            if j < k:
                sample[j] = x
    return sample
`,
    hint: 'Keep the first k items. For item i (1-based) after that, pick j = rng.randrange(i), and replace sample[j] if j < k.' },

  { id: 'py-t-ai-welch', diff: 2, packages: [], ai: true, title: 'Fix the AI\'s Welch t statistic',
    prompt: 'An AI assistant wrote `welch_t(a, b)`. It should return the Welch t statistic `(mean_b − mean_a) / √(s²_a/n_a + s²_b/n_b)` using **sample** variances (n − 1). Its numbers are wrong. Find and fix the bugs.',
    starter: `import statistics as st

def welch_t(a, b):
    va = st.pvariance(a)
    vb = st.pvariance(b)
    se = (va / len(a) + vb / len(a)) ** 0.5
    return (st.mean(a) - st.mean(b)) / se
`,
    tests: `a = [1, 2, 3, 4, 5]
b = [2, 4, 6, 8, 10, 12, 14]
t = welch_t(a, b)
se = (2.5 / 5 + (112 / 6) / 7) ** 0.5
assert abs(t - (8 - 3) / se) < 1e-9, f"expected {(8 - 3) / se:.4f}, got {t:.4f}"
assert welch_t([1, 2, 3], [4, 5, 6]) > 0, "sign: positive when b has the larger mean"
`,
    solution: `import statistics as st

def welch_t(a, b):
    va = st.variance(a)          # sample variance (n - 1)
    vb = st.variance(b)
    se = (va / len(a) + vb / len(b)) ** 0.5
    return (st.mean(b) - st.mean(a)) / se
`,
    hint: 'Three bugs: pvariance instead of variance, len(a) used for both groups, and the sign of the difference.' },

  { id: 'py-t-pandas-funnel', diff: 1, packages: ['pandas'], title: 'pandas: funnel conversion per platform',
    prompt: '`events(user_id, platform, event)` is created for you. Make `funnel`, a DataFrame indexed by platform with columns `viewers`, `buyers` (distinct users who did `view` and `purchase`) and `conv` = buyers / viewers.',
    starter: `import pandas as pd
events = pd.DataFrame({
    "user_id":  [1, 1, 1, 2, 2, 3, 4, 4, 5],
    "platform": ["ios", "ios", "ios", "ios", "ios", "web", "web", "web", "web"],
    "event":    ["view", "view", "purchase", "view", "view", "view", "view", "purchase", "purchase"],
})
funnel = None
`,
    tests: `f = funnel
assert list(f.loc["ios", ["viewers", "buyers"]]) == [2, 1], f"ios: 2 viewers, 1 buyer; got {f.loc['ios'].to_dict()}"
assert abs(f.loc["ios", "conv"] - 0.5) < 1e-9
assert list(f.loc["web", ["viewers", "buyers"]]) == [2, 1], "web: user 5 purchased without a view, so buyers who viewed = 1"
assert abs(f.loc["web", "conv"] - 0.5) < 1e-9
`,
    solution: `import pandas as pd
events = pd.DataFrame({
    "user_id":  [1, 1, 1, 2, 2, 3, 4, 4, 5],
    "platform": ["ios", "ios", "ios", "ios", "ios", "web", "web", "web", "web"],
    "event":    ["view", "view", "purchase", "view", "view", "view", "view", "purchase", "purchase"],
})
viewed = events[events.event == "view"][["platform", "user_id"]].drop_duplicates()
bought = events[events.event == "purchase"][["platform", "user_id"]].drop_duplicates()
both = viewed.merge(bought, on=["platform", "user_id"])
funnel = pd.DataFrame({
    "viewers": viewed.groupby("platform")["user_id"].nunique(),
    "buyers": both.groupby("platform")["user_id"].nunique(),
}).fillna(0)
funnel["conv"] = funnel["buyers"] / funnel["viewers"]
`,
    hint: 'Count distinct users. A funnel step only counts users who also did the previous step: user 5 bought without viewing.' },

  { id: 'py-t-pandas-cohort', diff: 3, packages: ['pandas'], title: 'pandas: monthly cohort retention',
    prompt: '`events(user_id, date)` is created for you. Make `retention`: rows = cohort month (first month a user appears, as a `Period`), columns = months since cohort (0, 1, 2), values = share of the cohort active in that month. Column 0 must be 1.0.',
    starter: `import pandas as pd
events = pd.DataFrame({
    "user_id": [1, 1, 1, 2, 2, 3, 3, 4],
    "date": pd.to_datetime(["2026-01-05", "2026-01-20", "2026-02-03", "2026-01-15",
                            "2026-03-01", "2026-02-10", "2026-03-12", "2026-02-25"]),
})
retention = None
`,
    tests: `r = retention
jan, feb = pd.Period("2026-01", "M"), pd.Period("2026-02", "M")
assert abs(r.loc[jan, 0] - 1) < 1e-9 and abs(r.loc[feb, 0] - 1) < 1e-9, "month 0 must be 100%"
assert abs(r.loc[jan, 1] - 0.5) < 1e-9, f"Jan cohort (users 1, 2): only user 1 active in Feb -> 0.5, got {r.loc[jan, 1]}"
assert abs(r.loc[jan, 2] - 0.5) < 1e-9, "Jan cohort: user 2 active in Mar -> 0.5"
assert abs(r.loc[feb, 1] - 0.5) < 1e-9, "Feb cohort (users 3, 4): user 3 active in Mar -> 0.5"
assert pd.isna(r.loc[feb].get(2)), "Feb cohort has no month 2 yet: leave it missing, not 0"
`,
    solution: `import pandas as pd
events = pd.DataFrame({
    "user_id": [1, 1, 1, 2, 2, 3, 3, 4],
    "date": pd.to_datetime(["2026-01-05", "2026-01-20", "2026-02-03", "2026-01-15",
                            "2026-03-01", "2026-02-10", "2026-03-12", "2026-02-25"]),
})
df = events.copy()
df["month"] = df["date"].dt.to_period("M")
df["cohort"] = df.groupby("user_id")["month"].transform("min")
df["age"] = (df["month"] - df["cohort"]).apply(lambda x: x.n)
active = (df.drop_duplicates(["user_id", "month"])
            .pivot_table(index="cohort", columns="age", values="user_id", aggfunc="nunique"))
retention = active.div(active[0], axis=0)
`,
    hint: 'cohort = groupby("user_id")["month"].transform("min"). Months since cohort: subtract periods and take .n. pivot_table with nunique, then divide by column 0.' },

  { id: 'py-t-ai-dedupe', diff: 2, packages: ['pandas'], ai: true, title: 'Fix the AI\'s deduplication',
    prompt: 'The app sometimes sends the same event twice, a few milliseconds apart. The AI\'s fix uses `drop_duplicates()`, which removes nothing. Make `clean` drop an event if the **same user** sent the **same event** less than 1 second after the previous one.',
    starter: `import pandas as pd
events = pd.DataFrame({
    "user_id": [1, 1, 1, 2, 2],
    "event": ["click", "click", "click", "click", "view"],
    "ts": pd.to_datetime(["2026-01-01 10:00:00.000", "2026-01-01 10:00:00.004",
                          "2026-01-01 10:05:00.000", "2026-01-01 10:00:00.000",
                          "2026-01-01 10:00:00.002"]),
})
clean = events.drop_duplicates()
`,
    tests: `assert len(clean) == 4, f"expected 4 events after removing 1 duplicate, got {len(clean)}"
assert (clean.user_id == 1).sum() == 2, "user 1: the second click (4 ms later) is a duplicate; the click 5 minutes later is real"
assert set(clean[clean.user_id == 2].event) == {"click", "view"}, "different events are never duplicates"
`,
    solution: `import pandas as pd
events = pd.DataFrame({
    "user_id": [1, 1, 1, 2, 2],
    "event": ["click", "click", "click", "click", "view"],
    "ts": pd.to_datetime(["2026-01-01 10:00:00.000", "2026-01-01 10:00:00.004",
                          "2026-01-01 10:05:00.000", "2026-01-01 10:00:00.000",
                          "2026-01-01 10:00:00.002"]),
})
e = events.sort_values(["user_id", "event", "ts"])
gap = e.groupby(["user_id", "event"])["ts"].diff()
clean = e[~(gap < pd.Timedelta("1s"))]
`,
    hint: 'Sort, then groupby(["user_id", "event"])["ts"].diff(). Keep rows where the gap is NaT (first event) or ≥ 1 s.' },

  { id: 'py-t-ai-rolling', diff: 2, packages: ['pandas'], ai: true, title: 'Fix the AI\'s 7-day rolling average',
    prompt: '`daily` has one row per day with revenue, but **days with zero revenue are missing**. The AI used `rolling(7)` on rows, which skips the missing days. Make `avg7`, a Series indexed by **every** date from the first to the last day, with the 7-day average (missing days count as 0). Days with fewer than 7 days of history should be NaN.',
    starter: `import pandas as pd
daily = pd.DataFrame({
    "day": pd.to_datetime(["2026-01-01", "2026-01-02", "2026-01-03", "2026-01-04",
                           "2026-01-05", "2026-01-06", "2026-01-08", "2026-01-09"]),
    "revenue": [10.0] * 8,
})
avg7 = daily.set_index("day")["revenue"].rolling(7).mean()
`,
    tests: `assert len(avg7) == 9, f"Jan 1-9 is 9 days, got {len(avg7)} rows: fill the missing day"
assert pd.isna(avg7.iloc[5]), "Jan 6 has only 6 days of history: NaN"
assert abs(avg7.loc["2026-01-07"] - 60 / 7) < 1e-9, f"Jan 7: (6 x 10 + 0) / 7 = 8.571, got {avg7.loc['2026-01-07']}"
assert abs(avg7.loc["2026-01-09"] - 60 / 7) < 1e-9, "Jan 9: days 3-9 include the zero on Jan 7"
`,
    solution: `import pandas as pd
daily = pd.DataFrame({
    "day": pd.to_datetime(["2026-01-01", "2026-01-02", "2026-01-03", "2026-01-04",
                           "2026-01-05", "2026-01-06", "2026-01-08", "2026-01-09"]),
    "revenue": [10.0] * 8,
})
s = daily.set_index("day")["revenue"]
full = s.reindex(pd.date_range(s.index.min(), s.index.max(), freq="D"), fill_value=0)
avg7 = full.rolling(7).mean()
`,
    hint: 'reindex to pd.date_range(min, max, freq="D") with fill_value=0, then rolling(7).mean(). rolling("7D") alone would still skip the zero.' },
];

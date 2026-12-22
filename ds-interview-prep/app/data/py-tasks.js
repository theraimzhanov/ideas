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
];

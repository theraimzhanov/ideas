export default [
  {
    id: 'stats-pvalue', track: 'stats', diff: 1, trend: 'core', time: 5,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Explain a p-value to a product manager',
    prompt: 'Your PM asks: "The test came back with p = 0.03. So there is a 97% chance the new button is better, right?" How do you answer?',
    hints: ['What is the p-value conditioned on?', 'What would you say instead that the PM can act on?'],
    answer: `No. The p-value is **P(data this extreme or more | no real effect)**, not P(no effect | data).

- p = 0.03 means: *if the button truly did nothing*, we would see a difference at least this big about 3% of the time, by chance alone.
- It says nothing directly about the chance the button is better. That needs a prior (Bayesian view).
- It also says nothing about **how big** the effect is. A tiny, useless lift can have p = 0.001 with enough users.

What I'd tell the PM: "The result is unlikely to be pure noise. The lift is +1.8% (95% CI +0.2% to +3.4%). The low end is still positive, but small. Here is what +0.2% means in revenue." Then decide using the confidence interval and the cost of being wrong.`,
    rubric: [
      'States the correct conditional: probability of data given the null',
      'Says it is NOT the probability the hypothesis is true',
      'Separates significance from effect size / practical importance',
      'Moves the PM to a confidence interval or decision framing',
      'Uses plain language without jargon',
    ],
    followups: ['What would make you distrust p = 0.03 here? (peeking, many metrics, SRM)', 'How would a Bayesian answer the PM\'s question?'],
    pitfalls: ['Saying "97% chance the alternative is true"', 'Saying "3% chance the result is due to chance" without the conditional', 'Stopping at the definition without a recommendation'],
  },
  {
    id: 'stats-power', track: 'stats', diff: 2, trend: 'core', time: 8,
    formats: ['phone', 'onsite', 'ai-allowed'], roles: ['product', 'genai', 'analytics'],
    title: 'Size an A/B test by hand',
    prompt: 'Baseline conversion is 10%. You want to detect an absolute lift of 1 point (10% → 11%) with α = 0.05 (two-sided) and 80% power. Roughly how many users per group? Show the formula.',
    hints: ['n per group ≈ (z₁₋α/₂ + z₁₋β)² · 2σ² / δ²', 'For a proportion, σ² ≈ p(1−p)', 'z values: 1.96 and 0.84'],
    answer: `Use the normal approximation:

\`n per group ≈ (z_{1−α/2} + z_{1−β})² · 2·p(1−p) / δ²\`

- z_{0.975} = 1.96, z_{0.80} = 0.84, so (1.96 + 0.84)² = 7.84
- p(1−p) at p ≈ 0.105 (midpoint) ≈ 0.094, so 2·0.094 = 0.188
- δ = 0.01, δ² = 0.0001

n ≈ 7.84 × 0.188 / 0.0001 ≈ **14,700 per group**, about 29–30k users total.

Useful rule of thumb: **n ≈ 16·σ²/δ²** per group for α = 0.05 and 80% power (16 × 0.094 / 0.0001 ≈ 15,000).

Then turn users into **days**: if 3,000 eligible users arrive per day, that is ~10 days. Round up to full weeks (14 days) to cover weekday/weekend cycles.`,
    rubric: [
      'Writes the sample-size formula with both z terms',
      'Uses p(1−p) for the variance of a proportion',
      'Gets the right order of magnitude (~15k per group)',
      'Converts sample size into test duration',
      'Mentions full-week cycles or novelty effects',
    ],
    followups: ['How does n change if you want to detect half the lift? (×4)', 'What if the metric is revenue per user with heavy tails?', 'How would CUPED change the required n?'],
    pitfalls: ['Forgetting the 2 (two groups) in the variance term', 'Confusing absolute and relative lift (1 point vs 1%)', 'Not translating n into calendar time'],
  },
  {
    id: 'stats-bayes-test', track: 'stats', diff: 2, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Bayes: a fraud flag that is "99% accurate"',
    prompt: 'A fraud model flags transactions. 0.5% of transactions are fraud. The model catches 99% of fraud (sensitivity) and wrongly flags 2% of good transactions. If a transaction is flagged, what is the chance it is really fraud?',
    hints: ['Imagine 100,000 transactions', 'Count true flags and false flags separately'],
    answer: `Use counts (natural frequencies). Take 100,000 transactions:

- Fraud: 500 → flagged 99% = **495**
- Good: 99,500 → wrongly flagged 2% = **1,990**
- Total flagged = 2,485

P(fraud | flagged) = 495 / 2,485 ≈ **19.9%**

So about 4 out of 5 flags are false alarms, even with a "99% accurate" model. The base rate (0.5%) dominates.

Product implication: don't auto-block on this flag. Use it to send transactions to review or step-up auth, or raise the threshold and check precision at the new threshold.`,
    rubric: [
      'Sets up Bayes or natural frequencies correctly',
      'Gets ≈ 20%',
      'Explains base-rate effect in words',
      'Connects to a product decision (precision, review queue, threshold)',
    ],
    followups: ['What precision would you get if fraud were 5% instead?', 'Which metric would you report to the risk team: precision, recall or PR-AUC? Why?'],
    pitfalls: ['Answering 99%', 'Mixing up false positive rate and false discovery rate'],
  },
  {
    id: 'stats-multiple-testing', track: 'stats', diff: 2, trend: 'core', time: 7,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics', 'genai', 'ml'],
    title: '20 metrics, one is significant',
    prompt: 'A test dashboard shows 20 metrics. One of them, "shares per user", is significant at p = 0.04. Nothing else moved. The PM wants to announce a win on sharing. What do you say?',
    hints: ['If nothing really changed, how many of 20 metrics would cross p < 0.05 by chance?', 'Bonferroni vs Benjamini–Hochberg'],
    answer: `With 20 independent metrics and **no real effect at all**, the chance that at least one shows p < 0.05 is

\`1 − 0.95²⁰ ≈ 0.64\`

So one "win" out of 20 is what pure noise looks like.

How to handle it:
- **Decide the primary metric before the test.** Only the primary metric can declare a win. The others are guardrails or exploratory.
- **Correct for multiple comparisons** when several metrics matter:
  - Bonferroni: use α/20 = 0.0025. Simple, but conservative.
  - **Benjamini–Hochberg** controls the false discovery rate and is less strict. Sort the p-values and compare the k-th smallest to (k/20)·0.05.
  - With either method, p = 0.04 is not significant here.
- **Ask whether a mechanism exists.** Did the change plausibly affect sharing? If yes, treat it as a hypothesis and confirm it in a follow-up test where sharing is the primary metric.

What to tell the PM: "This looks like noise across 20 metrics. If sharing matters, let's rerun with sharing as the primary metric. That costs about 2 weeks."`,
    rubric: ['Computes or estimates the family-wise false-positive rate (~64%)', 'Distinguishes primary metric from exploratory ones', 'Names a correction (Bonferroni or BH) and applies it', 'Proposes a confirmatory follow-up test', 'Clear message to the PM'],
    followups: ['What is the difference between controlling FWER and FDR?', 'Metrics are highly correlated. Does Bonferroni get too strict?'],
    pitfalls: ['Announcing the win', 'Thinking 1 in 20 is "rare"', 'Applying corrections to guardrails you only watch for harm'],
  },
  {
    id: 'stats-coin', track: 'stats', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: '8 heads in 10 flips: is the coin fair?',
    prompt: 'A coin lands heads 8 times in 10 flips. Is it biased? Test it at α = 0.05, and say what you would do next.',
    hints: ['Binomial with n = 10, p = 0.5', 'P(X ≥ 8) = (C(10,8) + C(10,9) + C(10,10)) / 2¹⁰'],
    answer: `Under H0 (fair coin), X ~ Binomial(10, 0.5).

- P(X ≥ 8) = (C(10,8) + C(10,9) + C(10,10)) / 1024 = (45 + 10 + 1) / 1024 = 56/1024 ≈ **0.055**
- Two-sided (8 or more heads, or 8 or more tails): p ≈ 2 × 0.055 = **0.11**

So we **cannot reject** fairness at α = 0.05. "Not significant" doesn't mean the coin is fair, though. With n = 10 the test has very little power. Even a coin with P(heads) = 0.7 would often pass.

Next step: flip more. With 100 flips, 80 heads would be overwhelming evidence (z = (80 − 50)/5 = 6).

Interview tip: say the one-sided vs two-sided choice out loud and justify it. Two-sided is right unless you had a direction in mind **before** seeing the data.`,
    rubric: ['Sets up the binomial null', 'Computes 56/1024 ≈ 0.055 correctly', 'Discusses one- vs two-sided (≈ 0.11)', 'Notes low power with n = 10', 'Suggests collecting more data'],
    followups: ['How many flips to detect P(heads) = 0.6 with 80% power?', 'How would a Bayesian with a Beta(1,1) prior describe the coin after 8/10?'],
    pitfalls: ['Computing only P(X = 8)', 'Concluding "fair"', 'Picking one-sided after seeing the result'],
  },
  {
    id: 'stats-expected-rolls', track: 'stats', diff: 2, trend: 'core', time: 8,
    formats: ['phone', 'onsite'], roles: ['ml', 'product', 'genai'],
    title: 'Expected rolls until two sixes in a row',
    prompt: 'You roll a fair die repeatedly. What is the expected number of rolls until you first see a 6? And until you first see two 6s **in a row**?',
    hints: ['First part: geometric distribution', 'Second part: condition on what happens after the first 6'],
    answer: `**One 6:** the wait is geometric with p = 1/6, so E = 1/p = **6**.

**Two 6s in a row:** let E be the expected number of rolls.
- First we wait for a 6, which takes 6 rolls on average.
- Then we roll once more:
  - with probability 1/6 it is a 6, and we are done;
  - with probability 5/6 it is not, and we start over.

\`E = 6 + 1 + (5/6)·E\`  →  \`E/6 = 7\`  →  **E = 42**

Check with a quick simulation (in an AI-allowed or coding round): the mean over 100k runs is about 42.

General pattern: for k sixes in a row, E = 6 + 6² + … + 6ᵏ. For k = 2 that is 6 + 36 = 42.`,
    rubric: ['Uses geometric expectation for the first part', 'Sets up a correct recursion / first-step analysis', 'Gets 42', 'Explains steps clearly or verifies by simulation'],
    followups: ['Expected rolls until you see 6 then 5 (in that order)? (36)', 'Why is "6,5" faster than "6,6"?'],
    pitfalls: ['Answering 36 (= 1/p²)', 'Forgetting the roll spent after the first 6'],
  },
  {
    id: 'stats-ci-meaning', track: 'stats', diff: 1, trend: 'core', time: 5,
    formats: ['phone'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'What does a 95% confidence interval mean?',
    prompt: 'A report says: "Average order value rose by $1.20 (95% CI: $0.30 to $2.10)." Explain to a stakeholder what this interval means, and what it doesn\'t mean.',
    hints: ['The method vs this one interval', 'What does the interval tell you that a p-value does not?'],
    answer: `**What it means (frequentist view):** if we repeated this experiment many times and built an interval the same way each time, about 95% of those intervals would contain the true lift. The 95% describes the **method**.

**In plain words for a stakeholder:** "Our best estimate is +$1.20. Values from +$0.30 to +$2.10 fit the data well. The low end is still positive, so a real increase is likely, but it might be small."

**What it doesn't mean:**
- Strictly, it is not "95% probability that the true value is in [0.30, 2.10]". The true value is fixed. A Bayesian credible interval would let you say that.
- It is not the range where 95% of individual orders fall. That would be a prediction interval, which is much wider.

**Why it is more useful than a p-value:**
- It shows the size of the effect and the uncertainty together.
- It excludes 0, so p < 0.05.
- You can check the worst case against a business threshold. For example: "Is $0.30 enough to pay for the change?"`,
    rubric: ['Correct repeated-sampling interpretation', 'Plain-language version a stakeholder can act on', 'Names a common misreading', 'Distinguishes from prediction interval or credible interval', 'Links to decision (lower bound vs threshold)'],
    followups: ['How does the interval change if you have 4× the users? (about half as wide)'],
    pitfalls: ['Saying 95% of orders are in the range', 'Ignoring the width'],
  },
  {
    id: 'stats-simpson', track: 'stats', diff: 2, trend: 'core', time: 8,
    formats: ['onsite', 'take-home'], roles: ['product', 'analytics', 'ml', 'genai'],
    title: "Simpson's paradox in a support-team comparison",
    prompt: 'Team A resolves 273 of 350 tickets (78%), and team B resolves 289 of 350 (83%). Split by ticket type: on easy tickets A resolves 81/87 and B 234/270. On hard tickets A resolves 192/263 and B 55/80. Which team is better?',
    hints: ['Compute the rate within each ticket type', 'Who handles more hard tickets?'],
    answer: `Rates within each type:

| | Team A | Team B |
|---|---|---|
| Easy | 81/87 = **93%** | 234/270 = 87% |
| Hard | 192/263 = **73%** | 55/80 = 69% |
| Overall | 273/350 = 78% | 289/350 = **83%** |

Team A is **better on both types** but worse overall. That is **Simpson's paradox**.

Why: team A handles mostly hard tickets (263 of 350), while team B handles mostly easy ones (270 of 350). The overall rate mixes "skill" with "ticket mix". Ticket type is a **confounder**: it affects both which team gets the ticket and whether it gets resolved.

Answer: compare within strata, or report a mix-adjusted rate by applying both teams' rates to the same ticket mix. On any common mix, A wins. The overall numbers only make sense if both teams get the same kind of tickets.

In product work this shows up as, for example, conversion "dropping" because traffic shifted to a low-converting country, even though conversion rose in every country.`,
    rubric: ['Computes within-type rates correctly', 'Identifies Simpson\'s paradox and the mix difference', 'Explains ticket type as a confounder', 'Recommends stratified or mix-adjusted comparison', 'Connects to a product example'],
    followups: ['When is the aggregated number the right one to report?', 'How would you build a mix-adjusted metric?'],
    pitfalls: ['Choosing B from the overall rate', 'Not explaining the cause'],
  },
  {
    id: 'stats-regression-mean', track: 'stats', diff: 2, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics', 'genai'],
    title: 'The worst stores got coaching and improved',
    prompt: 'Last quarter, the 20 stores with the lowest sales got a coaching programme. This quarter their sales rose 12% while the other stores rose 3%. The programme manager says coaching works. Do you agree?',
    hints: ['Why were these stores selected?', 'What happens to extreme values when you measure again?'],
    answer: `Not yet. This is a classic setup for **regression to the mean**.

- Stores were chosen **because** they had an extreme low quarter. Part of a low quarter is bad luck: weather, a manager on leave, a road closure.
- Next quarter the luck averages out, so these stores tend to bounce back **even with no coaching**.
- The 12% vs 3% comparison mixes the coaching effect with that bounce.

How to get a fair answer:
1. **Best:** next time, take the bottom 40 stores and **randomly** coach 20 of them. Compare the two halves.
2. **Now, with existing data:** compare against similar stores that were *also* low last quarter but just missed the cutoff, such as ranks 21–40. This is close to a regression-discontinuity comparison.
3. Look at the history: how much do bottom-20 stores usually bounce back without any programme?

Then report the difference **above** the usual bounce-back.`,
    rubric: ['Names regression to the mean', 'Explains selection on an extreme noisy value', 'Proposes randomization within low performers', 'Offers a usable comparison with current data', 'Quantifies the "normal" bounce-back'],
    followups: ['Where else does this bias show up in product analytics? (for example, re-engaging "churned" users)'],
    pitfalls: ['Accepting the 12% vs 3% comparison', 'Comparing to all other stores'],
  },
  {
    id: 'stats-poisson', track: 'stats', diff: 2, trend: 'core', time: 7,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics', 'ml'],
    title: 'Zero signups in an hour: should we page someone?',
    prompt: 'A site averages 3 signups per hour at night. An alert fires if an hour has 0 signups. How often will it fire by chance? And how likely is an hour with 5 or more?',
    hints: ['Model signups as Poisson(λ = 3)', 'P(X = k) = e^−λ λᵏ / k!'],
    answer: `Model hourly signups as **Poisson(λ = 3)**.

- P(X = 0) = e⁻³ ≈ **0.050**. So the alert fires about once every 20 night hours **with nothing wrong**. With 8 night hours, that is about 2–3 false alarms a week.
- P(X ≥ 5) = 1 − P(0..4) = 1 − e⁻³(1 + 3 + 4.5 + 4.5 + 3.375) = 1 − 0.0498 × 16.375 ≈ **0.18**.

Better alert design:
- Alert on **2 hours in a row** at 0. Chance by noise ≈ 0.05² = 0.0025, if hours are independent.
- Or alert on a 3-hour window with ≤ 1 signup. With λ = 9 that has probability e⁻⁹(1 + 9) ≈ 0.0012.
- Or compare against the same hour last week, to handle seasonality.

Check the assumption: Poisson needs independent arrivals at a steady rate. Marketing pushes and bots break it. If the variance is much larger than the mean, use a negative binomial instead.`,
    rubric: ['Chooses Poisson with λ = 3', 'Computes P(0) ≈ 5% and P(≥5) ≈ 18%', 'Translates into false-alarm frequency', 'Proposes a better alert rule with its false-alarm rate', 'Mentions when Poisson fails (overdispersion)'],
    followups: ['How would you set a threshold for "too many" signups (bot attack)?'],
    pitfalls: ['Using a normal approximation at λ = 3', 'Not converting probabilities to alerts per week'],
  },
  {
    id: 'stats-heavy-tails', track: 'stats', diff: 3, trend: 'rising', time: 10,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'analytics', 'genai'],
    title: 'Testing revenue per user with whales',
    prompt: 'You test a new pricing page. Revenue per user is heavy-tailed: most users spend $0, and 0.1% spend over $5,000. The t-test says p = 0.30, but a Mann-Whitney test says p = 0.01. What is going on, and which do you report?',
    hints: ['The two tests compare different things', 'What does the CLT need here?'],
    answer: `The two tests answer **different questions**:
- The **t-test** compares **means**. With heavy tails, a handful of whales add huge variance, so the test has little power. The CLT does apply eventually, but convergence is slow with extreme skew.
- **Mann-Whitney** compares **ranks**, roughly "does a random treatment user tend to spend more than a random control user?". It is robust to whales but says nothing about total revenue.

So p = 0.01 vs 0.30 likely means: **more users spend a bit more, but the effect on mean revenue is noisy**. Or whales happened to land in control.

What to do and report:
1. The business metric is usually **revenue = the mean**. Keep it primary, but reduce its variance:
   - **winsorize or cap** at the 99.9th percentile, decided before the test
   - **CUPED** with pre-period spend
   - or split into conversion rate × revenue per payer
2. Bootstrap the mean difference for a CI that doesn't rely on normality.
3. Report Mann-Whitney as **supporting evidence** about the distribution, not as "revenue went up".
4. Check where the whales landed. An unlucky split can dominate the result.`,
    rubric: ['Explains that t-test tests means, Mann-Whitney tests ranks/distribution', 'Explains whales inflate variance / slow CLT', 'Keeps the business metric (mean) primary', 'Proposes capping, CUPED or decomposition', 'Bootstrap or robust CI', 'Reports honestly what each test shows'],
    followups: ['How do you choose the cap without p-hacking?', 'Can a change increase the median but reduce the mean? Example?'],
    pitfalls: ['Reporting Mann-Whitney as "revenue went up"', 'Dropping whales after seeing the data'],
  },
  {
    id: 'stats-type-errors', track: 'stats', diff: 1, trend: 'core', time: 5,
    formats: ['phone'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Type I vs Type II errors for a fraud rule',
    prompt: 'Explain Type I and Type II errors using a new rule that blocks suspicious payments. Which one is worse here, and how would you trade them off?',
    hints: ['H0: this payment is legitimate', 'What does each error cost the business?'],
    answer: `Take **H0: the payment is legitimate**.

- **Type I error (false positive):** we block a legitimate payment. Cost: a lost sale, an angry customer, maybe churn. The rate is α.
- **Type II error (false negative):** we let a fraudulent payment through. Cost: a chargeback, the loss amount plus fees. The rate is β, and power = 1 − β.

**Which is worse** depends on the cost of each:
- Suppose a blocked good customer costs about $30 of margin and lifetime value, and a missed fraud costs $200. Then you accept more false positives on **high-amount** payments and fewer on low-amount ones.
- Set the threshold to **minimize expected cost**: block if P(fraud) × $200 > (1 − P(fraud)) × $30, which means P(fraud) > 0.13.

There are also options between block and approve, such as step-up verification. They reduce the cost of a false positive, so more payments can be flagged.

Key point: you can't reduce both errors at once with the same data. Moving the threshold trades one for the other. Only better features or more data shift the whole curve.`,
    rubric: ['Defines both errors correctly in context', 'Links to α, β and power', 'Assigns business costs to each', 'Derives a cost-based threshold', 'Notes the trade-off and how to improve both'],
    followups: ['How does the threshold change for a $5 payment vs a $2,000 payment?'],
    pitfalls: ['Swapping the definitions', 'Saying one error is always worse'],
  },
];

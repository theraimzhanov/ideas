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
];

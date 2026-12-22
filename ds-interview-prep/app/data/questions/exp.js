export default [
  {
    id: 'exp-srm', track: 'exp', diff: 2, trend: 'rising', time: 8,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'genai', 'analytics'],
    title: 'The 50/50 test has 50.8% vs 49.2% of users',
    prompt: 'An A/B test was set to a 50/50 split. After a week: control 101,600 users, treatment 98,400. The treatment shows +4% on purchases. Your PM wants to ship. What do you do?',
    hints: ['Is a 50.8/49.2 split plausible by chance with 200k users?', 'Chi-square goodness-of-fit with 1 degree of freedom', 'Which users might be missing from treatment?'],
    answer: `This is a **sample ratio mismatch (SRM)**. Check it before reading any metric.

- Expected 100,000 each. χ² = (1,600² + 1,600²) / 100,000 = **51.2**, p ≈ 10⁻¹². This is not chance.
- With SRM, the groups are no longer comparable. The +4% can't be trusted, in either direction.

Find the cause. Common ones:
- Treatment crashes or loads slowly, so some users never log an exposure (often the worst-off users are the ones missing).
- Bot filtering or redirects that touch one arm only.
- Assignment by a key that changes mid-test (cookies vs user ids).
- Exposure logged only after a page element renders.

Then slice SRM by browser, platform, country and day to find where it starts.

**Decision:** don't ship on this data. Fix the logging or assignment and rerun. If the cause is "treatment crashes for some users", that is a product bug, and the honest result may be negative.`,
    rubric: [
      'Names SRM and checks it before metrics',
      'Runs or describes a chi-square test and concludes it is not chance',
      'Explains why SRM biases the result (selection into arms)',
      'Lists concrete causes and how to slice to find them',
      'Clear recommendation: do not ship, fix and rerun',
    ],
    followups: ['SRM appears only on Android, from day 3. What happened?', 'Can you "correct" for SRM by reweighting? Why is that risky?'],
    pitfalls: ['Reading the +4% anyway', 'Thinking a 0.8% gap is small, so fine', 'Recommending ship with a caveat'],
  },
  {
    id: 'exp-peeking', track: 'exp', diff: 2, trend: 'rising', time: 7,
    formats: ['phone', 'onsite'], roles: ['product', 'genai', 'analytics'],
    title: 'Peeking every day until p < 0.05',
    prompt: 'A team checks their test dashboard every day and stops the test the first day p < 0.05. Why is this a problem, and what should they do instead?',
    hints: ['Each look is another chance for a false positive', 'What test designs allow looking?'],
    answer: `Each daily look is another chance to cross 0.05 by luck. With 14 looks, the real false-positive rate is about **20–30%**, not 5%. The p-value only means 5% if you look once, at a sample size fixed in advance.

Options:
1. **Fix the duration** from a power calculation and read the result once. Use the dashboard only for guardrails and bugs.
2. **Sequential testing** that is built for peeking:
   - group-sequential designs with alpha spending (O'Brien–Fleming), which plan a few looks
   - always-valid p-values / mSPRT, which allow continuous monitoring
   Many experiment platforms ship these.
3. **Bayesian** monitoring with a decision rule, such as expected loss below a threshold. Be honest that it has its own frequentist error rates.

Also say the cost: sequential tests are a bit less powerful at the final sample size. That is the price of being allowed to stop early.`,
    rubric: [
      'Explains inflation of false positives from multiple looks',
      'Gives an order of magnitude for the inflation',
      'Proposes fixed horizon OR a named sequential method',
      'Mentions the power trade-off of sequential tests',
    ],
    followups: ['Leadership wants to stop early for big wins and big losses. Design that.', 'Is it OK to stop early for a guardrail breach (crash rate up)? Why?'],
    pitfalls: ['Saying peeking is fine with more data', 'Only saying "don\'t peek" with no alternative'],
  },
  {
    id: 'exp-cuped', track: 'exp', diff: 3, trend: 'rising', time: 8,
    formats: ['onsite'], roles: ['product', 'genai'],
    title: 'What is CUPED and when does it help?',
    prompt: 'Your tests on "minutes watched per user" take 6 weeks to reach power. Someone suggests CUPED. Explain how it works, when it helps, and what can go wrong.',
    hints: ['Use a pre-experiment covariate', 'Y_adj = Y − θ(X − mean X)', 'Variance drops by a factor of (1 − ρ²)'],
    answer: `**CUPED** (Controlled-experiment Using Pre-Experiment Data) reduces variance by adjusting each user's metric with a covariate measured **before** the test started. Usually that covariate is the same metric in the pre-period.

- \`Y_cuped = Y − θ·(X − mean(X))\`, with \`θ = cov(X, Y) / var(X)\` (pooled across both arms)
- X is fixed before assignment, so it is independent of treatment. The estimate stays **unbiased**.
- Variance shrinks by a factor of **(1 − ρ²)**, where ρ = corr(X, Y). If ρ = 0.7, variance falls 49%, so you need about half the users or half the time.

When it helps: sticky metrics such as minutes watched, sessions or revenue, for **returning users** with pre-period history.

What can go wrong:
- New users have no pre-period X. Fill it with 0 or the mean and add a "has history" indicator, or use another covariate.
- The covariate must be pre-treatment. A covariate measured during the test can be affected by the treatment and biases the result.
- It does not fix SRM, novelty effects or a wrong metric.`,
    rubric: [
      'Uses a pre-experiment covariate and gives the adjustment formula',
      'Explains why it stays unbiased (pre-treatment)',
      'States variance reduction 1 − ρ²',
      'Names when it helps (correlated, returning users)',
      'Names a failure mode (new users, in-test covariate)',
    ],
    followups: ['How is CUPED related to regression adjustment / ANCOVA?', 'Could you use an ML prediction as the covariate (CUPAC)? Any risks?'],
    pitfalls: ['Using a covariate measured after assignment', 'Claiming CUPED changes the effect size'],
  },
];

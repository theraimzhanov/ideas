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
  {
    id: 'exp-design-metrics', track: 'exp', diff: 2, trend: 'core', time: 12,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics', 'genai'],
    title: 'Design the test for a new onboarding flow',
    prompt: 'A music app redesigned onboarding: 3 screens instead of 5, with taste picks first. Design the A/B test: unit, metrics, duration and decision rule.',
    hints: ['Who is eligible?', 'Primary vs guardrail metrics', 'What is the decision rule, written before the test?'],
    answer: `**Hypothesis:** a shorter flow with taste picks first raises the share of new users who reach their first good listening session, and so improves early retention.

**Unit and eligibility:** new installs, randomized by **device or user id at the first app open**. Existing users never see onboarding, so including them would dilute the effect.

**Metrics:**
- **Primary:** D7 retention (active on day 7), or "listened ≥ 30 min in week 1" if retention is too slow to move. One primary metric only.
- **Secondary (the mechanism):** onboarding completion rate, time to first play, number of taste picks, saves in week 1.
- **Guardrails:** crash rate, onboarding drop-off on the first screen, notification opt-in rate (in case the new flow skips it), subscription trial starts.

**Sizing:** say baseline D7 = 30% and MDE = +1.5 points absolute. n ≈ 16·p(1−p)/δ² = 16 × 0.21 / 0.000225 ≈ **15,000 per arm**. Translate that into days of installs, then add 7 days so every user has a full day-7 window.

**Decision rule (written down first):** ship if D7 is significantly up and no guardrail drops by more than its threshold. If D7 is flat but completion is up, it is not a win. Iterate.

**Watch for:**
- SRM (sample ratio mismatch) on the first-open logging
- novelty effects, which matter less for new users
- iOS and Android effects that differ`,
    rubric: ['Clear hypothesis', 'Correct unit and eligibility (new users only)', 'One primary metric with time window', 'Mechanism metrics and guardrails', 'Rough sample size and duration', 'Decision rule stated before the test'],
    followups: ['D7 is +1 point but notification opt-in is −4 points. What do you do?', 'Why not randomize by session?'],
    pitfalls: ['Including existing users', 'Five "primary" metrics', 'No decision rule'],
  },
  {
    id: 'exp-network-effects', track: 'exp', diff: 3, trend: 'rising', time: 12,
    formats: ['onsite'], roles: ['product', 'analytics', 'genai'],
    title: 'Testing a ride-hailing pricing change',
    prompt: 'You want to test a new surge-pricing algorithm in a ride-hailing app. Why is a normal user-level A/B test misleading here, and how would you design it instead?',
    hints: ['Treatment and control riders share the same drivers', 'Randomize something bigger than a user'],
    answer: `**Why user-level A/B fails: interference** (the no-interference assumption, SUTVA, is broken).
- Treatment and control riders compete for the **same drivers**.
- If treatment riders see lower prices, they request more and take drivers away from control riders. Control looks worse, and treatment looks better than it would at full launch.
- At 100% rollout, the gain partly disappears. The test **overstates** the effect, and can even flip its sign.

**Better designs:**
1. **Switchback tests:** randomize **time windows within a city** (for example, 30–60 minute blocks), switching the whole market between old and new. Use windows long enough for the market to settle, and analyse with cluster-robust errors by window. Account for carryover (a burn-in period at the start of each window).
2. **Geo / market randomization:** randomize whole cities or zones. Interference is small, but there are few units, so power is low. Use matched pairs and synthetic control.
3. **Two-sided checks:** measure both sides. Riders: conversion, wait time, cancels. Drivers: earnings per hour, utilization.

**Metrics:** completed trips per market-hour, rider wait time, driver earnings, and gross bookings. Look at total market welfare, not just one side.`,
    rubric: ['Explains interference / SUTVA violation via shared supply', 'Explains direction of bias at launch', 'Proposes switchback with window design and carryover', 'Mentions geo randomization and its power trade-off', 'Two-sided metrics'],
    followups: ['How long should a switchback window be?', 'Where else do network effects break A/B tests? (social features, marketplaces, ads auctions)'],
    pitfalls: ['Ignoring interference', 'Switchback windows too short to reach equilibrium'],
  },
  {
    id: 'exp-novelty', track: 'exp', diff: 2, trend: 'core', time: 7,
    formats: ['phone', 'onsite'], roles: ['product', 'genai', 'analytics'],
    title: 'The effect is shrinking every day',
    prompt: 'A redesigned home screen showed +6% clicks in week 1, +3% in week 2 and +1% in week 3. What is happening, and what do you recommend?',
    hints: ['Novelty effect', 'Split by new vs existing users', 'Look at days since first exposure'],
    answer: `This looks like a **novelty effect**: existing users click on something new out of curiosity, and the effect fades as they get used to it. The opposite is a **primacy effect**, where users first resist a change and later adapt, so the effect grows over time.

How to confirm:
- **Plot the effect by days since first exposure**, not by calendar day. If novelty is the cause, the lift decays with exposure age for every cohort.
- **Split new vs existing users.** New users have no old habit to compare against. Their lift is closer to the long-run effect.
- Check the mechanism metrics too. Are the extra clicks turning into plays or purchases?

What to do:
- Decide on the **steady-state effect**: the most recent week, the new-user effect, or a fitted decay curve. If that is ~+1% and the change costs little, it may still be worth shipping, but report +1%, not +6%.
- Keep a **holdout** (say 5%) for a few more weeks if the decision is big.
- For future tests, plan for 2+ weeks for UI changes that existing users will notice.`,
    rubric: ['Names novelty (and primacy) effects', 'Proposes analysis by days since exposure', 'Uses new vs existing user split', 'Estimates steady-state effect honestly', 'Recommends longer test or holdout'],
    followups: ['The effect grows over time instead. What could that be?'],
    pitfalls: ['Reporting week 1 lift', 'Averaging all 3 weeks as the long-run effect'],
  },
  {
    id: 'exp-ratio-metric', track: 'exp', diff: 3, trend: 'rising', time: 10,
    formats: ['onsite', 'ai-allowed'], roles: ['product', 'analytics', 'genai'],
    title: 'Click-through rate when you randomize by user',
    prompt: 'You randomize by user, and your metric is CTR = total clicks / total page views in each arm. A colleague runs a two-proportion z-test treating every page view as independent. What is wrong, and how should you compute the variance?',
    hints: ['Unit of randomization vs unit of analysis', 'Page views from the same user are correlated', 'Delta method or bootstrap by user'],
    answer: `**Problem: unit of analysis ≠ unit of randomization.**
- Users were randomized, but the test treats each **page view** as independent.
- Page views from the same user are correlated: heavy users click a lot, or never.
- So the real variance is **larger** than the z-test assumes. The p-value is too small and there are too many false positives. Teams often see A/A tests "fail" far more than 5% of the time with this method.

**Correct approaches:**
1. **Delta method** for a ratio of means. With per-user clicks X and views Y, CTR = mean(X)/mean(Y), and
   \`Var(X̄/Ȳ) ≈ (1/n)·[ Var(X)/μ_Y² − 2·μ_X·Cov(X,Y)/μ_Y³ + μ_X²·Var(Y)/μ_Y⁴ ]\`
   computed from **per-user** totals.
2. **Bootstrap by user:** resample users, not page views, and recompute CTR each time.
3. Or change the metric to **per-user CTR averaged over users**. This is a different estimand that weights users equally. Say which one you mean.

**Sanity check:** run an A/A test. With the correct variance, about 5% of A/A comparisons should be significant.`,
    rubric: ['Identifies the mismatch between randomization and analysis units', 'Explains within-user correlation → underestimated variance', 'Gives delta method (formula or idea) using per-user aggregates', 'Mentions bootstrap over users', 'Distinguishes ratio-of-sums vs mean-of-ratios', 'Suggests A/A validation'],
    followups: ['When would you prefer the mean of per-user CTR?'],
    pitfalls: ['Treating page views as independent', 'Bootstrapping page views'],
  },
  {
    id: 'exp-low-traffic', track: 'exp', diff: 2, trend: 'core', time: 8,
    formats: ['onsite'], roles: ['product', 'analytics'],
    title: 'Not enough traffic for the test',
    prompt: 'Your B2B product gets 2,000 new trials a month. Baseline trial→paid conversion is 8%. The team wants to detect a +1 point lift in 4 weeks. Is that possible? What are your options?',
    hints: ['Compute n per arm for 8% → 9%', 'Ways to reduce variance or raise the effect'],
    answer: `**Size it:** n per arm ≈ 16·p(1−p)/δ² = 16 × 0.08 × 0.92 / 0.01² ≈ **11,800 per arm**, about 23,600 trials in total. At 2,000 a month, that is **about a year**. A 4-week test can't detect +1 point.

**Options, roughly in order:**
1. **Accept a bigger MDE.** In 4 weeks you have about 1,000 per arm, which detects only about ±3.4 points (√(16 × 0.0736 / 1000) ≈ 0.034). Is a change that big plausible?
2. **A more sensitive metric that comes earlier:** "activated in trial" (completed setup, invited a teammate). If it has a higher base rate and is strongly linked to paying, it gives more power, and you can validate the link with past data.
3. **Variance reduction:** CUPED with firmographics or pre-trial engagement, and stratified randomization by company size.
4. **A bigger change:** test a bold version first. If the bold version does nothing, smaller tweaks won't either.
5. **Without a test:** qualitative research, plus a staged rollout with a before/after comparison against a holdout. Be clear about the weaker evidence.
6. Or decide by **expected value**: if the change is cheap and unlikely to hurt, ship it and monitor.`,
    rubric: ['Computes required n (~12k per arm) and duration (~1 year)', 'States the achievable MDE in 4 weeks', 'Suggests a proxy metric and validating it', 'Variance reduction options', 'Non-experimental or decision-theoretic fallback'],
    followups: ['How do you validate that "activated" is a good proxy for paying?'],
    pitfalls: ['Running the 4-week test anyway and calling flat "no effect"', 'Using a proxy without checking it predicts the outcome'],
  },
  {
    id: 'exp-many-variants', track: 'exp', diff: 2, trend: 'core', time: 7,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics', 'genai'],
    title: 'Four new variants against control',
    prompt: 'Marketing wants to test 4 new headlines against the current one, all at once. What changes compared with a simple A/B test?',
    hints: ['How many comparisons?', 'Traffic per arm', 'Winner\'s curse'],
    answer: `1. **More comparisons → more false positives.** With 4 variants vs control at α = 0.05, the chance at least one looks significant by luck is 1 − 0.95⁴ ≈ **19%**. Use Bonferroni (α = 0.0125 per comparison) or Holm, or Dunnett's test for comparisons against a shared control.
2. **Less traffic per arm.** With 5 arms each gets 20% instead of 50%, so the test takes about 2.5× longer for the same power. Correction for multiple comparisons makes it even longer.
3. **Winner's curse:** the variant with the biggest observed lift is probably **overestimated**, because we picked it *because* it was high. Expect a smaller effect after launch. Either confirm with a follow-up A/B test, or shrink the estimates (Bayesian / empirical Bayes).
4. **Alternative:** a **multi-armed bandit** (Thompson sampling) moves traffic to better headlines during the test. It is good when you want to *earn* during the test, such as for a short campaign. It is worse when you need a clean effect estimate.

Recommendation: drop clearly weak ideas before the test, run 2–3 variants with corrections, then confirm the winner.`,
    rubric: ['Family-wise error rate (~19%) and a correction', 'Traffic split and duration impact', 'Winner\'s curse and follow-up/shrinkage', 'Bandits as an option with trade-off'],
    followups: ['When is a bandit the wrong tool?'],
    pitfalls: ['Picking the max without correction', 'Reporting the winner\'s lift as the expected impact'],
  },
  {
    id: 'exp-flat-result', track: 'exp', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics', 'genai'],
    title: '"The test was not significant, so the feature does nothing"',
    prompt: 'A test ended with conversion +0.4% (95% CI −1.1% to +1.9%), p = 0.6. The PM says: "So the feature has no effect, let\'s remove it." Respond.',
    hints: ['Absence of evidence ≠ evidence of absence', 'Look at the interval, not the p-value'],
    answer: `"Not significant" means **we couldn't tell**. It does not prove there is no effect.

- The CI runs from **−1.1% to +1.9%**. Effects as large as +1.9% are still consistent with the data, and so are small harms.
- Was the test powered for an effect we care about? If the MDE was ±2%, this test could never see +1%.

How to decide:
1. **Compare the CI with the effect that matters.** If anything below +2% wouldn't pay for maintaining the feature, the whole CI is below that threshold. Removing it is reasonable, but for *that* reason.
2. **To claim "no meaningful effect"**, use an **equivalence test (TOST)** with a pre-set margin, say ±1%. Here the CI goes beyond ±1%, so we **cannot** claim equivalence.
3. **Consider other value:** does the feature serve a segment, help retention, or carry strategic weight that conversion doesn't capture?

What to tell the PM: "We can't rule out effects from −1% to +2%. If +2% wouldn't change our decision, removing it is fine. If we need to know, we need a test about 4× bigger to halve that interval."`,
    rubric: ['States that non-significance ≠ no effect', 'Reads the confidence interval', 'Checks power / MDE', 'Mentions equivalence testing', 'Ties the decision to a practical threshold'],
    followups: ['How many more users to halve the CI width? (4×)'],
    pitfalls: ['Agreeing that the effect is zero', 'Only quoting p = 0.6'],
  },
  {
    id: 'exp-segments', track: 'exp', diff: 2, trend: 'core', time: 8,
    formats: ['onsite', 'take-home'], roles: ['product', 'analytics', 'genai'],
    title: 'Overall flat, but iOS users in Brazil are +9%',
    prompt: 'The overall result is flat. After slicing by 6 platforms × 15 countries, you find "iOS in Brazil: +9%, p = 0.01". Should you ship to that segment?',
    hints: ['How many slices did you look at?', 'How big is the segment?', 'Pre-registered or found afterwards?'],
    answer: `Probably not on this evidence alone. This is **p-hacking through slicing**, or the "garden of forking paths".

- 6 × 15 = **90 segments**. At α = 0.05 you'd expect about **4–5 "significant" segments by pure chance**.
- Small segments have wide CIs, so random +9% swings are normal.
- The segment was found **after** looking. That is the opposite of a pre-registered hypothesis.

What to do:
1. **Correct for the number of slices** (Benjamini–Hochberg over 90). Is the result still significant? Usually not.
2. **Look for a mechanism.** Is there a reason the change would help iOS users in Brazil, such as a payment method or a translation fix? Without one, assume noise.
3. Check **heterogeneity more carefully:** a model with treatment × segment interactions, with shrinkage, or a test of whether the effect varies at all across segments.
4. **Confirm:** run a new test targeted at that segment, with the segment as the pre-registered hypothesis.

Pre-register a few segments you expect to differ, such as new vs existing users or platform. Treat everything else as ideas for the next test.`,
    rubric: ['Counts the comparisons and expected false positives', 'Notes small-segment noise', 'Applies a correction', 'Looks for a mechanism', 'Proposes a confirmatory test', 'Recommends pre-registering segments'],
    followups: ['When is segment-level shipping legitimate?'],
    pitfalls: ['Shipping to the segment', 'Reporting the segment lift as a finding without correction'],
  },
  {
    id: 'exp-long-term-holdout', track: 'exp', diff: 2, trend: 'rising', time: 8,
    formats: ['onsite'], roles: ['product', 'genai', 'analytics'],
    title: 'Why keep a long-term holdout?',
    prompt: 'Your team ships about 30 winning experiments per quarter, each showing +0.5% to +2% engagement. But quarterly engagement is flat. Explain how that can happen and how a long-term holdout helps.',
    hints: ['Do test results add up?', 'Winner\'s curse, novelty, interactions', 'A small group that gets none of the changes'],
    answer: `Many small "wins" may not add up:
- **Winner's curse:** shipped tests are the ones that looked best, so their lifts are overestimated.
- **Novelty effects** fade after the 2-week test.
- **Interactions / cannibalization:** two features that each add +1% may compete for the same attention.
- **Seasonality and external trends** can hide real gains in the topline.
- Some lifts are **false positives**, especially when teams peek or slice.

**Long-term holdout:** keep a small random group (say 1–5% of users) that does **not** get any of the quarter's launches. After 3–6 months, compare it with everyone else:
- It measures the **total, cumulative, long-run** effect of all launches.
- It shows whether the sum of test lifts matches reality. Teams often find the real total is much smaller than the sum of the test lifts.
- It catches slow effects, such as more notifications raising engagement now but churn later.

Costs: those users miss improvements, the holdout needs engineering support, and it must be refreshed. Use it for the big areas of the product.`,
    rubric: ['Explains why lifts don\'t sum (winner\'s curse, novelty, interactions)', 'Defines a holdout correctly', 'Explains what it measures (cumulative, long-run)', 'Mentions costs and practical size/duration'],
    followups: ['How large should the holdout be to detect a 2% cumulative effect?'],
    pitfalls: ['Assuming test lifts add linearly'],
  },
];

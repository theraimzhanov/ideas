export default [
  {
    id: 'causal-did', track: 'causal', diff: 2, trend: 'rising', time: 10,
    formats: ['onsite', 'take-home'], roles: ['product', 'analytics'],
    title: 'A feature launched in one country only',
    prompt: 'A new checkout flow launched in Germany on 1 March. It was not randomized. Other EU countries didn\'t get it. How do you estimate its effect on conversion?',
    hints: ['Compare the change in Germany with the change in similar countries', 'What assumption makes this valid, and how do you check it?'],
    answer: `Use **difference-in-differences (DiD)**:

\`effect = (DE_after − DE_before) − (Control_after − Control_before)\`

In practice, a regression: \`conv ~ treated + post + treated×post + week FE\`. The interaction coefficient is the effect. Cluster standard errors by country, or else use a method suited to few clusters.

The key assumption is **parallel trends**: without the launch, Germany would have moved like the controls.

How to check it:
- Plot weekly conversion for DE and the controls for 8–12 weeks before launch. Do the lines move together?
- Event-study plot: leads should be ≈ 0, and the effect shows up after launch.
- Placebo test: pretend the launch was in January. The "effect" should be ≈ 0.

Threats:
- Something else happened in Germany in March (a holiday, a marketing push, a payment-provider change).
- Spillovers into the control countries.
- Only one treated unit, so inference is weak.

With weak parallel trends or one treated unit, use **synthetic control**: a weighted mix of countries that tracks Germany before launch.`,
    rubric: [
      'Proposes DiD with the formula or regression form',
      'States parallel trends assumption',
      'Gives at least one way to check it (pre-trend plot, placebo, event study)',
      'Names confounders specific to the setting',
      'Mentions synthetic control or few-cluster inference as a refinement',
    ],
    followups: ['Pre-trends are clearly not parallel. Now what?', 'How do you pick the control countries for synthetic control?'],
    pitfalls: ['Just comparing before vs after in Germany', 'Not stating or testing the assumption'],
  },
  {
    id: 'causal-confounding', track: 'causal', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: '"Users who use feature X retain 2× better"',
    prompt: 'A dashboard shows users who used the Playlists feature have 2× higher 90-day retention. Marketing wants to push everyone to create a playlist. What do you say?',
    hints: ['Who chooses to use playlists?', 'How could you get a causal answer?'],
    answer: `This is **correlation with self-selection**. Engaged users both make playlists and retain. Pushing everyone into playlists won't make them more engaged.

Ways to get closer to causal:
1. **Experiment (best):** randomize a prompt or onboarding nudge that pushes people to create a playlist. Measure retention for everyone *assigned*, by intent-to-treat. Use the nudge as an instrument to estimate the effect for users who complied.
2. **Observational, if you can't test:**
   - Match on pre-period engagement (sessions, days active in week 1) with propensity scores, then compare.
   - Look at the timing within a user: does activity change after their first playlist?
   - Say clearly that unobserved confounders remain.

Expect the true effect to be **much smaller** than 2×. Set expectations before marketing spends money.`,
    rubric: [
      'Identifies selection bias / confounding by engagement',
      'Proposes a randomized nudge (encouragement design)',
      'Mentions intent-to-treat or IV for compliers',
      'Offers an observational fallback with its limits',
    ],
    followups: ['The nudge raised playlist creation by 10 points and retention by 0.5 points. What is the effect per playlist creator?'],
    pitfalls: ['Accepting the 2× as causal', 'Saying "correlation is not causation" with no plan'],
  },
  {
    id: 'causal-rdd', track: 'causal', diff: 3, trend: 'rising', time: 8,
    formats: ['onsite', 'take-home'], roles: ['product', 'analytics'],
    title: 'Free shipping above $50',
    prompt: 'Orders of $50 or more get free shipping. You want to know if free shipping makes customers come back more often. You can\'t run an experiment. What do you do?',
    hints: ['Compare customers just above and just below $50', 'What could break this comparison?'],
    answer: `Use a **regression discontinuity design (RDD)**. Customers with orders of $48–$49.99 are probably very similar to those with $50–$52, except that the second group got free shipping.

- Fit the outcome (repeat purchase within 60 days) against order value on each side of $50, with a local linear fit in a bandwidth. The jump at $50 is the effect.
- Check robustness to bandwidth and polynomial choice.

Validity checks:
- **Manipulation / bunching:** people add items to reach $50, so there is a pile-up just above the cutoff (McCrary density test). That is very likely here! The people who top up differ from those who don't. Options:
  - a "donut" RDD that drops orders very close to $50
  - an outcome that uses the original cart value, if it was logged
- **Covariate balance:** past purchase count, tenure and region should be smooth across $50.

What it estimates: the effect **at the cutoff** (customers with ~$50 orders), not for all customers.`,
    rubric: [
      'Proposes RDD at the $50 threshold',
      'Describes local fit and bandwidth',
      'Raises manipulation/bunching and a test for it',
      'Checks covariate balance',
      'States the estimate is local to the cutoff',
    ],
    followups: ['How would you design an experiment instead, if the business allowed one?'],
    pitfalls: ['Comparing all free-shipping vs all paid-shipping orders', 'Ignoring bunching'],
  },
  {
    id: 'causal-synthetic-control', track: 'causal', diff: 3, trend: 'rising', time: 12,
    formats: ['onsite', 'take-home'], roles: ['product', 'analytics'],
    title: 'Synthetic control for a city-wide launch',
    prompt: 'Your delivery app launched a loyalty programme in Bishkek only. You have weekly orders for Bishkek and 25 other cities over 2 years. How do you build a synthetic control, and how do you know whether the estimated effect is real?',
    hints: ['A weighted mix of other cities that tracks Bishkek before launch', 'Placebo tests: pretend each control city was treated'],
    answer: `**Idea:** build a "synthetic Bishkek" as a **weighted average of the other cities** that matches Bishkek's orders before the launch. After the launch, the gap between real and synthetic Bishkek is the effect.

**Steps:**
1. Choose donor cities that were **not** affected (no launch, no spillover) and are similar in size and market.
2. Find weights **w ≥ 0 that sum to 1**, minimising the pre-period error between Bishkek and Σ wᵢ·cityᵢ. Use weekly orders and predictors such as population and order frequency.
3. Check the **pre-period fit**. If synthetic Bishkek can't track Bishkek before the launch, don't trust the gap after it.
4. **Effect** = actual − synthetic, week by week after the launch.

**Is it real? Use placebo (permutation) inference:**
- Re-run the method pretending each of the 25 donor cities was treated.
- If Bishkek's post/pre error ratio is the largest of 26, the "p-value" is 1/26 ≈ 0.04.
- Also run an **in-time placebo**: a fake launch date a year earlier should show no gap.

**Limits:**
- Only one treated unit, so inference is coarse.
- A shock that hits only Bishkek at the same time (a competitor exit, a festival) is indistinguishable from the effect.
- The weights can be dominated by one or two cities.`,
    rubric: ['Explains weighted donor pool idea', 'Weights non-negative and fit on pre-period', 'Checks pre-period fit quality', 'Placebo-in-space inference (rank among donors)', 'Placebo-in-time check', 'States limitations (one unit, concurrent shocks)'],
    followups: ['How is this different from DiD?', 'What if the loyalty programme also pulled orders from a nearby city?'],
    pitfalls: ['Allowing negative weights / extrapolation without saying so', 'Skipping placebo tests'],
  },
  {
    id: 'causal-iv-encouragement', track: 'causal', diff: 3, trend: 'rising', time: 10,
    formats: ['onsite'], roles: ['product', 'analytics', 'ml'],
    title: 'Random email nudges as an instrument',
    prompt: 'You can\'t force users to use the Budget tool, but you randomly sent half of users an email about it. Usage went from 20% (no email) to 35% (email). 30-day spend went from $40.00 to $41.20. What is the effect of using the Budget tool on spend, and what assumptions does that need?',
    hints: ['Intent-to-treat effect vs effect of actually using it', 'Wald estimator = ITT on outcome / ITT on usage'],
    answer: `**ITT (intent-to-treat):** the email raised spend by **$1.20** per user. This is clean, because the email was random.

**Effect of using the tool (IV / Wald estimator):**
\`LATE = (41.20 − 40.00) / (0.35 − 0.20) = 1.20 / 0.15 = $8.00\`

So for **compliers**, users who use the tool *because* of the email, using it raises spend by about **$8 per user**.

**Assumptions:**
1. **Relevance:** the email changes usage (15 points, clearly yes).
2. **Exclusion restriction:** the email affects spend **only through** tool usage. This is the risky one! The email might also remind users the app exists and raise spend directly. That would inflate the $8.
3. **Independence:** the email was randomized, so this holds.
4. **Monotonicity:** no one is put off using the tool by the email ("defiers").

**Interpretation:** $8 is the effect for compliers, not for users who would always or never use the tool. Report the ITT as well. It is the effect of *the email programme*, which is what you can actually launch.`,
    rubric: ['Computes ITT = $1.20', 'Computes LATE = $8 via Wald', 'Lists relevance, exclusion, independence, monotonicity', 'Flags exclusion restriction risk specifically', 'Says LATE applies to compliers; reports ITT too'],
    followups: ['How would you test or reduce the exclusion-restriction concern? (a placebo email about something else)'],
    pitfalls: ['Comparing users who used vs didn\'t use the tool', 'Calling $8 the effect for everyone'],
  },
  {
    id: 'causal-psm', track: 'causal', diff: 2, trend: 'core', time: 10,
    formats: ['onsite', 'take-home'], roles: ['product', 'analytics', 'ml'],
    title: 'Propensity score matching, step by step',
    prompt: 'Users who joined a free webinar converted to paid more often (12% vs 5%). The webinar was optional. Walk through estimating its effect with propensity scores, including the checks you would run.',
    hints: ['Model P(attend | pre-attendance features)', 'Overlap and balance', 'What can it never fix?'],
    answer: `**Steps:**
1. **Pick pre-treatment covariates** that affect both attending and converting: company size, plan, sign-up source, product usage in the week **before** the webinar, role, country. Never use variables measured after the webinar.
2. **Fit the propensity model** P(attend | X), for example with logistic regression or GBM.
3. **Check overlap:** plot the score distributions for attendees and non-attendees. Drop or flag regions with no overlap, such as users with a score near 0 who never attend. The estimate only holds where there is overlap.
4. **Match** (nearest neighbour with a caliper, say 0.05 SD of the logit) or **weight** (IPW / overlap weights).
5. **Check balance after matching:** the standardized mean difference should be below 0.1 on every covariate. If not, change the model.
6. **Estimate the effect** on the matched sample: conversion difference with a bootstrap CI. For example: "after matching, 12% vs 9%, so +3 points (CI +1 to +5)".
7. **Sensitivity analysis:** how strong would an **unmeasured confounder** need to be to explain the effect away (Rosenbaum bounds, E-value)?

**What it can't fix:** confounders you didn't measure, such as motivation and buying intent. Those are probably large here. Say so, and suggest a randomized invite next time.`,
    rubric: ['Pre-treatment covariates only', 'Propensity model', 'Overlap/common support check', 'Matching or weighting with balance diagnostics (SMD < 0.1)', 'Effect with uncertainty', 'Sensitivity to unobserved confounding', 'Recommends randomized invitation as gold standard'],
    followups: ['Matching vs inverse-propensity weighting: when would you pick each?'],
    pitfalls: ['Including post-treatment variables', 'Skipping balance checks', 'Claiming the result is causal without caveats'],
  },
  {
    id: 'causal-geo-test', track: 'causal', diff: 3, trend: 'rising', time: 12,
    formats: ['onsite'], roles: ['product', 'analytics'],
    title: 'Measuring TV or YouTube ads with a geo experiment',
    prompt: 'Marketing wants to know if a YouTube campaign drives app installs. You can\'t randomize individual users. Design a geo experiment.',
    hints: ['Randomize regions', 'Match regions before assigning', 'Report incremental installs per dollar'],
    answer: `**Design:**
1. **Units:** regions you can target separately, such as cities or DMAs (TV market areas). You need enough of them, ideally 20+.
2. **Pre-period:** collect 8–12 weeks of daily installs per region.
3. **Matched pairs / stratification:** pair regions with similar install levels and trends, then **randomize within pairs**: one gets the campaign, the other doesn't. This cuts variance a lot.
4. **Run 4–6 weeks**, then a **cool-down** of 1–2 weeks to catch delayed installs.
5. **Analysis:**
   - DiD on (treatment − control) vs the pre-period, or a time-based regression (Google's GBR/TBR approach), or synthetic control for each treated region.
   - Use randomization inference (re-shuffle the assignments) for honest p-values with few units.
6. **Output:** incremental installs, and **cost per incremental install** = spend / incremental installs, with a CI. Compare with the last-click attributed numbers, which usually overstate impact.

**Watch for:**
- **spillover**: people who travel, or ads that leak across region borders
- regional events
- other campaigns running at the same time
- too few regions, so the power is low

Do a power analysis using the pre-period variance first.`,
    rubric: ['Region-level randomization with enough units', 'Matched pairs / stratification', 'Pre-period, test and cool-down', 'Suitable analysis (DiD/TBR/synthetic control) with randomization inference', 'Reports incremental cost per install', 'Spillover and power considerations'],
    followups: ['Only 6 regions are available. What changes?'],
    pitfalls: ['Comparing installs before vs after in all regions', 'Trusting last-click attribution'],
  },
  {
    id: 'causal-mediator', track: 'causal', diff: 2, trend: 'core', time: 8,
    formats: ['onsite', 'take-home'], roles: ['product', 'analytics', 'ml', 'genai'],
    title: '"Controlling for sessions" made the effect disappear',
    prompt: 'You regress revenue on a randomized treatment (a new recommendation widget) and get +$0.80 per user. A colleague adds "number of sessions" as a control and the effect drops to +$0.05. They conclude the widget barely matters. Who is right?',
    hints: ['Is sessions measured before or after treatment?', 'Draw the DAG: widget → sessions → revenue'],
    answer: `The **+$0.80 is the right total effect**. The colleague controlled for a **mediator**.

- Treatment was randomized, so the simple difference is unbiased. No controls are needed for causality, only optionally for precision, using **pre-treatment** covariates.
- "Sessions" is measured **after** treatment and is affected by it: widget → more sessions → more revenue.
- Controlling for it blocks that path. What's left (+$0.05) is roughly the "direct" effect **not** through sessions. Even that is hard to interpret: conditioning on a post-treatment variable can also add bias if sessions and revenue share hidden causes, such as user engagement.

DAG: \`widget → sessions → revenue\`, \`widget → revenue\`, \`engagement → sessions\`, \`engagement → revenue\`.

**Rule:** in experiments, adjust only for **pre-treatment** variables. Never adjust for something the treatment can change. If the question really is "how much works through sessions?", use a proper **mediation analysis**, and state its strong assumptions.`,
    rubric: ['Identifies sessions as a mediator / post-treatment variable', 'States that randomization makes the simple difference unbiased', 'Explains blocking the causal path', 'Mentions collider-style bias from conditioning', 'Rule: only pre-treatment covariates'],
    followups: ['Which covariates *should* you add, and why? (pre-period revenue: precision)'],
    pitfalls: ['"More controls = better"', 'Agreeing with the colleague'],
  },
  {
    id: 'causal-its', track: 'causal', diff: 2, trend: 'core', time: 10,
    formats: ['onsite', 'take-home'], roles: ['product', 'analytics'],
    title: 'A price increase for everyone on the same day',
    prompt: 'On 1 June, the subscription price went up from $8 to $10 for all new users in all countries. There is no control group. How do you estimate the effect on new subscriptions?',
    hints: ['Interrupted time series', 'Seasonality: compare to last year', 'Any group that was not affected?'],
    answer: `There is no concurrent control, so use an **interrupted time series (ITS)**:

1. Build a **counterfactual** forecast of daily new subscriptions after 1 June from the pre-period. For example, a regression with trend, day-of-week and yearly seasonality (or a structural time-series model, like Google's CausalImpact), fit on 1–2 years before June.
2. **Effect** = actual − forecast after 1 June, with prediction intervals.
3. Use a segmented regression: \`y = α + β·t + γ·post + δ·(t − t₀)·post + seasonality\`. γ is the immediate level change, and δ is the change in slope.

**Strengthen it:**
- **Same period last year:** does June usually dip? Then the dip isn't the price.
- **Covariates the price can't affect:** app installs and trial starts. If installs are flat but paid conversions drop, that points to price. If installs also fell, it's demand.
- **A comparison series**, if any exists: existing subscribers kept the old price (different outcome, same seasonality), or a platform where prices didn't change.
- **Placebo dates:** fake interruptions in the pre-period should show no effect.

**Report revenue too:** fewer subscriptions at a higher price can still mean more revenue. With a 25% price increase, revenue rises if subscriptions drop by less than 20% (1/1.25 = 0.8).`,
    rubric: ['Proposes ITS / counterfactual forecast', 'Handles seasonality and trend', 'Uses unaffected series or covariates as checks', 'Placebo dates', 'Considers revenue, not only volume (break-even 20%)'],
    followups: ['Another big change shipped on 3 June. What now?'],
    pitfalls: ['Simple before/after average', 'Ignoring seasonality'],
  },
  {
    id: 'causal-uplift', track: 'causal', diff: 3, trend: 'rising', time: 10,
    formats: ['onsite'], roles: ['ml', 'product', 'analytics'],
    title: 'Who should get the discount coupon?',
    prompt: 'A churn model ranks users by churn risk, and marketing sends a 20% coupon to the top 10%. Why might this waste money, and what model would you build instead?',
    hints: ['Predicting churn ≠ predicting who the coupon changes', 'Four kinds of users', 'You need experimental data'],
    answer: `A churn model predicts **who will leave**, not **who the coupon will keep**. Those are different groups.

The four kinds of users:
- **Persuadables:** stay only if they get the coupon. ✅ Target these.
- **Sure things:** stay anyway. The coupon is wasted margin.
- **Lost causes:** leave anyway. The coupon is wasted.
- **Sleeping dogs:** the coupon *reminds* them to cancel. ❌ Harmful.

High-risk users are often lost causes, so targeting by risk can waste most of the budget.

**Build an uplift (CATE) model instead:**
1. Run a **randomized test**: give the coupon to a random 50% of a broad group. This is the training data.
2. Model **τ(x) = P(stay | coupon, x) − P(stay | no coupon, x)** with a two-model or T-learner, an X-learner, or causal forests.
3. **Evaluate** with an uplift/Qini curve on held-out experimental data: incremental retained users vs share of users targeted.
4. **Target** users where τ(x) × customer value > coupon cost.

Ongoing: keep a random holdout so you can measure the real incremental effect and retrain.`,
    rubric: ['Explains why risk ≠ treatment effect', 'Four segments including sleeping dogs', 'Needs randomized data to train', 'Names an uplift method (T/X-learner, causal forest)', 'Evaluates with Qini/uplift curve', 'Cost-based targeting rule'],
    followups: ['How would you evaluate an uplift model without ground-truth individual effects?'],
    pitfalls: ['Targeting by churn risk', 'Training uplift on observational coupon history'],
  },
  {
    id: 'causal-obs-vs-exp', track: 'causal', diff: 2, trend: 'core', time: 8,
    formats: ['onsite'], roles: ['product', 'analytics', 'ml', 'genai'],
    title: 'Observational analysis said +10%, the A/B test said +2%',
    prompt: 'Before a test, your observational analysis estimated that push notifications raise weekly activity by 10%. The randomized test then showed +2%. Explain the gap. What does it teach you for next time?',
    hints: ['Who turns notifications on?', 'Selection bias', 'Different populations or definitions?'],
    answer: `Trust the **experiment**. Explanations for the observational overestimate:

1. **Selection bias / confounding:** users who **opt in** to notifications are already more engaged. The observational comparison measured "engaged users vs others" more than "notifications vs none".
2. **Reverse causality:** active users trigger more notifications (likes, replies), so activity causes notifications too.
3. **Different populations:** the observational data was all users, while the test included only new or eligible users. Effects can genuinely differ.
4. **Different treatment:** the observational "notification" was organic social pings, while the test sent marketing pushes, which are less relevant.
5. **Novelty or time:** periods differ.

**Lessons:**
- Use observational estimates to **prioritise** what to test, not as the effect size.
- Measure how big the gap usually is in your company, and discount observational estimates by it.
- When you can't test, use stronger designs (DiD, IV, matching with sensitivity analysis), and give a **range** instead of a point estimate.`,
    rubric: ['Trusts randomized result and says why', 'Selection bias / confounding explanation', 'Reverse causality', 'Population or treatment definition mismatch', 'Concrete lesson for future observational work'],
    followups: ['Can an experiment underestimate the long-term effect here?'],
    pitfalls: ['Averaging the two estimates', 'Blaming the experiment by default'],
  },
  {
    id: 'causal-berkson', track: 'causal', diff: 2, trend: 'core', time: 7,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Among hired candidates, test scores predict worse performance',
    prompt: 'HR finds that among hired engineers, those with higher coding-test scores get slightly *lower* performance ratings. They propose dropping the coding test. What could explain the pattern?',
    hints: ['Who gets hired?', 'Selecting on a collider', 'Restriction of range'],
    answer: `This is very likely **collider bias (Berkson's paradox)**, made worse by **restriction of range**.

- Hiring depends on test score **and** interview performance, roughly hire if score + interview > cutoff.
- Among people who were **hired** (we only see them), a low test score must have been offset by a very strong interview, and vice versa.
- So within the hired group, test score and the other strengths are **negatively** correlated, even if they are unrelated or positive in the full applicant pool.
- If interview strength predicts job performance, test score looks negatively related to performance **among hires**.

Also:
- **Restriction of range:** everyone hired scored fairly high, so there is little variation left to show a positive effect.
- Ratings are noisy and depend on the manager.

**What to do:**
- Don't drop the test based on this analysis.
- Check the **validity on the full funnel**: for example, a period where some candidates were hired without the test, or past data with looser cutoffs.
- Test whether the score predicts performance after controlling for how they were selected.`,
    rubric: ['Names collider/Berkson bias from conditioning on hiring', 'Explains the compensating mechanism', 'Mentions restriction of range', 'Recommends evaluating on an unselected population', 'Does not recommend dropping the test on this evidence'],
    followups: ['Find a product analytics example of conditioning on a collider. (analysing only users who reached checkout)'],
    pitfalls: ['Taking the negative correlation at face value'],
  },
];

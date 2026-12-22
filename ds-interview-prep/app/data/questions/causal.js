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
];

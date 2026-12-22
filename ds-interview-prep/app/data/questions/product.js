export default [
  {
    id: 'product-metric-drop', track: 'product', diff: 2, trend: 'core', time: 20,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics', 'genai'],
    title: 'Daily active users dropped 8% yesterday',
    prompt: 'You are the DS for a food-delivery app. DAU dropped 8% yesterday compared with the same weekday last week. Walk me through how you investigate.',
    hints: ['Is it real? (data issues first)', 'Internal vs external causes', 'Segment to localise'],
    answer: `A structured approach, out loud:

**1. Clarify:** how is DAU defined (opened the app vs placed an order)? Is the 8% outside normal day-to-day variation? Is the drop sudden or gradual?

**2. Is it real? (rule out data problems first)**
- Logging or pipeline delays, a tracking change in a new app release, or bot filtering changes.
- Check a second source (orders in the payments DB) for the same drop.

**3. Localise it by segment:** platform (iOS/Android/web) × app version, country/city, new vs returning users, acquisition channel, time of day.
- One segment explaining most of the drop is the biggest clue. Example: Android, app version 5.2 only → a release bug.

**4. Internal causes:** a release, an experiment ramp-up, a pricing or fee change, outages (status page, error rates), marketing campaigns that ended, push notification changes.

**5. External causes:** a holiday or weather (do the same dates last year match?), a competitor promotion, app store featuring, news.

**6. Funnel:** open → search → restaurant → add to cart → checkout. Where does the drop start?

**7. Conclude and act:** quantify the impact, name the owner, a fix or rollback, and monitoring. Share a short note with the likely cause and confidence.`,
    rubric: ['Clarifies metric definition and normal variance', 'Checks data quality first', 'Segments systematically to localise', 'Lists internal and external hypotheses', 'Uses the funnel', 'Ends with impact and action'],
    followups: ['The drop is only on iOS in Germany. Next step?', 'Orders are flat but DAU is down 8%. What does that suggest?'],
    pitfalls: ['Jumping to one cause', 'Random list of ideas with no structure', 'Never checking data quality'],
  },
  {
    id: 'product-success-metric', track: 'product', diff: 2, trend: 'core', time: 15,
    formats: ['phone', 'onsite'], roles: ['product', 'genai', 'analytics'],
    title: 'Success metrics for "Save for later" in a shopping app',
    prompt: 'The team is launching "Save for later" in the cart. What metrics define success? Give one primary metric, supporting metrics and guardrails.',
    hints: ['What user problem does it solve?', 'Could it hurt purchases now?', 'Time horizon'],
    answer: `**Goal:** users who aren't ready to buy keep items instead of deleting them, and come back to buy later.

- **Primary:** purchase conversion per cart-creating user within 14 days. It captures both immediate and delayed purchases.
- **Supporting:**
  - adoption: % of carts using Save for later
  - saved → purchased rate within 14/30 days
  - return visits among savers
  - cart abandonment and item deletions
- **Guardrails:**
  - **same-session conversion**: it may delay purchases that would have happened now
  - revenue per user
  - checkout latency or errors
  - customer support contacts
- **Test design:** the effect is delayed, so run the A/B test long enough (14-day attribution) and analyse by user, not by session.
- **Trade-off:** if same-session conversion drops 1% but 14-day conversion rises 2%, that is a win. Say so before the test starts.`,
    rubric: ['States the user problem/goal', 'One clear primary metric with a time window', 'Supporting metrics for adoption and the mechanism', 'Guardrail for cannibalising immediate purchases', 'Decision rule stated in advance'],
    followups: ['How would you measure long-term effects after launch?'],
    pitfalls: ['Only adoption as success', 'Too many "primary" metrics'],
  },
  {
    id: 'product-launch-tradeoff', track: 'product', diff: 3, trend: 'core', time: 15,
    formats: ['onsite'], roles: ['product', 'genai'],
    title: 'Engagement up, revenue down: ship it?',
    prompt: 'A new recommendation module increased sessions per user by 3% (significant) but revenue per user fell 1% (significant). The PM wants to ship. What do you recommend?',
    hints: ['Short-term vs long-term', 'Which users drive each change?', 'Can you get both?'],
    answer: `Don't answer yes or no right away. Frame the decision.

1. **Check that the result is trustworthy:** SRM, novelty, enough duration, and pre-registered metrics vs metrics picked afterwards.
2. **Understand the mechanism:**
   - Are users browsing more but buying less, perhaps because recommendations pull them away from high-intent pages?
   - Segment the effect: new vs loyal users, high spenders.
3. **Long-term value:** do more sessions predict higher retention, and so higher revenue later? Use historical relationships or a long-running holdout. If the extra engagement is low quality, the revenue loss is real.
4. **Translate to one currency:** −1% revenue = −$X per year. +3% sessions → retention +Y → +$Z per year (with uncertainty).
5. **Options besides ship / no ship:**
   - iterate: show the module only on low-intent pages
   - ship to the segments that gain
   - ship behind a long-term holdout (5%) to measure the long-run effect

**Recommendation format:** "I'd not ship as is. I'd run variant B, which keeps the module off checkout-intent pages, plus a 5% holdout. Here's the expected trade-off."`,
    rubric: ['Validates the experiment first', 'Investigates mechanism via segments', 'Considers long-term value / proxy metrics', 'Converts to a common unit', 'Offers options beyond yes/no', 'Ends with a clear recommendation'],
    followups: ['Leadership says engagement is this year\'s goal. Does your answer change?'],
    pitfalls: ['Simple "revenue matters more"', 'No recommendation'],
  },
];

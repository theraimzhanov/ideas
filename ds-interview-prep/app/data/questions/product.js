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
  {
    id: 'product-north-star', track: 'product', diff: 2, trend: 'core', time: 10,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics'],
    title: 'Pick a north-star metric for a language-learning app',
    prompt: 'You join a language-learning app as the first data scientist. Leadership tracks downloads and DAU. Propose a north-star metric and its supporting metrics.',
    hints: ['What value does the user actually get?', 'Leading vs lagging', 'Can it be gamed?'],
    answer: `**Start from user value:** people want to actually learn a language. So the north star should capture **regular learning**, not just opening the app.

**Proposal:** *weekly learners who complete at least 3 lessons in the week* (weekly active learners, WAL).
- **Weekly**, because learning is a habit, and daily metrics punish healthy rest days.
- A threshold of **≥ 3 lessons** separates real practice from a quick tap to keep a streak. Pick the threshold from data: which level of practice predicts retention at 90 days and measured progress?

**Supporting metrics (a tree):**
- **Breadth:** new learners activated (first week ≥ 3 lessons), resurrected learners
- **Depth:** lessons per learner, minutes of practice
- **Quality / outcome:** progress on placement re-tests, lesson accuracy, % reaching a level
- **Business:** paid conversion, retention of subscribers

**Guardrails:** don't count lessons that are skipped through, track notification opt-outs (pushing too hard backfires), and watch the share of very short sessions.

**Why not DAU or downloads:** downloads don't mean value. DAU can be pushed by streak anxiety and notifications without anyone learning more.`,
    rubric: ['Grounds the metric in user value', 'Specific, measurable definition with a time window', 'Threshold chosen from data (predicts retention/outcome)', 'Metric tree: breadth, depth, quality, business', 'Guardrails against gaming', 'Explains why DAU/downloads are weak'],
    followups: ['A team wants to count streak-freeze purchases toward the north star. Your answer?'],
    pitfalls: ['Choosing revenue as the north star for an early product', 'A vague metric like "engagement"'],
  },
  {
    id: 'product-estimate-market', track: 'product', diff: 1, trend: 'core', time: 8,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics'],
    title: 'Estimate: how many rides does a bike-share city system get per day?',
    prompt: 'Estimate the daily number of rides in a city bike-share system with 5,000 bikes. Show your structure and check it.',
    hints: ['Rides per bike per day', 'Seasonality and weather', 'Sanity check from the other side (demand)'],
    answer: `**Supply-side structure:** rides/day = bikes in service × rides per bike per day.
- About 85% of bikes are usable at any time (repairs, rebalancing): 5,000 × 0.85 ≈ 4,250.
- Rides per bike per day: busy systems get roughly 3–6 in summer, and 1–2 in winter. Take **4** for a typical warm weekday.
- So about **4,250 × 4 ≈ 17,000 rides** on a warm weekday.
- In winter at 1.5, that is about 6,000.

**Demand-side check:**
- City of 1M adults, of which ~5% use bike-share in a given month (50,000 users).
- An active user rides ~8 times a month: 50,000 × 8 / 30 ≈ **13,000 rides per day**. Same order of magnitude, good.

**Answer:** about **10–20k rides on a typical warm day**, much lower in winter and on rainy days.

What would change it most: rides per bike (the most uncertain number), and the share of bikes working. In a real analysis, check these with dock or GPS data.`,
    rubric: ['Clear multiplicative structure', 'Reasonable, stated assumptions', 'Adjusts for bikes out of service and seasonality', 'Independent sanity check from demand side', 'Range, not false precision; names most sensitive input'],
    followups: ['How would you estimate how many more bikes the system needs?'],
    pitfalls: ['One unexplained number', 'No sanity check'],
  },
  {
    id: 'product-feature-cannibal', track: 'product', diff: 2, trend: 'core', time: 10,
    formats: ['onsite'], roles: ['product', 'analytics'],
    title: 'Did Stories cannibalize the main feed?',
    prompt: 'A social app launched a Stories feature to all users. Story views are high, but feed posts per user fell 6%. Was Stories good for the product? How would you analyse it without an A/B test?',
    hints: ['Total time and sharing, not each surface separately', 'Synthetic control, staggered rollouts, heavy vs light adopters (careful)'],
    answer: `**Define "good" first:** the goal is overall value, such as total meaningful sharing, time spent, and retention, not each surface alone. Some cannibalization is fine if the total grows: some posts move from the feed to Stories.

**Metrics to look at:**
- total content created (posts + stories) per user
- total time and sessions
- retention (D30)
- creator side: how many people share anything at all (Stories have lower effort, so maybe more people share)
- the feed decline split by user group

**Causal analysis without an A/B test:**
1. **Staggered rollout?** If it launched in waves by country or app version, use **difference-in-differences** with an event study (check the pre-trends).
2. **Synthetic control:** build a weighted mix of countries or segments that didn't get Stories yet.
3. **Interrupted time series** with seasonality, as a weaker option.
4. **Adopters vs non-adopters** is badly biased: heavy users adopt first. Use it only with care (matching on pre-launch activity) and as supporting evidence.

**Answer structure:** "Feed posts −6%, Stories add +X per user, so total sharing is +Y%. Retention is flat or up. Net positive if Y > 0 and retention isn't hurt." Also check whether the feed got worse for viewers (fewer posts from close friends), which could hurt long-term.`,
    rubric: ['Defines success at the product level (total value)', 'Lists total creation, time, retention, creator breadth', 'Quasi-experimental methods (DiD/synthetic control) with assumptions', 'Warns about adopter self-selection', 'Gives a decision rule'],
    followups: ['How would you design the launch differently next time?'],
    pitfalls: ['Comparing adopters with non-adopters directly', 'Judging only the feed metric'],
  },
  {
    id: 'product-pricing-test', track: 'product', diff: 3, trend: 'rising', time: 12,
    formats: ['onsite'], roles: ['product', 'analytics'],
    title: 'Should we raise the price from $10 to $12?',
    prompt: 'A subscription app considers raising its price from $10 to $12 per month. How would you test it, and how would you decide?',
    hints: ['Break-even conversion drop', 'Long-term revenue, not only conversion', 'Fairness and price testing risks'],
    answer: `**Break-even math first:** revenue per visitor = conversion × price.
- With a 20% higher price, revenue is equal if conversion falls to 10/12 ≈ 83% of before, i.e. **a 16.7% relative drop**.
- So if conversion drops by less than ~17% (and retention holds), the increase pays off in the short term.

**Test design:**
- Randomize **new visitors** to $10 vs $12. Don't change the price for existing subscribers in a test, which is unfair and risky. Use geo- or time-based tests if showing different prices to individuals is sensitive or illegal where you operate.
- **Primary metric:** **revenue per visitor over 3–6 months**, which includes retention and refunds, not just first conversion. Higher prices can change *who* subscribes, and they may churn differently.
- **Leading metrics:** trial start, trial-to-paid, early cancellations, support complaints.
- Power: price tests need large samples on a revenue metric. Use CUPED and enough runtime to see renewals.

**Decision:** pick the price with the higher long-term revenue per visitor, if the guardrails hold (refund rate, complaints, brand). Consider segments: the price sensitivity may differ by country or channel.

Communicate the risks: price leaks (screenshots, social media) and existing customers' trust. The plan for existing users (grandfathering) is a separate decision.`,
    rubric: ['Computes break-even (≈16.7% relative conversion drop)', 'Randomizes new visitors; considers fairness/legal constraints', 'Long-term revenue per visitor as primary metric', 'Leading metrics and guardrails', 'Segments and communication risks'],
    followups: ['How would you estimate the price elasticity from this test?'],
    pitfalls: ['Deciding on conversion alone', 'Testing on existing subscribers'],
  },
  {
    id: 'product-notifications', track: 'product', diff: 2, trend: 'core', time: 10,
    formats: ['onsite'], roles: ['product', 'analytics', 'ml'],
    title: 'More push notifications raised DAU. Ship it?',
    prompt: 'An A/B test doubled the number of push notifications. DAU went up 3% in the two-week test. Would you ship it?',
    hints: ['Long-term effects: opt-outs and uninstalls', 'Novelty and fatigue', 'Holdout'],
    answer: `**Not yet.** More notifications often win in the short term and lose in the long term.

What to check:
- **Opt-outs and uninstalls:** a user who disables notifications is lost for every future campaign. Even a small increase in opt-outs can outweigh +3% DAU over months.
- **Quality of the extra sessions:** do notification-driven sessions include real actions (posts, purchases), or quick opens that are closed right away?
- **Trend over time:** plot the daily effect. A shrinking effect suggests **novelty and fatigue**.
- **Heterogeneity:** maybe light users benefit and heavy users get annoyed.

**Better design:**
- Keep a **long-term holdout** (e.g. 5% stay on the old frequency for 2–3 months) to measure the long-run effect on retention.
- Use a **model-based approach:** send a notification only when the predicted value is high (uplift), with a frequency cap per user.
- Measure retention, opt-out rate and uninstalls as primary or guardrail metrics.

**Decision:** ship only if the long-term holdout shows retention isn't hurt, opt-outs stay within a threshold, and the extra sessions are meaningful.`,
    rubric: ['Recognizes short-term vs long-term trade-off', 'Opt-outs and uninstalls as key guardrails', 'Session quality check', 'Novelty/fatigue via effect over time', 'Long-term holdout and smarter targeting'],
    followups: ['How would you estimate the lifetime cost of one opt-out?'],
    pitfalls: ['Shipping on a 2-week DAU lift', 'Ignoring opt-outs'],
  },
  {
    id: 'product-marketplace-balance', track: 'product', diff: 3, trend: 'core', time: 12,
    formats: ['onsite'], roles: ['product', 'analytics'],
    title: 'Measure the health of a two-sided marketplace',
    prompt: 'You work on a marketplace that connects people with home cleaners. What metrics show whether the marketplace is healthy, and how would you notice it becoming unbalanced?',
    hints: ['Both sides: demand and supply', 'Liquidity / match rate', 'Local markets'],
    answer: `**Core idea: liquidity.** The chance that a request finds a good match quickly, measured **per local market** (city or neighbourhood) and time slot.

**Metrics:**
- **Demand side:** requests, % of requests that get a booking (**fill rate**), time to match, repeat bookings, customer rating.
- **Supply side:** active cleaners, **utilization** (booked hours / available hours), earnings per hour, cleaner churn, acceptance rate.
- **Match quality:** cancellations, ratings, disputes, rebooking the same cleaner.
- **Economics:** take rate, CAC on each side, contribution margin per booking.

**Signs of imbalance:**
- **Too little supply:** fill rate falls, time to match rises, prices go up, customers churn after failed searches.
- **Too much supply:** utilization falls, cleaner earnings fall, cleaner churn rises, then quality drops.
- Watch them **by market and time** (Friday afternoons can be short of supply while Tuesday mornings have too much).

**Experiment caveat:** tests on one side affect the other side (interference). If a test gives more bookings to treated customers, control customers may find fewer cleaners. Use **market-level (cluster) or switchback** randomization for supply-sensitive changes.`,
    rubric: ['Liquidity / fill rate as core concept', 'Metrics for both sides + match quality + economics', 'Clear signals for under- and over-supply', 'Local and time granularity', 'Mentions interference and cluster/switchback tests'],
    followups: ['Cleaner supply is short on weekends. What levers do you have?'],
    pitfalls: ['Only demand-side metrics', 'Only national averages'],
  },
  {
    id: 'product-ai-feature-success', track: 'product', diff: 2, trend: 'new', time: 10,
    formats: ['onsite'], roles: ['product', 'genai'],
    title: 'How do you know the AI writing assistant is working?',
    prompt: 'Your email product launched "Help me write", an AI drafting button. Usage is 15% of weekly users. The PM asks: is it a success? Define success and how you\'d measure it.',
    hints: ['Adoption is not value', 'Did users send the drafts?', 'Incrementality vs users who would have written anyway'],
    answer: `**15% usage is adoption, not value.** Define success as the user getting their job done faster or better, without harm.

**Metric layers:**
1. **Adoption:** % of weekly users who try it, and repeat use (week 2, week 4). **Retention of the feature** matters more than trial.
2. **Task success:**
   - **acceptance**: the draft is sent, mostly unchanged (measure edit distance)
   - time from compose to send
   - abandonment of drafts
3. **Quality:** human-rated sample (tone, correctness), thumbs, reports of wrong or inappropriate content.
4. **Product outcome:** more emails sent? Better replies? Retention of the email product? Paid conversion, if it's a premium feature.
5. **Cost:** model cost per accepted draft.

**Causal impact:** users who choose the feature are different (heavier writers). Use an **A/B test** (show the button or not), or a staged rollout with DiD, to measure the incremental effect on time-to-send and retention.

**Verdict:** success if the A/B test shows faster sending or higher retention, drafts are accepted at a good rate with low edits, quality issues are rare, and the cost per accepted draft is acceptable.`,
    rubric: ['Separates adoption from value', 'Feature retention and acceptance/edit distance', 'Quality sampling and harm reports', 'Product-level outcomes', 'Causal measurement (A/B) vs self-selection', 'Cost per successful use'],
    followups: ['Accepted drafts are rising but replies to those emails are falling. What do you think is happening?'],
    pitfalls: ['Calling usage = success', 'Comparing users vs non-users'],
  },
  {
    id: 'product-funnel-diagnose', track: 'product', diff: 1, trend: 'core', time: 8,
    formats: ['phone', 'onsite'], roles: ['product', 'analytics'],
    title: 'Sign-up conversion dropped from 40% to 32%',
    prompt: 'The share of visitors to the sign-up page who complete sign-up dropped from 40% to 32% this week. Walk through your investigation.',
    hints: ['Data issue first', 'Which step of the form?', 'Segments: device, browser, country, traffic source'],
    answer: `1. **Is it real?** Check tracking: did an event name change, a new app version stop sending events, or a bot wave inflate the visitors? Compare with backend counts of created accounts.
2. **Numerator or denominator?** Did sign-ups fall, or did visitors rise? A new ad campaign bringing low-intent traffic lowers the rate without anything breaking.
3. **Which step?** Look at each step of the form: email → password → verification → done. A drop at **email verification** points to email delivery problems. A drop at one field points to a bug or a validation change.
4. **Segment:** device, OS, browser, app version, country, language, traffic source. A drop only on Android app 5.2 → a release bug. Only in one country → an SMS provider or legal change.
5. **Timeline:** match the start of the drop against releases, experiments, marketing launches and outages.
6. **Mix shift check:** the overall rate can fall because of the traffic mix even if every segment is flat (a Simpson's paradox-style effect).

**Quick math:** 8 points on, say, 50k visitors a week is about 4,000 lost sign-ups a week. That size tells you how urgent it is.

**Output:** the root cause, its size, and the fix or owner, plus an alert so the next drop is caught within a day.`,
    rubric: ['Validates data first', 'Separates numerator vs denominator', 'Step-level funnel analysis', 'Segmentation by device/version/source', 'Timeline correlation with changes', 'Mix shift awareness; sizes the impact'],
    followups: ['Every segment is flat but the total dropped. Explain.'],
    pitfalls: ['Jumping to a cause without checking tracking', 'Ignoring traffic mix'],
  },
  {
    id: 'product-tradeoff-metrics', track: 'product', diff: 2, trend: 'core', time: 10,
    formats: ['onsite'], roles: ['product', 'analytics', 'ml'],
    title: 'Watch time up, likes down',
    prompt: 'A new video ranking model increased watch time by 2% but reduced likes and shares by 4%. Should the team launch it?',
    hints: ['What does each metric say about long-term value?', 'Look at segments and content types', 'Long-term holdout'],
    answer: `There is no automatic answer. Work out **which metric better predicts long-term value**, and look inside the change.

1. **Understand the mechanism:** which content gained watch time? Longer videos, autoplay, or clickbait? If watch time comes from passive viewing of lower-quality content, falling likes and shares suggest **lower satisfaction**.
2. **Connect to long-term outcomes:** use past experiments or observational data to check how watch time and likes/shares each relate to **retention 1–3 months later**. Many teams find that satisfaction signals (likes, shares, survey ratings) predict retention better than raw time.
3. **Extra signals:** "not interested" clicks, hides, user surveys ("Was this worth your time?"), creator effects (shares drive growth for creators).
4. **Segments:** maybe new users gain and core users lose.
5. **Decision options:**
   - don't launch, and adjust the objective to include satisfaction signals
   - launch with a **long-term holdout** to measure retention directly
   - launch only for segments where both move up

Good interview answer: "I'd want a weighted overall evaluation criterion agreed **before** the test. Here I'd lean toward not launching until we know whether the extra watch time is valuable, because shares also drive growth."`,
    rubric: ['Does not pick a metric blindly', 'Investigates mechanism and content mix', 'Links metrics to long-term retention', 'Uses extra satisfaction signals', 'Segment analysis', 'Proposes decision options with holdout / agreed OEC'],
    followups: ['How would you build a single overall evaluation criterion (OEC)?'],
    pitfalls: ['"Watch time is the goal, ship it"', 'No long-term check'],
  },
];

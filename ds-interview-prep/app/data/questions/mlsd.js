export default [
  {
    id: 'mlsd-feed-ranking', track: 'mlsd', diff: 3, trend: 'core', time: 40,
    formats: ['onsite'], roles: ['ml', 'genai'],
    title: 'Design a ranking model for a news feed',
    prompt: 'Design the ML system that ranks posts in a social app\'s home feed. Cover objective, data, features, model, serving, evaluation and monitoring.',
    hints: ['Start with what "good" means for users and the business', 'Candidate generation → ranking → re-ranking', 'Offline metric vs online metric'],
    answer: `Use a clear structure and talk the interviewer through each step.

1. **Clarify and objective:** what are we optimising? Usually a weighted sum of predicted actions:
   \`score = w1·P(like) + w2·P(comment) + w3·P(share) − w4·P(hide)\`
   Long-term goals (retention, meaningful interactions) set the weights. Guardrails: integrity, creator diversity, time spent.
2. **Data and labels:** impressions joined to actions within a window. Watch for **position bias**: log the position and use it as a feature at training time with a fixed value at serving, or use randomized buckets.
3. **Candidate generation:** thousands of posts from the user's network, plus embedding retrieval (two-tower) for discovery.
4. **Ranking model:** multi-task model (shared layers, one head per action), or gradient-boosted trees as a strong baseline. Features:
   - user (history, affinities)
   - post (age, type, early engagement)
   - user×author (past interactions)
   - context (device, time)
5. **Re-ranking:** diversity rules, freshness, demoting integrity risks, ad slots.
6. **Serving:** a latency budget (say 100 ms) for the whole funnel. Precomputed embeddings, a feature store, and caching.
7. **Evaluation:**
   - offline: AUC / log-loss per head, NDCG
   - online: an A/B test on sessions, retention and meaningful interactions, plus guardrails
   - expect offline gains not to transfer 1:1 to online
8. **Monitoring:** feature drift, calibration per head, feedback loops (popularity bias), and per-segment dashboards.`,
    rubric: ['Defines objective and guardrails before modelling', 'Two-stage funnel (retrieval + ranking)', 'Handles position bias / feedback loops', 'Concrete features and a model choice with a baseline', 'Offline AND online evaluation', 'Serving latency and monitoring'],
    followups: ['How would you choose the weights w1..w4?', 'New users with no history (cold start)?', 'The model increases time spent but reports of "regret" rise. What do you do?'],
    pitfalls: ['Jumping straight to "use a transformer"', 'No online experiment', 'Ignoring position bias'],
  },
  {
    id: 'mlsd-rag-support', track: 'mlsd', diff: 3, trend: 'new', time: 40,
    formats: ['onsite'], roles: ['ml', 'genai'],
    title: 'Design an LLM support assistant (RAG)',
    prompt: 'Design an assistant that answers customer support questions using the company\'s help-centre articles and past tickets. Cover retrieval, generation, evaluation, cost and safety.',
    hints: ['What happens when the answer isn\'t in the docs?', 'Evaluate retrieval and generation separately', 'Cost per conversation'],
    answer: `1. **Scope and success:** deflection rate (resolved without a human), CSAT, escalation correctness, cost per conversation. Guardrails: wrong-answer rate on policy topics (refunds, legal), and latency.
2. **Data and indexing:**
   - Chunk articles by section (~300–500 tokens) and keep the title and URL as metadata.
   - Strip PII from tickets and summarise resolved tickets into Q/A pairs.
   - Refresh the index when articles change.
3. **Retrieval:** hybrid search (BM25 + embeddings), then a re-ranker. Filter by product and locale.
4. **Generation:**
   - Answer only from the retrieved context, and cite the sources.
   - Say "I don't know" and escalate when confidence is low or no chunk scores high enough.
   - Use a smaller model for routing and a larger one for hard answers.
5. **Evaluation:**
   - *Retrieval:* recall@k on a labelled set of questions → gold articles.
   - *Generation:* faithfulness/groundedness (is every claim in the context?), correctness against a gold answer, helpfulness, citations.
   - Use LLM-as-judge **calibrated against human labels** (check agreement, e.g. Cohen's κ), plus a small human-graded set every release.
   - *Online:* an A/B test of deflection and CSAT, with guardrails on escalations and complaints.
6. **Safety:** prompt-injection defence (treat retrieved text as data), PII redaction, refusing account-specific actions without auth.
7. **Cost and latency:** tokens per turn × price, caching frequent questions, model routing, streaming.
8. **Monitoring:** unanswered-topic clusters (they show missing docs), a thumbs-down review queue, and drift when the product changes.`,
    rubric: ['Defines success and guardrail metrics', 'Chunking/indexing and hybrid retrieval', 'Grounded generation with citations and abstention', 'Separate retrieval and generation evals', 'LLM-as-judge validated with humans', 'Online A/B test', 'Safety (prompt injection, PII) and cost'],
    followups: ['Deflection went up but CSAT went down. Diagnose.', 'How do you build the eval set on day 1 with no labels?'],
    pitfalls: ['No evaluation plan beyond "looks good"', 'Trusting LLM-as-judge without human agreement', 'Ignoring "answer not in docs"'],
  },
  {
    id: 'mlsd-fraud', track: 'mlsd', diff: 2, trend: 'core', time: 30,
    formats: ['onsite'], roles: ['ml'],
    title: 'Real-time payment fraud detection',
    prompt: 'Design a system that scores card payments for fraud in under 50 ms. Labels (chargebacks) arrive 30–90 days later.',
    hints: ['Delayed labels', 'Velocity features', 'Who sets the threshold, and how?'],
    answer: `- **Decision:** approve / step-up (3-D Secure) / block. The threshold is set by cost: fraud loss vs a lost good sale vs friction.
- **Labels:** chargebacks arrive with a 30–90 day delay. Use fast proxy labels (confirmed fraud reports, step-up failures) for early signal. Train on matured windows only. Watch for **selection bias**: blocked transactions never get labels, so keep a small random holdout that is approved, or use rejection inference.
- **Features:**
  - velocity (transactions per card, device or IP in the last 1 min, 1 h, 24 h)
  - amount vs the user's usual
  - merchant risk, geo mismatch, device fingerprint, account age
  These need a **streaming feature store** to meet the 50 ms budget.
- **Model:** gradient-boosted trees as a strong, fast and explainable baseline. A rules engine runs alongside for known patterns and quick fixes.
- **Evaluation:** a time-based split. Precision/recall at the chosen threshold, and dollars of fraud caught vs good revenue declined.
- **Monitoring:** score drift, the alert rate per merchant, and adversarial shifts. Fraudsters adapt, so retrain often.`,
    rubric: ['Cost-based decision with multiple actions', 'Handles delayed labels', 'Recognises selection bias from blocked transactions', 'Velocity features + streaming feature store', 'Latency-aware model choice', 'Dollar-based evaluation and monitoring'],
    followups: ['How large should the random-approve holdout be and who pays for it?'],
    pitfalls: ['Ignoring label delay', 'Evaluating only on AUC'],
  },
  {
    id: 'mlsd-ecom-recs', track: 'mlsd', diff: 3, trend: 'core', time: 40,
    formats: ['onsite'], roles: ['ml', 'genai'],
    title: 'Design "Recommended for you" for an online shop',
    prompt: 'Design the system behind a "Recommended for you" row on an e-commerce home page with 2M products and 20M users. Cover candidates, ranking, cold start, evaluation and feedback loops.',
    hints: ['Retrieval (thousands) → ranking (hundreds) → business rules', 'Cold start for new users and new products', 'Which online metric decides?'],
    answer: `1. **Objective:** purchases (or revenue) per home-page visit from the row. Guardrails: diversity, return rate, latency, seller fairness.
2. **Candidate generation** (a few thousand from 2M products, mixed from several sources):
   - **two-tower embeddings** (user tower × item tower, approximate nearest-neighbour search such as FAISS/ScaNN)
   - item-to-item co-purchase ("bought together") from recent views
   - trending in the user's category
   - re-surfacing items from abandoned carts
3. **Ranking:** a GBM or neural model predicting P(click) and P(purchase | click).
   - Features: user history, item price, rating, stock, user×item affinity, recency of views, context (device, time).
   - Score = P(purchase) × margin, or tuned weights.
4. **Re-ranking:** remove out-of-stock and already-bought items (unless they are consumables), add diversity across categories, apply business boosts and caps.
5. **Cold start:**
   - **New users:** popular items by location or traffic source, then quick adaptation from in-session clicks.
   - **New products:** content features (text and image embeddings, category, price) in the item tower, plus a small **exploration** budget.
6. **Evaluation:**
   - offline: recall@k for retrieval, NDCG / AUC for ranking, on a **time-based** split
   - online: an A/B test on purchases per visit and revenue, plus guardrails
7. **Feedback loops:** the model only learns from what it showed (popularity bias). Counter it with exploration slots, logging propensities, and position-bias correction.
8. **Serving:** precompute user embeddings daily and update them in-session, keep a feature store, and target under 100 ms p95.`,
    rubric: ['Objective and guardrails', 'Multi-source candidate generation incl. embeddings', 'Ranking model with sensible features and objective', 'Re-ranking rules (stock, diversity)', 'Cold start for users and items', 'Offline time-split + online A/B', 'Feedback loop / exploration'],
    followups: ['How do you stop the row recommending what the user just bought?', 'How would you add an LLM to this system, and should you?'],
    pitfalls: ['Only collaborative filtering (fails cold start)', 'Random-split offline evaluation'],
  },
  {
    id: 'mlsd-search-ranking', track: 'mlsd', diff: 3, trend: 'rising', time: 40,
    formats: ['onsite'], roles: ['ml', 'genai'],
    title: 'Improve search ranking for a marketplace',
    prompt: 'Users search a second-hand marketplace ("iphone 13 128gb"). Many searches end without a click. Design how you would improve search ranking, including how to get labels and evaluate.',
    hints: ['Query understanding + retrieval + learning to rank', 'Clicks are biased labels', 'Interleaving'],
    answer: `1. **Diagnose first:** segment the searches with no click.
   - Zero results? (A recall problem: spelling, synonyms, other languages.)
   - Results shown but not clicked? (A ranking or relevance problem.)
   - Plain browsing?
2. **Query understanding:** spelling correction, synonyms ("iphone" = "айфон"), attribute extraction (model = 13, storage = 128 GB), and category prediction.
3. **Retrieval:** lexical (BM25) plus **semantic embeddings**, combined (hybrid). Filter by the extracted attributes and location.
4. **Learning to rank:** a LambdaMART / GBM ranker.
   - Features: text match scores, embedding similarity, price vs typical price for that model, listing freshness, photo quality, seller rating, distance.
5. **Labels:**
   - Clicks have **position bias**: top results get clicked because they're on top. Use click models or inverse-propensity weighting, randomize the top few positions a little, and use stronger signals (messages to the seller, purchases).
   - Add a **human-rated set** (query, listing → relevance 0–3) for offline NDCG.
6. **Evaluation:**
   - offline: NDCG@10 on the human set, and zero-result rate
   - online: **interleaving** (mix results from both rankers and see which one users click). It is far more sensitive than an A/B test for ranking changes. Then run an A/B test on search → message → purchase conversion.
7. **Guardrails:** latency, scam or low-quality listings rising, new sellers' exposure.`,
    rubric: ['Diagnoses zero-results vs bad ranking', 'Query understanding steps', 'Hybrid retrieval', 'LTR model and features', 'Handles click position bias; human relevance labels', 'Interleaving + A/B evaluation', 'Guardrails'],
    followups: ['How would you use an LLM to generate relevance labels, and how would you check them?'],
    pitfalls: ['Training on raw clicks as truth', 'Only offline metrics'],
  },
  {
    id: 'mlsd-eta', track: 'mlsd', diff: 2, trend: 'core', time: 30,
    formats: ['onsite'], roles: ['ml'],
    title: 'Predict delivery time (ETA) for food orders',
    prompt: 'Design the model that shows "Arrives in 25–35 min" at checkout in a food delivery app.',
    hints: ['ETA = prep + pickup wait + travel', 'Showing a range: quantiles', 'Being late costs more than being early'],
    answer: `- **Decompose:** ETA = restaurant **prep time** + courier assignment / **pickup wait** + **travel** time. Separate models are easier to debug, and one combined model can use them as features.
- **Features:**
  - restaurant (historical prep time by hour, current open orders)
  - basket size
  - courier supply nearby
  - distance and route
  - weather, time of day, day of week
  - real-time traffic
- **Target and loss:** the actual delivery time. Show a **range** by predicting quantiles (say the 20th and 80th percentile) with quantile loss, or predict a distribution.
- **Asymmetric cost:** late deliveries hurt satisfaction more than early ones, so the shown number leans pessimistic. But too pessimistic lowers conversion. Tune the quantile shown with an **A/B test** on conversion, lateness complaints and reorder rate.
- **Evaluation:**
  - MAE
  - **coverage**: does the 20–80% range contain the actual time about 60% of the time?
  - % of orders more than 10 minutes late
  - all of these per city and by hour
- **Serving:** under 100 ms at checkout. Real-time features from streaming. Update the estimate after the order (the courier is assigned, food is picked up).
- **Monitoring:** bias drift (we start being late on Friday nights), new restaurants (cold start from cuisine and area averages).`,
    rubric: ['Decomposes the ETA', 'Real-time and historical features', 'Quantile/interval prediction', 'Asymmetric cost and A/B testing the displayed value', 'Coverage and lateness metrics', 'Latency and updates after ordering'],
    followups: ['How do you handle restaurants that mark orders "ready" before they are?'],
    pitfalls: ['A single point estimate with MSE', 'Ignoring that the displayed ETA changes user behaviour'],
  },
  {
    id: 'mlsd-ads-ctr', track: 'mlsd', diff: 3, trend: 'core', time: 40,
    formats: ['onsite'], roles: ['ml'],
    title: 'Click prediction for an ads auction',
    prompt: 'Design the click-through-rate (pCTR) model used in an ads auction where ads are ranked by bid × pCTR. What is special compared with a normal classifier?',
    hints: ['Calibration matters, not just ranking', 'Very sparse high-cardinality features', 'Huge scale, fresh data'],
    answer: `**Why it is special:**
- Ranking and **price** use bid × pCTR, and advertisers pay per click. So pCTR must be **calibrated**: an overestimate means wrong winners and wrong prices. Log-loss and calibration matter more than AUC alone.
- Billions of impressions, with very sparse, high-cardinality features (user id, ad id, query, site).
- **Fresh data matters:** new ads arrive all the time, and CTR changes within hours.

**Design:**
- **Features:**
  - ad (id, advertiser, creative embeddings)
  - user (history, interests)
  - context (page, query, position, device)
  - crosses (user segment × ad category)
  - feature hashing / embeddings for the ids
- **Model:** logistic regression with feature crosses (a classic strong baseline), or deep CTR models (Wide & Deep, DCN, DeepFM). Train continuously or in frequent increments.
- **Position bias:** train with position as a feature, and predict at a fixed position for ranking.
- **Calibration:** check the reliability by segment. Apply a calibration layer and correct for negative downsampling.
- **New ads (cold start):** use advertiser and creative priors, plus exploration (e.g. UCB/Thompson on a small traffic share).
- **Evaluation:** normalized log-loss / calibration per segment offline. Online A/B tests on revenue, CTR, advertiser ROI and **user experience guardrails** (ad load, hides).
- **Delayed feedback** for conversions: model it or wait for labels to mature.`,
    rubric: ['Explains why calibration matters in auctions', 'Sparse features: hashing/embeddings/crosses', 'Model choice with baseline', 'Position bias handling', 'Cold start exploration', 'Log-loss/calibration and online metrics incl. user guardrails'],
    followups: ['How would you correct the model if you downsample negatives 10×?'],
    pitfalls: ['Optimizing only AUC', 'Ignoring position bias'],
  },
  {
    id: 'mlsd-moderation', track: 'mlsd', diff: 3, trend: 'rising', time: 35,
    formats: ['onsite'], roles: ['ml', 'genai'],
    title: 'Content moderation with ML and human reviewers',
    prompt: 'Design a system that detects hate speech in comments on a social app. Human reviewers can check 20,000 items per day; users post 5M comments per day.',
    hints: ['Thresholds: auto-remove, send to review, allow', 'Use reviewer capacity wisely', 'Precision/recall by language'],
    answer: `**Pipeline:**
1. **Classifier** (fine-tuned multilingual transformer, or an LLM-based classifier) outputs P(violating), plus a policy category.
2. **Three thresholds:**
   - **auto-remove** above a high-precision threshold (precision ≥ 98%)
   - **send to human review** in the uncertain band
   - **allow** below that
3. **Use the review capacity:** 20k reviews / 5M comments = 0.4% of traffic. Set the review band so its daily volume fits, and **rank the queue** by P(violating) × reach (views), so viral comments get reviewed first.
4. **Feedback:** reviewer decisions become training labels. Plus a **random sample** of allowed comments for unbiased recall estimates (otherwise you never see what you miss).

**Metrics:**
- precision of auto-removals
- recall estimated from the random sample
- prevalence (how many views of violating content per 10k views)
- appeal overturn rate
- all of these **per language and region**, since models are often much worse in low-resource languages

**Risks:**
- context and slang, reclaimed words, quotes or reporting about hate
- adversarial spelling
- bias against dialects
- reviewer wellbeing

Use LLMs carefully. They are good for policy-aware triage and explanations, but check cost and latency at 5M per day, and run calibration audits.`,
    rubric: ['Three-way decision with thresholds', 'Sizes review band from capacity (0.4%)', 'Prioritizes queue by severity × reach', 'Random sample for unbiased recall/prevalence', 'Metrics per language incl. appeals', 'Risks: context, adversarial, bias'],
    followups: ['A new slur spreads quickly. How does the system adapt within a day?'],
    pitfalls: ['A single threshold', 'Measuring recall only on reviewed items'],
  },
  {
    id: 'mlsd-churn-system', track: 'mlsd', diff: 2, trend: 'core', time: 30,
    formats: ['onsite', 'take-home'], roles: ['ml', 'product', 'analytics'],
    title: 'End-to-end churn prediction for a subscription app',
    prompt: 'Design a churn system for a subscription app: from the label definition to how retention teams use the scores, and how you prove it creates value.',
    hints: ['Define churn and the prediction window precisely', 'Point-in-time features', 'Value = incremental saves, not AUC'],
    answer: `1. **Label:** "subscription not renewed within 7 days after the period ends" (or no activity for 30 days, for free tiers). **Prediction point:** 14 days before renewal, which leaves time to act.
2. **Features (as of the prediction date only):**
   - usage trend (last 7 vs last 30 days)
   - features used
   - support tickets, payment failures
   - plan, tenure, price changes
   - engagement with emails
3. **Model:** a GBM. Time-based validation. Calibrated probabilities.
4. **Batch scoring** daily or weekly, written to the CRM. No real-time needs.
5. **Action:** retention teams target users with **high risk × high value**. Better still, target with **uplift** (who an offer actually saves). Different actions for different reasons: a payment failure → card update flow; low usage → onboarding content.
6. **Prove value:** a **randomized holdout**. Among targeted high-risk users, randomly give 20% no action. Incremental retention × customer value − cost of offers = ROI. AUC alone doesn't show value.
7. **Monitoring:** score drift, calibration, and the holdout effect each month.

Common pitfall: training on users who already received retention offers. Their outcomes reflect the offer, not the natural churn.`,
    rubric: ['Precise label and prediction window', 'Point-in-time features', 'Batch scoring into CRM', 'Action design by reason / value / uplift', 'Randomized holdout to measure incremental value', 'Monitoring and treatment contamination'],
    followups: ['How do you pick the prediction lead time?'],
    pitfalls: ['Reporting AUC as business value', 'Features computed after the prediction date'],
  },
  {
    id: 'mlsd-llm-cost-latency', track: 'mlsd', diff: 3, trend: 'new', time: 30,
    formats: ['onsite'], roles: ['genai', 'ml'],
    title: 'An LLM feature is too slow and too expensive',
    prompt: 'Your AI "summarize this document" feature has p95 latency of 14 s and costs $0.06 per summary. Product wants under 4 s and under $0.01. What do you change, and how do you make sure quality doesn\'t drop?',
    hints: ['Model routing and smaller models', 'Fewer tokens in and out', 'Caching and streaming', 'Eval set as the quality gate'],
    answer: `**Measure first:** split the latency into queueing, input processing (long input), generation (output tokens), and retries. Split the cost into input vs output tokens.

**Levers:**
1. **Fewer input tokens:** strip boilerplate, chunk the document and summarise only relevant sections, map-reduce on smaller chunks in parallel. Cost falls roughly in proportion.
2. **Fewer output tokens:** a target length ("5 bullets, max 120 words"). Output tokens are slower and usually cost more per token.
3. **Model routing:** a small, cheap model for short and simple documents. The large model only for long or complex ones, detected by length or a classifier. Or **distil / fine-tune** a small model on the large model's outputs.
4. **Caching:** cache summaries of the same document (hash), and use prompt or prefix caching for the shared system prompt.
5. **Streaming:** show tokens as they arrive. *Perceived* latency drops to the time to the first token.
6. **Infrastructure:** batching, a region close to users, avoiding retries through better timeouts.

**Quality gate:** before each change, run the **offline eval set**:
- faithfulness, coverage of key points, length
- LLM-as-judge validated on human labels, plus a human spot check
- pairwise win rate vs the current version must not drop below a set threshold, such as ≥ 45% (not worse beyond noise)

Then A/B test on summary usage, thumbs down and edits, with cost per user as a metric.`,
    rubric: ['Breaks down latency and cost first', 'Input and output token reduction', 'Routing / smaller or distilled model', 'Caching and streaming', 'Offline eval set as quality gate with a threshold', 'Online A/B with cost as a metric'],
    followups: ['How do you estimate the monthly bill before launch?'],
    pitfalls: ['Switching to a smaller model with no evaluation', 'Optimizing average latency, not p95'],
  },
];

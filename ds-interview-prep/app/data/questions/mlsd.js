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
];

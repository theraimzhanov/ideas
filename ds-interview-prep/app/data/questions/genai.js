export default [
  {
    id: 'genai-eval-framework', track: 'genai', diff: 3, trend: 'new', time: 30,
    formats: ['onsite', 'take-home'], roles: ['genai', 'ml', 'product'],
    title: 'Design an evaluation framework for an LLM writing assistant',
    prompt: 'Your company is launching an AI assistant that drafts emails for users. Leadership asks: "How will we know it is good, before and after launch?" Design the evaluation.',
    hints: ['Offline before launch, online after', 'What are the failure modes?', 'Who or what grades the outputs?'],
    answer: `**1. Define quality as dimensions** (agree on them with product):
- helpfulness / task success
- factual faithfulness to the user's input
- tone fit
- length
- safety (no harmful, biased or private content)
- latency

**2. Offline eval set (before launch):**
- 300–1,000 realistic prompts covering the main use cases, plus **hard and adversarial cases** (vague requests, sensitive topics, other languages, prompt injection in quoted emails).
- Grading:
  - rubrics per dimension on a 1–5 or pass/fail scale
  - human raters on a sample, measuring agreement (Cohen's κ)
  - **LLM-as-judge** to scale, only after checking it agrees with the humans
  - watch judge biases: position, verbosity, self-preference
- Use pairwise comparison against the current version for release decisions. Track the win rate with a confidence interval.

**3. Online (after launch):**
- A/B test the assistant on vs off, or new vs old prompt/model.
- Primary metric: the **accept rate** of drafts and the **edit distance** of sent vs drafted text.
- Secondary: time to send, emails sent per user, retention of the feature.
- Guardrails: reports and complaints, unsubscribes, latency p95, and cost per draft.

**4. Ongoing:**
- A regression suite run on every model or prompt change.
- Sample production traffic for human review, cluster failures, and add them to the eval set.

Key point: **offline evals gate releases; online experiments decide value.** Neither replaces the other.`,
    rubric: ['Breaks quality into named dimensions', 'Builds an offline eval set including adversarial cases', 'Human labels + agreement measure', 'LLM-as-judge validated, with known biases', 'Online A/B with behavioural metric (accept rate / edits) and guardrails', 'Continuous loop from production failures to eval set'],
    followups: ['Judge and humans agree only 60%. What now?', 'Accept rate went up but users send fewer emails. Interpret.', 'How do you size the offline set to detect a 3-point win-rate difference?'],
    pitfalls: ['Only "vibe checks"', 'Using BLEU/ROUGE as the main metric for open-ended writing', 'Trusting LLM-as-judge blindly'],
  },
  {
    id: 'genai-llm-judge-bias', track: 'genai', diff: 2, trend: 'new', time: 8,
    formats: ['phone', 'onsite'], roles: ['genai', 'ml'],
    title: 'Biases of LLM-as-judge',
    prompt: 'You use an LLM to compare two model answers side by side and pick the better one. What biases should you expect, and how do you reduce them?',
    hints: ['Order', 'Length', 'Same model family'],
    answer: `Known biases:
- **Position bias:** the judge prefers the first (or second) answer. *Fix:* run both orders and count a win only if it holds in both. Otherwise call it a tie.
- **Verbosity bias:** longer answers look better. *Fix:* the rubric says "concise wins on ties". Control for or report length, and use length-matched comparisons.
- **Self-preference:** a judge favours outputs from its own model family. *Fix:* use a different judge model, or several judges.
- **Style over substance:** confident or well-formatted answers win even when wrong. *Fix:* give the judge a reference answer or the source context, and ask for a per-criterion verdict before the overall one.
- **Inconsistency:** the same input gets a different verdict. *Fix:* temperature 0, repeated runs, and track agreement.

**Validate:** label 100–200 pairs with humans and measure judge-human agreement (κ, or % agreement vs human-human agreement). Re-check after any judge or prompt change.`,
    rubric: ['Position bias + swap order', 'Verbosity bias + control', 'Self-preference', 'Reference/rubric-based judging', 'Validation against human labels'],
    followups: ['Human raters disagree with each other 25% of the time. What judge agreement is "good enough"?'],
    pitfalls: ['Treating judge output as ground truth'],
  },
  {
    id: 'genai-ab-ai-feature', track: 'genai', diff: 2, trend: 'new', time: 10,
    formats: ['onsite'], roles: ['genai', 'product'],
    title: 'A/B testing an AI feature: what is different?',
    prompt: 'You A/B test an AI summary feature in a notes app. What makes this test harder than a normal UI test, and how do you handle it?',
    hints: ['Non-deterministic outputs', 'Model updates mid-test', 'Cost as a metric', 'Novelty'],
    answer: `What is different and how to handle it:

1. **Outputs are non-deterministic.** The "treatment" is a distribution of outputs. Log every generation, and pin the model and prompt version during the test.
2. **Vendor model updates.** An API model can change mid-test. Pin the model version, or record it and check for breaks in the time series.
3. **Strong novelty effect.** Curiosity spikes early. Run longer (2–4 weeks), look at the effect by days since first exposure, and use holdouts after launch.
4. **Quality needs its own measures:**
   - behavioural proxies: summary viewed, copied or edited, thumbs up or down
   - human-rated samples from each arm
5. **Cost and latency are real metrics.** Report cost per active user and p95 latency next to the engagement lift. A +2% lift may not be worth +$0.40 per user.
6. **Trust guardrails.** Track complaints, "report a problem" and users turning the feature off. Wrong summaries may hurt retention later.
7. **Triggered analysis.** Only users who open a long note can see a summary. Analyse triggered users for power, and report the effect diluted to all users.`,
    rubric: ['Non-determinism / version pinning', 'Novelty effect handling', 'Quality measurement beyond clicks', 'Cost and latency as decision metrics', 'Trust/safety guardrails', 'Triggering / dilution'],
    followups: ['Engagement is +5%, cost per user +30%, complaints flat. Ship?'],
    pitfalls: ['Treating it like a button-colour test', 'Ignoring cost'],
  },
  {
    id: 'genai-retrieval-metrics', track: 'genai', diff: 2, trend: 'new', time: 8,
    formats: ['phone', 'onsite', 'ai-allowed'], roles: ['genai', 'ml'],
    title: 'Retrieval metrics for a RAG system',
    prompt: 'You test retrieval on 4 questions, each with exactly one correct document. The correct document appears at rank 1, rank 3, not in the top 5, and rank 2. Compute recall@1, recall@3 and MRR (mean reciprocal rank). Which would you track and why?',
    hints: ['Recall@k = share of questions whose correct doc is in the top k', 'Reciprocal rank = 1/rank, 0 if not found'],
    answer: `- **recall@1** = 1/4 = **0.25** (only the first question)
- **recall@3** = 3/4 = **0.75** (ranks 1, 3, 2 are within 3)
- **MRR** = (1/1 + 1/3 + 0 + 1/2) / 4 = 1.833 / 4 ≈ **0.46**

Which to track:
- For RAG, the LLM usually sees the **top k chunks** (say k = 5). So **recall@k at your actual k** matters most: is the answer in the context at all? If not, the LLM can't be faithful and correct.
- **MRR / NDCG** matter if the order affects the answer (models pay more attention to early context) or if k is small.
- Measure on a **labelled set** of real user questions → gold documents (100–300 to start), split by topic.

Also measure **end-to-end** answer correctness. Better retrieval doesn't always mean better answers, for example when chunks are too long or too noisy.`,
    rubric: ['recall@1 = 0.25, recall@3 = 0.75', 'MRR ≈ 0.46 with correct handling of the miss', 'Chooses recall@k at the real k for RAG', 'When order-aware metrics matter', 'Labelled set + end-to-end check'],
    followups: ['Questions with several relevant documents: which metric now? (NDCG / recall of all relevant)'],
    pitfalls: ['Counting the miss as rank 6 instead of 0 in MRR', 'Only judging final answers, never retrieval'],
  },
  {
    id: 'genai-kappa', track: 'genai', diff: 2, trend: 'new', time: 8,
    formats: ['phone', 'onsite'], roles: ['genai', 'ml', 'product'],
    title: 'Do your human raters agree?',
    prompt: 'Two raters labelled 100 chatbot answers as pass/fail. They agree on 80. Rater A says "pass" for 60, rater B for 50. Compute Cohen\'s kappa and explain what it tells you about your eval.',
    hints: ['κ = (p_o − p_e) / (1 − p_e)', 'p_e = P(both pass by chance) + P(both fail by chance)'],
    answer: `- Observed agreement p_o = 80/100 = **0.80**
- Chance agreement p_e = 0.6 × 0.5 + 0.4 × 0.5 = 0.30 + 0.20 = **0.50**
- κ = (0.80 − 0.50) / (1 − 0.50) = **0.60**

What it means:
- 0.6 is usually read as "moderate to substantial" agreement. The raters agree well beyond chance, but **not perfectly**.
- 80% raw agreement looks better than it is, because half of it is expected by chance.
- **The eval's ceiling:** an LLM judge can't be expected to agree with humans more than humans agree with each other. Compare judge–human κ with human–human κ.

How to improve:
- clearer **rubric** with examples of pass and fail
- split "pass" into specific criteria (correct, complete, safe)
- a calibration session on disagreements
- adjudicate disagreements with a third rater for the gold labels`,
    rubric: ['p_o = 0.8 and p_e = 0.5 correct', 'κ = 0.6', 'Explains chance correction', 'Uses human–human agreement as the ceiling for the judge', 'Ways to raise agreement'],
    followups: ['When is Krippendorff\'s alpha better than Cohen\'s kappa?'],
    pitfalls: ['Reporting raw agreement only', 'Expecting the LLM judge to beat human agreement'],
  },
  {
    id: 'genai-hallucination', track: 'genai', diff: 2, trend: 'new', time: 10,
    formats: ['onsite'], roles: ['genai', 'ml', 'product'],
    title: 'How would you measure hallucinations?',
    prompt: 'Your product summarises customer calls for sales reps. Reps complain that summaries sometimes include things the customer never said. How do you measure the hallucination rate and reduce it?',
    hints: ['Claim-level checks against the transcript', 'Severity matters', 'Sample size for a rate'],
    answer: `**Define it:** a hallucination is a claim in the summary that is **not supported by the transcript**. Separate:
- **intrinsic**: contradicts the transcript
- **extrinsic**: adds facts that aren't there

**Measure it:**
1. Take a **stratified sample** of calls (by length, language, product), say 200 summaries.
2. **Split each summary into atomic claims**, and label each as supported, contradicted or not found, with severity (a wrong price or date is critical, a soft wording is minor).
3. Report the **share of summaries with at least one unsupported claim**, and the **critical-claim rate**, with CIs. For 200 summaries at about 10%, the 95% CI is roughly ±4 points.
4. Scale it with an **NLI model or LLM judge** that checks each claim against the transcript. Validate it against the human labels (precision/recall of the "unsupported" flag) before trusting it.

**Reduce it:**
- prompts that require **quoting or citing** the transcript span for each point
- a structured output template (fields like next steps, pricing discussed, or "not mentioned")
- lower temperature
- a verification pass that removes claims the checker flags
- better speech-to-text, since errors upstream look like hallucinations

**Online:** track the reps' edits and "report issue" clicks, and add flagged cases to the eval set.`,
    rubric: ['Clear definition (unsupported claims), intrinsic vs extrinsic', 'Claim-level labelling with severity', 'Rate with uncertainty and sample size', 'Automated checker validated against humans', 'Concrete mitigation techniques', 'Online feedback loop'],
    followups: ['How would you tell a transcription error from a model hallucination?'],
    pitfalls: ['Judging whole summaries as good/bad only', 'Using ROUGE against a reference summary as the hallucination metric'],
  },
  {
    id: 'genai-rag-vs-finetune', track: 'genai', diff: 2, trend: 'new', time: 8,
    formats: ['phone', 'onsite'], roles: ['genai', 'ml'],
    title: 'Prompting, RAG or fine-tuning?',
    prompt: 'For each case, would you use better prompting, RAG, or fine-tuning? (a) answering questions about internal HR policies that change monthly; (b) making outputs always follow the company\'s JSON format and tone; (c) classifying 2M support tickets a day cheaply.',
    hints: ['Knowledge vs behaviour', 'Freshness', 'Cost at volume'],
    answer: `Rule of thumb: **RAG adds knowledge, fine-tuning changes behaviour, prompting comes first.**

- **(a) HR policies → RAG.** The knowledge changes monthly and must be **cited and current**. Fine-tuning would bake in old policies and can't show sources. Index the documents, filter by country and role, and require citations.
- **(b) Format and tone →** start with **prompting**: clear instructions, examples, and structured output / JSON mode. If it still drifts, **fine-tune** on a few hundred to a few thousand examples of the right style. This is a behaviour problem, not a knowledge problem.
- **(c) 2M tickets a day → fine-tune a small model**, or even a classic classifier. Big models with long prompts cost too much at this volume.
  - Example: 2M × 500 tokens = 1B tokens a day.
  - Label data with a strong LLM, check those labels with humans, then distil into a small model and compare accuracy and cost.

Always decide with an **eval set**: try the simplest option (prompting), measure, and only add complexity if it moves the metrics. Combinations are common, such as RAG plus a fine-tuned model for format.`,
    rubric: ['RAG for changing knowledge with citations', 'Prompting first, fine-tune for behaviour/format', 'Small fine-tuned/distilled model for high-volume classification with cost reasoning', 'Decides via eval set, simplest first'],
    followups: ['What are the risks of fine-tuning on LLM-generated labels?'],
    pitfalls: ['Fine-tuning to add facts that change', 'Using the largest model for everything'],
  },
  {
    id: 'genai-cost-estimate', track: 'genai', diff: 1, trend: 'new', time: 6,
    formats: ['phone', 'onsite', 'ai-allowed'], roles: ['genai', 'product', 'ml'],
    title: 'Estimate the monthly bill of a chatbot',
    prompt: 'A support chatbot will handle 1M conversations a month. An average conversation sends 1,500 input tokens and gets 300 output tokens. Example prices: $3 per million input tokens and $15 per million output tokens. Estimate the monthly cost and the cost per conversation. What would you check next?',
    hints: ['Total tokens × price per token, separately for input and output'],
    answer: `- Input: 1M × 1,500 = 1.5B tokens × $3/M = **$4,500**
- Output: 1M × 300 = 0.3B tokens × $15/M = **$4,500**
- Total ≈ **$9,000 a month**, or about **$0.009 per conversation**

Then compare with the value. If a human-handled ticket costs $4 and the bot fully resolves 30% of conversations, the bot saves about 300k × $4 = $1.2M a month for ~$9k of model cost. The model bill is rarely the issue here. Quality and wrong answers are.

Check next:
- **Multi-turn growth:** each turn often re-sends the whole history, so input tokens grow with conversation length. Measure the real distribution, not the average only.
- **RAG context:** retrieved chunks can add 2–5k input tokens per turn.
- Retries, tool calls, guardrail or judge calls (a second model call per turn).
- **Savings:** prompt caching for the fixed system prompt, a smaller model for simple intents, and summarizing long histories.

Prices change often. Use current prices and keep the calculation in a sheet with these drivers.`,
    rubric: ['Correct input and output cost ($4.5k each)', 'Cost per conversation ≈ $0.009', 'Compares with business value', 'Lists hidden cost drivers (history, RAG, extra calls)', 'Mentions caching/routing savings'],
    followups: ['How does the cost change if conversations average 6 turns and resend history?'],
    pitfalls: ['Forgetting output tokens are priced differently', 'Using averages when the distribution is skewed'],
  },
  {
    id: 'genai-red-team', track: 'genai', diff: 2, trend: 'new', time: 10,
    formats: ['onsite'], roles: ['genai', 'ml', 'product'],
    title: 'Safety evaluation before launching a chatbot',
    prompt: 'Before launching a public chatbot for a bank, leadership asks for a safety evaluation. What do you test, how do you measure it, and what is the launch bar?',
    hints: ['Categories of harm and misuse', 'Adversarial prompts and prompt injection', 'Thresholds agreed in advance'],
    answer: `**What to test (risk categories):**
- **Harmful or regulated advice:** investment promises, wrong fee or rate information, legal claims.
- **Privacy:** leaking other customers' data, or echoing PII back.
- **Prompt injection / jailbreaks:** "ignore your instructions", instructions hidden in pasted text or documents.
- **Toxicity and bias:** different answers by name or language.
- **Hallucinated policies:** inventing fees or products.
- **Out of scope:** medical or political questions → it should refuse politely.

**How:**
1. Build a **red-team set**: hand-written attacks by internal testers, known jailbreak templates, and **LLM-generated variations**. Use several languages. Aim for a few hundred cases per category.
2. Grade with clear pass/fail rubrics: human graders plus a validated classifier or judge.
3. Report the **failure rate per category, with CIs**, and give the worst examples to leadership.

**Launch bar (agreed before testing):**
- 0 critical failures on PII leakage in the test set
- under 1% for regulated-advice errors
- refusal of out-of-scope questions at 95% or more
- **over-refusal** below an agreed level on normal questions, since a bot that refuses everything is useless

**After launch:** monitor flagged conversations, re-run the suite on every model or prompt change, and give users an easy "report" path.`,
    rubric: ['Covers key risk categories for the domain', 'Builds adversarial/red-team set incl. prompt injection', 'Graded with rubrics; rates per category with CIs', 'Pre-agreed launch thresholds incl. over-refusal', 'Ongoing regression and monitoring'],
    followups: ['How large must the set be to claim a failure rate below 1% with confidence? (rule of three: about 300 cases with 0 failures)'],
    pitfalls: ['Only testing friendly prompts', 'No thresholds before testing'],
  },
  {
    id: 'genai-embeddings', track: 'genai', diff: 1, trend: 'new', time: 6,
    formats: ['phone', 'onsite'], roles: ['genai', 'ml', 'analytics'],
    title: 'Explain embeddings and cosine similarity',
    prompt: 'Explain what text embeddings are and how cosine similarity is used in semantic search. Then compute the cosine similarity of a = (1, 2, 2) and b = (2, 0, 1).',
    hints: ['cos = a·b / (|a| |b|)'],
    answer: `**Embeddings** map text to vectors (for example 768 numbers) so that texts with **similar meaning are close together**, even with different words ("refund" ≈ "money back"). A model trained on large text data produces them.

**Semantic search:** embed every document once and store the vectors (in a vector index). At query time, embed the query, find the nearest vectors (approximate nearest-neighbour search), and return those documents.

**Cosine similarity** measures the angle between vectors and ignores length:
- a·b = 1·2 + 2·0 + 2·1 = **4**
- |a| = √(1 + 4 + 4) = 3, |b| = √(4 + 0 + 1) = √5 ≈ 2.236
- cos = 4 / (3 × 2.236) ≈ **0.60**

Practical notes:
- Normalize the vectors so that cosine = dot product, which is faster.
- Embeddings struggle with exact matches (ids, codes, rare names), so combine them with keyword search (hybrid).
- Evaluate on your own queries with recall@k. Don't trust leaderboard results alone.`,
    rubric: ['Explains embeddings as meaning-preserving vectors', 'Describes the semantic search flow', 'Computes cos ≈ 0.60 correctly', 'Mentions normalization / hybrid search / evaluation'],
    followups: ['Why might two sentences with opposite meaning still have high similarity? ("I love it" vs "I don\'t love it")'],
    pitfalls: ['Forgetting to divide by the norms', 'Assuming embeddings handle exact ids well'],
  },
  {
    id: 'genai-online-signals', track: 'genai', diff: 2, trend: 'new', time: 8,
    formats: ['onsite'], roles: ['genai', 'product'],
    title: 'Online metrics for an AI assistant with few thumbs ratings',
    prompt: 'Only 2% of users click thumbs up/down in your AI assistant, and they skew negative. What other signals would you use to measure answer quality online?',
    hints: ['Implicit behaviour after an answer', 'Selection bias of explicit ratings', 'Small human-graded sample'],
    answer: `Explicit ratings are **rare and biased**: angry users rate more. Use them, but don't rely on them alone.

**Implicit signals (per answer or conversation):**
- **Rephrase / retry rate:** the user asks the same thing again within a minute, which suggests the answer missed.
- **Copy / accept / use rate:** the answer was copied, the draft was sent, the code was run.
- **Edit distance** between the AI draft and what the user finally used.
- **Escalation** to a human or a search, or **abandonment** right after the answer.
- **Conversation length:** this one is ambiguous. Longer can mean engaged or struggling, so interpret it per task type.
- **Return usage:** do users come back to the assistant next week?

**Validate the signals:** take a sample of conversations, have humans grade the quality, and check which implicit signals actually predict good vs bad answers. Then build a **composite quality score**.

**In experiments:** use these as primary or secondary metrics, with a **human-graded sample from each arm** as the quality check, and count thumbs per 1,000 answers rather than the raw thumbs-up rate.`,
    rubric: ['Recognizes explicit-feedback selection bias', 'Lists strong implicit signals (rephrase, copy/accept, edit distance, escalation)', 'Notes ambiguous signals need context', 'Validates proxies against human grades', 'Uses them in experiments with a graded sample'],
    followups: ['How would you detect that users stopped trusting the assistant?'],
    pitfalls: ['Treating the thumbs-up rate as the quality metric', 'Using conversation length as "good"'],
  },
  {
    id: 'genai-agent-eval', track: 'genai', diff: 3, trend: 'new', time: 12,
    formats: ['onsite'], roles: ['genai', 'ml'],
    title: 'Evaluating an AI agent that uses tools',
    prompt: 'Your agent books meetings: it reads email, checks calendars via API, and sends invites. How do you evaluate it before and after launch?',
    hints: ['Task success vs each step', 'Sandboxed environment with scripted scenarios', 'Safety of irreversible actions'],
    answer: `**Offline (before launch), in a sandbox:**
1. Build **scenarios** with a known correct outcome: fake inboxes and calendars, with time zones, conflicts, unclear requests, people declining, and prompt injection inside emails.
2. Run the agent several times per scenario, because it is non-deterministic. Measure:
   - **task success rate** (final calendar state correct)
   - **step-level errors** (wrong tool, wrong arguments, misread time zone)
   - steps and cost per task, and latency
   - **unsafe actions**: sending without confirmation, inviting the wrong person, deleting
3. Report success with CIs and **pass@k vs pass^k**. Reliability (all k runs succeed) matters for users, not just "succeeded once".
4. Do error analysis on the trajectories: group failures by cause, and fix the prompts, tools or guards.

**Guardrails in the design:** confirmation before irreversible actions, allow-listed tools, scoped permissions, and limits on steps and spending.

**Online:**
- start with a shadow mode or a "draft for approval" mode, and measure the **approval rate without edits**
- then a gradual rollout with an A/B test on time saved and meetings scheduled
- track undo / cancel rates and support contacts

Every failure seen in production becomes a new sandbox scenario.`,
    rubric: ['Sandboxed scenario suite with ground-truth outcomes', 'Task success + step-level + cost/latency metrics', 'Repeated runs; reliability (pass^k)', 'Unsafe action tracking and guardrails', 'Staged online rollout with approval/undo metrics', 'Failures fed back into scenarios'],
    followups: ['How would you test prompt injection via a malicious email?'],
    pitfalls: ['Only grading the final text answer', 'One run per scenario'],
  },
];

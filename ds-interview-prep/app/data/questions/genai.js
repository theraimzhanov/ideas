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
];

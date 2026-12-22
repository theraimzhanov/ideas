# How data science interviews are changing (research, Dec 2026)

This research shapes what the workspace teaches and how it lets you practise.

**Evidence ratings:**
- 🟢 Confirmed by the company or by several independent reports.
- 🟡 Reported by several prep or vendor sources, but no primary source was found.
- 🔴 A single source, or a figure with no clear origin. Treat it as a hint only.

## 1. AI is now allowed in some rounds, and the rules differ per round 🟢/🟡

- **Meta, AI-enabled coding round** 🟢
  - Meta confirmed a pilot that lets candidates use an AI assistant in coding interviews.
  - Meta's stated reasons: it is "more representative of the developer environment", and it makes LLM cheating less useful.
  - Later reports say that since Oct 2025 it replaces one of the two onsite coding rounds: 60 minutes in CoderPad with a built-in assistant. 🟡
- **Google** 🔴: reported to be piloting an AI-assisted coding round in 2026. Dates differ between sources.
- **Mixed policies at other companies** 🟡
  - AI allowed on the take-home, then a live defence or review of the work with no AI. Reported for OpenAI DS, Deliveroo and Datadog.
  - Most live SQL and algorithm rounds still ban AI.
- **What gets graded changes** 🟡
  - The prompt moves from "write the query" to "here's a query (often AI-written): find what's wrong with it".
  - Interviewers grade how you steer, check and correct the AI.

**→ Design lessons**
- Every question is tagged with the round types it fits.
- A new **AI-collaboration track** holds code review drills: buggy "AI-written" SQL and pandas you must debug.
- A **with AI / without AI** switch in mock rounds.

## 2. Take-homes are shrinking or turning into "defend your work" 🟡

- Take-homes are moving to realistic tasks: messy real datasets, product scenarios, extending a small analysis.
- Many companies now add a **mandatory live defence**: they ask you why you chose each step.
- Trust gap 🔴: one report (citing Karat) says 79% of leaders trust live rounds but only 45% trust take-homes.

**→ Design lesson:** a **Take-home defence** mock round of "why X, not Y?" follow-ups. Every question has follow-ups you must answer out loud.

## 3. In-person rounds are coming back 🟡

- The most repeated figure: in-person rounds rose from 24% (2022) to 38% (2025). The main reason given is AI cheating on remote calls.
- In-person rounds favour talking through your reasoning, whiteboard stats, and product cases with no notes.

**→ Design lessons**
- Mock rounds have a timer and **voice recording**, saved only on your device, so you practise speaking and not just typing.
- A "no notes" mode hides hints.

## 4. GenAI / LLM evaluation is its own category 🟡

- "Design an evaluation framework for an LLM assistant" is called the 2026 version of "design a data warehouse".
- ML system design moves to "design an LLM-based system", with follow-ups on retrieval, hallucination, latency and cost.
- Common topics:
  - RAG
  - offline and online evals
  - LLM-as-judge and its biases
  - human labelling and agreement
  - A/B testing AI features
  - guardrail metrics
  - prompt vs fine-tune trade-offs

**→ Design lesson:** a **GenAI & LLM evaluation track** and a **GenAI DS** mock round.

## 5. Product sense and experimentation stay the core, and causal inference is rising 🟡

- Meta-style product DS loops are still 4 × 45 min: analytical execution, product sense/metrics, SQL and behavioural.
- Candidates must define success metrics, diagnose metric movements, and propose experiments.
- Guides and candidate reports say causal inference takes a larger share: DiD, geo experiments, propensity scores and synthetic control.
- Experimentation questions go deeper:
  - CUPED and variance reduction
  - sequential testing / peeking
  - SRM (sample ratio mismatch)
  - network effects and interference

**→ Design lessons**
- Separate **Experimentation** and **Causal inference** tracks.
- A metric-diagnosis drill pattern: "metric X dropped 8%, what do you do?"

## 6. Live rounds test judgment more than recall 🟡

Since AI can recall definitions, live time goes to three things:
- business framing
- picking metrics and trade-offs
- messy, open investigations

**→ Design lessons**
- Answers come with a **rubric**: what an interviewer checks for, and common mistakes.
- You grade yourself against the rubric, not just right or wrong.

## What this means for the workspace

| Market change | Feature in the workspace |
|---|---|
| AI allowed in some rounds | AI-collaboration track with code review drills; mock rounds with or without AI |
| Take-home + live defence | Take-home defence round; follow-ups on every question |
| In-person comeback | Timer, voice recording, no-notes mode |
| GenAI evaluation category | GenAI & LLM evaluation track; GenAI DS round |
| Causal inference rising | Separate causal inference track; metric-diagnosis drills |
| Judgment over recall | Rubrics and common mistakes on every question; self-grading |
| Tracks are uneven per role | Study planner weights tracks by role (product / ML / GenAI / analytics) |

## Sources

- [KDnuggets: The Data Science Interview in 2026: What's Changed and How to Prepare](https://www.kdnuggets.com/the-data-science-interview-in-2026-whats-changed-and-how-to-prepare)
- [StrataScratch: How AI Changed the Data Science Interview](https://www.stratascratch.com/blog/how-ai-changed-the-data-science-interview)
- [Towards Data Science: Rethinking Data Science Interviews in the Age of AI](https://towardsdatascience.com/rethinking-data-science-interviews-in-the-age-of-ai/)
- [Interview Query: State of Interviewing 2025](https://www.interviewquery.com/p/ai-interview-trends-tech-hiring-2025)
- [The Data Science Interview Stopped Being About the Model](https://datasistah.substack.com/p/the-data-science-interview-stopped)
- [How AI Is Changing Data Science Interviews (futureproofds)](https://read.futureproofds.com/p/how-ai-is-changing-data-science-interviews)
- [AI engineering field guide: interview trends (GitHub)](https://github.com/alexeygrigorev/ai-engineering-field-guide/blob/main/interview/05-trends.md)
- [404 Media: Meta is going to let job candidates use AI during coding tests](https://www.404media.co/meta-is-going-to-let-job-candidates-use-ai-during-coding-tests/)
- [TechRadar: Meta will let candidates use AI in some job interviews](https://www.techradar.com/pro/meta-is-going-to-let-candidates-use-ai-in-job-interviews)
- [CoderPad: AI in the interview is not cheating, it is the job, according to Meta](https://coderpad.io/blog/hiring-developers/ai-in-the-interview-is-not-cheating-it-is-the-job-according-to-meta/)
- [interviewing.io: How to use AI in Meta's AI-assisted coding interview](https://interviewing.io/blog/how-to-use-ai-in-meta-s-ai-assisted-coding-interview-with-real-prompts-and-examples)
- [Google's AI-Assisted Coding Interview: What Changes in 2026](https://www.amigohelp.ai/blog/google-ai-assisted-coding-interview/) 🔴
- [Exponent: Google Data Scientist interview](https://www.tryexponent.com/guides/google-data-scientist-interview)
- [Exponent: Meta Data Scientist interview](https://www.tryexponent.com/guides/meta-data-scientist-interview)
- [Codemia: Meta data scientist guide](https://codemia.io/guides/meta-data-scientist)
- [DataInterview: Product Data Scientist interview prep](https://www.datainterview.com/blog/product-data-scientist-interview-prep)

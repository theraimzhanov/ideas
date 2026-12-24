export default [
  {
    id: 'beh-influence', track: 'behavioral', diff: 2, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Tell me about a time your analysis changed a decision',
    prompt: 'Tell me about a time your data work changed what the team decided to do.',
    hints: ['STAR: Situation, Task, Action, Result', 'Quantify the result', 'Show how you persuaded people, not just the analysis'],
    answer: `Use **STAR** and spend most of the time on **Action** (about 60%).

- **Situation (1–2 sentences):** the context and what was at stake. "Our team planned to expand the referral bonus to all markets; budget $400k."
- **Task:** your role. "I was asked to confirm the expected ROI."
- **Action:** what *you* did.
  - the analysis (for example, found that referral users in two markets churned at 2× the rate)
  - how you checked it
  - how you shared it: who you talked to first, and how you handled pushback
- **Result:** numbers and the decision. "We expanded to 3 markets instead of 8, saved ~$250k, and ROI was 1.6× vs a projected 0.9×." Also what you learned.

Tips:
- Prepare 6–8 stories that each cover several competencies.
- Say "I", not "we", for your part.
- Have a 2-minute and a 5-minute version.`,
    rubric: ['Clear situation and stakes', 'Own actions are specific (I, not we)', 'Shows stakeholder handling/persuasion', 'Quantified result', 'Reflection / learning'],
    followups: ['What would you do differently?', 'What was the strongest objection, and how did you answer it?'],
    pitfalls: ['All situation, no action', 'No numbers', 'Team "we" hides your contribution'],
  },
  {
    id: 'beh-takehome-defence', track: 'behavioral', diff: 2, trend: 'rising', time: 15,
    formats: ['take-home'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Take-home defence: "Why did you choose that?"',
    prompt: 'In the live review of your take-home, the interviewer asks: "Why did you drop the rows with missing income? And did you use AI for any part of this?"',
    hints: ['Show you considered alternatives', 'Be honest and specific about AI use', 'Quantify the effect of your choice'],
    answer: `They test whether **you** understand and own your work, especially now that AI help is common.

**On the choice:**
- Say what you saw. "12% of rows were missing income, mostly from the mobile signup flow, so not random."
- Name the alternatives you considered: dropping rows, imputing the median, a missing-indicator feature, model-based imputation.
- Say why you chose what you did, and its impact. "I compared dropping vs imputing with an indicator. The AUC was 0.81 vs 0.83, and dropping biased the sample toward desktop users. In hindsight, the indicator approach is better, and I'd switch."
- Admitting a better option is a plus. Defending a weak choice is a minus.

**On AI use** (follow the company's stated policy):
- Be honest and specific. "I used an assistant to draft the plotting code and a first version of the feature pipeline. I rewrote the join logic after finding that it duplicated rows, and checked the row counts."
- Show that you **verified** the AI's work.

**Prepare:** before the review, list every decision in your notebook with the alternative and the reason. Expect "what would you do with 2 more weeks?"`,
    rubric: ['Explains the data-driven reason for the choice', 'Names alternatives considered', 'Quantifies or tests the impact', 'Honest, specific about AI use and verification', 'Open to a better approach'],
    followups: ['What would you do with 2 more weeks?', 'Which result are you least confident in?'],
    pitfalls: ['"It\'s standard practice"', 'Vague or defensive about AI use', 'Unable to explain code in your own submission'],
  },
  {
    id: 'beh-failure', track: 'behavioral', diff: 1, trend: 'core', time: 5,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Tell me about a mistake you made',
    prompt: 'Tell me about a time you made a mistake in an analysis or model. What happened?',
    hints: ['A real mistake with real impact', 'Focus on detection, fix and the process change'],
    answer: `Pick a **real** mistake with modest but real consequences, and own it fully. Then show the change you made so it can't happen again.

Example structure:
- **What happened:** "I reported a +6% lift from a pricing test. Two days later I found the treatment group included internal test accounts."
- **How you found it and acted:** "I noticed the order count was too high for the traffic. I told my manager and the PM the same day, re-ran the analysis without the internal accounts (+1.2%, not significant), and sent a correction."
- **Prevention:** "I added an exclusion filter to our shared experiment template and a checklist step for SRM and internal traffic. The team has used it on 40+ tests since."
- **Learning:** one sentence.

Avoid fake mistakes ("I work too hard") and blaming others.`,
    rubric: ['Real mistake with impact', 'Takes ownership quickly and transparently', 'Concrete fix', 'Process change to prevent recurrence', 'Brief learning'],
    followups: ['How did the PM react, and how did you rebuild trust?'],
    pitfalls: ['A disguised strength', 'Blaming others', 'No prevention step'],
  },
  {
    id: 'beh-conflict', track: 'behavioral', diff: 2, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Tell me about a disagreement with a stakeholder',
    prompt: 'Tell me about a time you disagreed with a product manager or manager about what the data showed.',
    hints: ['Show respect for their goal', 'How did you resolve it: data, experiment, escalation?', 'What was the outcome for the relationship?'],
    answer: `What interviewers test: can you **push back with evidence** and still keep the relationship?

Structure (STAR):
- **Situation:** "Our PM wanted to call a test a win based on a +4% lift in clicks."
- **Task:** "I owned the analysis and the recommendation."
- **Action:**
  - **understand their goal** first (they needed a launch for the quarterly plan)
  - show the issue simply ("the lift is in clicks, but purchases are flat, and the CI includes 0")
  - **offer a path forward**: run 1 more week, or launch to 50% with a holdout
  - keep it private first, not in the big meeting
- **Result:** "We extended the test; purchases stayed flat, so we iterated on the design. The next version gained +2% purchases. The PM later asked me to review every test plan before launch."

Good signs: disagreeing about the **data, not the person**, proposing options, and what you learned (for example, agreeing on success metrics *before* tests).`,
    rubric: ['Shows understanding of the other side\'s goals', 'Evidence-based pushback', 'Offers a constructive path forward', 'Outcome for the decision and the relationship', 'Reflection'],
    followups: ['What if they had still disagreed?', 'When would you escalate?'],
    pitfalls: ['Story where you were simply right and they were wrong', 'Escalating first'],
  },
  {
    id: 'beh-ambiguity', track: 'behavioral', diff: 2, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'A time you worked on a vague problem',
    prompt: 'Tell me about a time you were given an unclear or open-ended problem. How did you approach it?',
    hints: ['How did you turn it into a concrete question?', 'Who did you talk to?', 'Iterate quickly'],
    answer: `They want to see you **create structure**.

Example outline:
- **Situation:** "Leadership asked, 'Why are users leaving?' with no other details."
- **Action:**
  1. **Clarify:** spoke with the PM and support to find out which users and what "leaving" meant. We agreed on: paid users not renewing, within 90 days.
  2. **Break it down:** hypotheses tree (price, onboarding, a missing feature, competitors), and the data that could test each one.
  3. **Quick first pass in 2 days:** churn by plan, tenure and feature usage. Found that 60% of churners never used feature X in the first week.
  4. **Check with people:** read 30 cancellation surveys and joined 5 user calls, which confirmed confusion about setup.
  5. **Share early, then deepen.**
- **Result:** "Onboarding change tested; first-month churn fell from 12% to 10%."

Key messages: you clarify the decision, form hypotheses, deliver something quickly, and use qualitative and quantitative data.`,
    rubric: ['Clarifies the goal and definitions with stakeholders', 'Breaks the problem into hypotheses', 'Quick first deliverable then iteration', 'Combines quantitative and qualitative evidence', 'Measurable result'],
    followups: ['How did you decide when the analysis was "good enough"?'],
    pitfalls: ['Describing months of analysis before showing anything', 'Never defining the question'],
  },
  {
    id: 'beh-speed-vs-rigor', track: 'behavioral', diff: 2, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'A time you chose speed over rigour (or the reverse)',
    prompt: 'Tell me about a time you had to give an answer before you could do the analysis properly. How did you decide how rigorous to be?',
    hints: ['What did the decision need?', 'Say how confident you were, out loud', 'Did you follow up?'],
    answer: `They test **judgment**: matching the effort to the decision, and being honest about uncertainty.

Outline:
- **Situation:** "Leadership had to decide by Thursday whether to extend a holiday promotion. A clean causal analysis would take two weeks."
- **Task:** "Give a recommendation in 2 days."
- **Action:**
  1. **Asked what the decision needed:** extend or stop. Only a big negative effect would change it, so a rough estimate was enough.
  2. **Did a fast, defensible version:** a before/after comparison with last year's same weeks as a baseline, plus a check of the two cities where the promo had started late (a natural comparison).
  3. **Stated the confidence plainly:** "Likely positive, +3–8% orders. It could be partly seasonal. I'm 70% confident it isn't negative."
  4. **Set up the rigorous version for next time:** a 10% holdout of cities for the extended period.
- **Result:** "We extended. The holdout later showed +4%, inside my range. The team now plans holdouts for every promotion."

Key messages:
- "Good enough" depends on the **cost of being wrong**.
- Give a **range and a confidence**, not false precision.
- Plan the proper measurement.`,
    rubric: ['Links rigour to the decision and the cost of being wrong', 'Uses a fast but defensible method', 'Communicates uncertainty clearly (range, confidence)', 'Follows up with a better measurement', 'Measurable result'],
    followups: ['When would you refuse to give a quick answer?'],
    pitfalls: ['Presenting a rough estimate as certain', 'Saying you always do the full analysis'],
  },
  {
    id: 'beh-prioritize', track: 'behavioral', diff: 2, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Too many requests, not enough time',
    prompt: 'Three teams each send you "urgent" analysis requests in the same week. How do you decide what to do? Give an example.',
    hints: ['Impact on decisions × urgency', 'Make trade-offs visible', 'Self-serve options'],
    answer: `Show a **clear rule** and **transparent communication**.

Approach:
1. **Ask what decision each request supports and when.** "Urgent" often means "nice to know by Friday".
2. **Rank by impact × time sensitivity:** a launch decision on Monday with $500k at stake beats a curiosity question.
3. **Make the trade-off visible:** share the list with your manager and the requesters ("I'll do A today, B Thursday; C next week unless you want to swap").
4. **Reduce the work:** a quick estimate instead of a full analysis, reuse an existing dashboard, or give a self-serve query for simple requests.
5. **Fix the root cause:** if this repeats, propose an intake process or office hours.

Example result: "Team A's pricing decision got a 1-day estimate that held up; Team B got a dashboard filter they could use themselves; C was moved to the next sprint with agreement. No one escalated."`,
    rubric: ['Clarifies the decision and deadline behind each request', 'Explicit prioritization rule (impact × urgency)', 'Transparent trade-offs with manager/requesters', 'Reduces scope / enables self-serve', 'Addresses the root cause'],
    followups: ['A director overrides your priority list. What do you do?'],
    pitfalls: ['Working nights to do all of it', 'First come, first served'],
  },
  {
    id: 'beh-explain-nontech', track: 'behavioral', diff: 1, trend: 'core', time: 5,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Explain a technical result to a non-technical audience',
    prompt: 'Explain to a marketing director, in under a minute, what a 95% confidence interval of [+0.5%, +3.5%] on a conversion lift means for their decision.',
    hints: ['Start with the decision', 'No jargon', 'Say what is uncertain'],
    answer: `Example answer:

> "The new campaign almost certainly helps. Our best estimate is about a **2% increase in conversion**. It could be as small as half a percent or as large as three and a half percent, but it's very unlikely to be zero or negative. Even at the low end, it pays for itself, because the campaign costs less than a 0.3% lift brings in. So I'd recommend rolling it out, and we'll keep tracking the real number after launch."

What makes it good:
- **Decision first** ("almost certainly helps", "recommend rolling out").
- The range is in **plain words**, with the best estimate in the middle (+2%).
- **Links the uncertainty to money:** even the low end clears the break-even.
- No "p-values", "null hypothesis" or "95% of intervals…".

Note: the strictly correct frequentist meaning is about the procedure. In stakeholder language, "very likely between" is an acceptable simplification, but don't say "there's exactly a 95% chance".`,
    rubric: ['Leads with the decision', 'Plain-language range with best estimate', 'Links uncertainty to business break-even', 'No jargon', 'Under a minute'],
    followups: ['What if the interval were [−1%, +5%]?'],
    pitfalls: ['Textbook definition of a CI', 'Hiding the uncertainty'],
  },
  {
    id: 'beh-ai-workflow', track: 'behavioral', diff: 2, trend: 'new', time: 6,
    formats: ['phone', 'onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: '"How do you use AI tools in your work?"',
    prompt: 'The interviewer asks: "How do you use AI coding assistants in your day-to-day data work, and how do you make sure the output is correct?"',
    hints: ['Concrete tasks', 'Verification habits', 'Where you don\'t use it'],
    answer: `This question is now common. Interviewers want **honest, specific use with good judgment**, not "never" and not "for everything".

Good answer elements:
- **Where it helps:** boilerplate code (plotting, parsing), first drafts of SQL from a schema, regex, explaining unfamiliar libraries, writing tests, rewording documents.
- **How you verify:**
  - run the code on a **small case with a known answer**
  - check **row counts** before and after joins
  - read every line before using it in a decision
  - never paste AI numbers into reports without recomputing them
- **Where you don't use it, or are careful:**
  - **confidential data** (follow company policy: approved tools only)
  - final metric definitions
  - causal conclusions
- **A real example:** "The assistant wrote a retention query with a WHERE that turned the LEFT JOIN into an inner join. My row-count check caught it."
- **Speed vs ownership:** "It makes me about 30% faster on routine work, but I own every result."

Avoid exaggerated numbers you can't support, and don't hide AI use if the company allows it.`,
    rubric: ['Specific tasks where AI helps', 'Concrete verification habits', 'Data privacy / policy awareness', 'A real example of catching an AI error', 'Clear ownership of results'],
    followups: ['What would you do if a teammate shipped unreviewed AI-generated analysis?'],
    pitfalls: ['Claiming never to use AI (sounds out of date)', 'Saying you trust it fully'],
  },
  {
    id: 'beh-why-company', track: 'behavioral', diff: 1, trend: 'core', time: 4,
    formats: ['phone'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: '"Why this company and this role?"',
    prompt: 'Answer "Why do you want to work here as a data scientist?" for a company of your choice. What makes an answer strong?',
    hints: ['Specific to their product and data', 'Connect to your past work', 'What you want to learn'],
    answer: `A strong answer has **three parts**, about 60–90 seconds:
1. **Something specific about them:** the product, a data problem they have, something from their engineering blog or a recent launch. "Your two-sided marketplace means experiments have interference problems; I read your post on switchback tests."
2. **Your fit:** a matching experience. "At my last job I ran 30+ pricing experiments and built the cluster-randomization framework."
3. **Growth:** what you'd learn there. "I want to work at your scale and closer to ML systems."

Weak answers: "I love your brand", salary, "I need a job", or a generic answer that works for any company.

Prepare: read their blog, job post and recent news; use the product; note **2–3 questions** to ask them back (e.g. "How do DS and PMs decide on experiment metrics here?").`,
    rubric: ['Specific to the company\'s product/data', 'Links to own experience', 'Shows what they want to learn', 'Concise', 'Prepared questions for the interviewer'],
    followups: ['What would you work on in your first 90 days?'],
    pitfalls: ['Generic praise', 'Talking only about what you get'],
  },
  {
    id: 'beh-project-deepdive', track: 'behavioral', diff: 3, trend: 'rising', time: 15,
    formats: ['onsite'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'Project deep-dive: walk me through your best project',
    prompt: 'The interviewer says: "Pick a project you are proud of and walk me through it. I\'ll interrupt with questions." How do you prepare and structure it?',
    hints: ['Problem → approach → result → reflection', 'Be ready for "why not X?"', 'Know your numbers'],
    answer: `Deep-dives test **depth and honesty**. Expect 15–30 minutes of probing.

**Structure (5 minutes first, then questions):**
1. **Problem and why it mattered** (business impact, who the users were).
2. **Data:** sources, size, quality issues, and how you fixed them.
3. **Approach:** the options you considered and **why you chose yours** (and the simple baseline you compared against).
4. **Evaluation:** offline metrics, an A/B test, and what the numbers were.
5. **Result and impact:** a measurable result and adoption.
6. **What you'd do differently.**

**Prepare for probing questions:**
- "Why not a simpler model?" "What was the baseline?"
- "How did you choose the threshold?" "How did you handle leakage?"
- "What was **your** part vs the team's?"
- "What failed along the way?"
- Know the key numbers by heart (data size, metric values, effect sizes).

Pick a project you know **end to end**. It is fine if it's not the most impressive one. Saying "I don't know, but here's how I'd find out" is better than guessing.`,
    rubric: ['Clear problem and impact', 'Data issues and handling', 'Justified approach with alternatives and baseline', 'Evaluation with real numbers', 'Owns personal contribution', 'Reflection and handling of probing questions'],
    followups: ['If you had one more month, what would you do?'],
    pitfalls: ['Choosing a project you only partly understand', 'Unable to explain why choices were made'],
  },
];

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
];

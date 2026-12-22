// "Working with AI" drills: an AI assistant produced this code; find what's wrong.
export default [
  {
    id: 'ai-sql-leftjoin-where', track: 'aicollab', diff: 2, trend: 'new', time: 8,
    formats: ['ai-allowed', 'onsite'], roles: ['product', 'analytics', 'genai', 'ml'],
    title: 'AI wrote a retention query: review it',
    prompt: 'You asked an AI assistant: "conversion rate from signup to first order within 7 days, by country". It returned the query below. Find every problem before you run it.',
    artifact: { lang: 'sql', code: `SELECT u.country,
       COUNT(o.order_id) / COUNT(u.user_id) AS conv_rate
FROM users u
LEFT JOIN orders o ON o.user_id = u.user_id
WHERE o.created_at <= u.signup_date + INTERVAL '7 days'
GROUP BY u.country;` },
    hints: ['What does the WHERE do to the LEFT JOIN?', 'Users vs orders in the numerator', 'Integer division', 'Lower bound on the date?'],
    answer: `Bugs:
1. **WHERE on the right table turns the LEFT JOIN into an INNER JOIN.** Users with no order disappear from the denominator, so the rate is inflated, possibly to 100%. Move the condition into \`ON\`.
2. **Counts orders, not users.** A user with 3 orders counts 3 times. Use \`COUNT(DISTINCT o.user_id)\`.
3. **Integer division.** In many dialects INT/INT gives 0 or 1. Multiply by \`1.0\` or cast.
4. **No lower bound.** Orders before signup (data errors, guest checkouts later linked to the account) are counted. Add \`o.created_at >= u.signup_date\`.
5. **Incomplete cohorts.** Users who signed up in the last 7 days haven't had a full window. Exclude them.

Fixed:
\`\`\`sql
SELECT u.country,
       1.0 * COUNT(DISTINCT o.user_id) / COUNT(DISTINCT u.user_id) AS conv_rate_7d
FROM users u
LEFT JOIN orders o
  ON o.user_id = u.user_id
 AND o.created_at >= u.signup_date
 AND o.created_at <  u.signup_date + INTERVAL '7 days'
WHERE u.signup_date < CURRENT_DATE - INTERVAL '7 days'
GROUP BY u.country;
\`\`\`

**How to verify:** run it for one country and check against a hand count on 10 users. The rate must be ≤ 1.`,
    rubric: ['Finds LEFT JOIN + WHERE problem', 'Finds orders vs users (DISTINCT)', 'Finds integer division', 'Finds missing lower bound or incomplete cohorts', 'Says how they would verify the fix'],
    followups: ['What prompt would have made the AI get this right the first time?'],
    pitfalls: ['Running it and trusting the plausible-looking number', 'Finding only one bug'],
  },
  {
    id: 'ai-pandas-merge', track: 'aicollab', diff: 2, trend: 'new', time: 8,
    formats: ['ai-allowed', 'take-home'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'AI wrote pandas for average order value: review it',
    prompt: 'The AI wrote this to compute average order value (AOV) per marketing channel. The result looks too high. Why?',
    artifact: { lang: 'python', code: `users = pd.read_csv("users.csv")        # user_id, channel
touches = pd.read_csv("touches.csv")    # user_id, channel, touched_at  (many per user)
orders = pd.read_csv("orders.csv")      # order_id, user_id, amount

df = orders.merge(touches, on="user_id")
aov = df.groupby("channel")["amount"].mean()
total = df["amount"].sum()
print(aov, total)` },
    hints: ['How many rows does a user with 4 touches create?', 'Check len(df) vs len(orders)'],
    answer: `The problem is a **one-to-many merge that duplicates orders.**

- \`touches\` has many rows per user, so each order is repeated once per touch. Users with more touches (often heavy buyers) get more weight. \`total\` is inflated several times over.
- \`users\` is loaded but not used. Which channel definition did we want: the signup channel or the touch channel?

Fixes:
- Decide on the attribution rule, then reduce \`touches\` to **one row per user** before merging. For example, last touch before the order, or use \`users.channel\`.
- Use \`validate="many_to_one"\` in \`merge\`, so pandas raises an error if the join duplicates rows.
- Check: \`len(df) == len(orders)\` and \`df["amount"].sum() == orders["amount"].sum()\`.

\`\`\`python
df = orders.merge(users[["user_id", "channel"]], on="user_id",
                  how="left", validate="many_to_one")
assert len(df) == len(orders)
aov = df.groupby("channel")["amount"].mean()
\`\`\``,
    rubric: ['Identifies row duplication from one-to-many merge', 'Notices the attribution ambiguity / unused users table', 'Uses validate= or row-count asserts', 'Proposes a clear attribution rule'],
    followups: ['Implement last-touch-before-order attribution with merge_asof.'],
    pitfalls: ['Blaming outliers', 'Not checking row counts'],
  },
  {
    id: 'ai-prompt-verify', track: 'aicollab', diff: 1, trend: 'new', time: 6,
    formats: ['ai-allowed'], roles: ['product', 'ml', 'analytics', 'genai'],
    title: 'How do you work with the AI in an AI-allowed round?',
    prompt: 'The interviewer says: "You can use the AI assistant in this round." What is your process, and what are they grading?',
    hints: ['They grade the process, not just the output', 'Plan → prompt → verify'],
    answer: `They grade **judgment**: how you break down the problem, steer the AI, catch its mistakes and explain the result. Typing speed and memory matter less.

A good process, said out loud:
1. **Understand first, without AI:** restate the problem, clarify the inputs and edge cases, and sketch the approach (tables, joins, grain).
2. **Prompt with context:** give the schema, the grain, the definitions ("conversion = distinct users with ≥ 1 order within 7 days of signup") and the edge cases. Ask for small pieces, not the whole solution.
3. **Read every line** before running it. Look for the usual AI mistakes:
   - wrong join type, or a filter that changes the join
   - duplicate rows from one-to-many joins
   - integer division
   - off-by-one date windows
   - invented column names
   - silent NaN handling
4. **Verify:** run it on a tiny example you can check by hand, assert row counts and totals, and test the edge cases.
5. **Own the result:** explain why the code is right, what you changed, and what the limits are.

Red flags for interviewers: pasting the whole prompt into the AI and accepting the first answer, being unable to explain the code, and not testing.`,
    rubric: ['Plans before prompting', 'Prompts with schema/definitions/edge cases', 'Reviews output for typical AI mistakes', 'Verifies with small tests/asserts', 'Can explain and own the final code'],
    followups: ['The AI suggests a function that doesn\'t exist in pandas. How do you notice quickly?'],
    pitfalls: ['Using AI as an oracle', 'Never testing the output'],
  },
];

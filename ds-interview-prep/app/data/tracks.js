// The 11 tracks. weight[role] = how much that track matters in that role's loop (0..3).
export const TRACKS = [
  { id: 'stats', name: 'Statistics & probability', icon: '🎲', trend: 'core',
    blurb: 'Distributions, CLT, p-values, power, Bayes, probability puzzles asked at the whiteboard.',
    weight: { product: 3, ml: 2, genai: 1, analytics: 2 } },
  { id: 'exp', name: 'Experimentation & A/B testing', icon: '🧪', trend: 'core',
    blurb: 'Design, sizing, SRM, peeking and sequential tests, CUPED, network effects, reading results.',
    weight: { product: 3, ml: 2, genai: 3, analytics: 2 } },
  { id: 'causal', name: 'Causal inference', icon: '🔀', trend: 'rising',
    blurb: 'When you cannot randomize: DiD, synthetic control, IV, RDD, propensity scores, geo tests.',
    weight: { product: 2, ml: 1, genai: 1, analytics: 2 } },
  { id: 'sql', name: 'SQL', icon: '🗃️', trend: 'core',
    blurb: 'Joins, window functions, retention and funnels, deduping, and debugging someone else\'s query.',
    weight: { product: 3, ml: 2, genai: 2, analytics: 3 } },
  { id: 'python', name: 'Python & pandas', icon: '🐍', trend: 'core',
    blurb: 'Data wrangling, groupby, merges, simulation, writing clean functions under time pressure.',
    weight: { product: 2, ml: 3, genai: 2, analytics: 2 } },
  { id: 'ml', name: 'ML fundamentals', icon: '📈', trend: 'core',
    blurb: 'Bias-variance, regularization, trees vs linear, metrics, leakage, imbalanced data, validation.',
    weight: { product: 1, ml: 3, genai: 2, analytics: 1 } },
  { id: 'mlsd', name: 'ML system design', icon: '🏗️', trend: 'rising',
    blurb: 'Design a recommender, a fraud model, a ranking system or an LLM system: data to monitoring.',
    weight: { product: 1, ml: 3, genai: 3, analytics: 0 } },
  { id: 'genai', name: 'GenAI & LLM evaluation', icon: '🤖', trend: 'new',
    blurb: 'RAG, eval sets, LLM-as-judge, hallucination metrics, A/B testing AI features, cost and latency.',
    weight: { product: 1, ml: 2, genai: 3, analytics: 1 } },
  { id: 'product', name: 'Product sense & metrics', icon: '🧭', trend: 'core',
    blurb: 'North-star and guardrail metrics, metric diagnosis, launch decisions, trade-offs.',
    weight: { product: 3, ml: 1, genai: 2, analytics: 3 } },
  { id: 'aicollab', name: 'Working with AI', icon: '🧑‍💻', trend: 'new',
    blurb: 'AI-allowed rounds: review AI-written SQL and pandas, find the bugs, prompt well, verify output.',
    weight: { product: 2, ml: 2, genai: 3, analytics: 2 } },
  { id: 'behavioral', name: 'Behavioural & take-home defence', icon: '🗣️', trend: 'core',
    blurb: 'STAR stories, influence without authority, failure, and defending your take-home choices live.',
    weight: { product: 2, ml: 2, genai: 2, analytics: 2 } },
];

export const ROLES = {
  product: 'Product / analytics DS',
  ml: 'ML data scientist',
  genai: 'GenAI / AI product DS',
  analytics: 'Analytics engineer / BI',
};

export const FORMATS = {
  phone: 'Phone screen',
  onsite: 'Onsite / in-person',
  'take-home': 'Take-home + defence',
  'ai-allowed': 'AI-allowed round',
};

export const TRENDS = {
  core: { label: 'Core', cls: 'core' },
  rising: { label: 'Rising', cls: 'rising' },
  new: { label: 'New in 2025–26', cls: 'new' },
};

export const trackById = Object.fromEntries(TRACKS.map(t => [t.id, t]));

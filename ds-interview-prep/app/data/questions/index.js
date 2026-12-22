import stats from './stats.js';
import exp from './exp.js';
import causal from './causal.js';
import sql from './sql.js';
import python from './python.js';
import ml from './ml.js';
import mlsd from './mlsd.js';
import genai from './genai.js';
import product from './product.js';
import aicollab from './aicollab.js';
import behavioral from './behavioral.js';

export const QUESTIONS = [...stats, ...exp, ...causal, ...sql, ...python, ...ml, ...mlsd, ...genai, ...product, ...aicollab, ...behavioral];
export const questionById = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));

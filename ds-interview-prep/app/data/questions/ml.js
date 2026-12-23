export default [
  {
    id: 'ml-imbalanced', track: 'ml', diff: 2, trend: 'core', time: 8,
    formats: ['phone', 'onsite'], roles: ['ml', 'genai', 'product'],
    title: '99% accuracy on a 1% positive class',
    prompt: 'Your churn model has 99% accuracy. Churn rate is 1%. Is this good? How would you evaluate and improve it?',
    hints: ['What does predicting "no churn" always give?', 'Metrics that care about the positive class'],
    answer: `Predicting "nobody churns" also gets 99% accuracy, so this number says nothing.

**Evaluate:**
- Precision, recall and F1 for the churn class, plus **PR-AUC**. ROC-AUC can look rosy on heavy imbalance.
- Metrics at the operating point: "of the top 5% riskiest users we contact, how many really churn?" (precision@k, lift).
- Calibration, if the probabilities drive spend decisions.

**Improve:**
- Class weights, or a decision threshold tuned to the business cost (cost of a missed churner vs cost of a discount).
- Better features beat resampling most of the time.
- Resampling (undersampling or SMOTE) only on the training folds, never before the split.

**Decide** with the business: retention budget, contact capacity, and the value of saving a user. Pick the threshold from expected profit.`,
    rubric: ['Explains why accuracy is misleading', 'Names PR-AUC / precision-recall / precision@k', 'Threshold tuned to business cost', 'Resampling only inside training folds', 'Ties to a business decision'],
    followups: ['Why can ROC-AUC look good when PR-AUC is bad?', 'Model scores are uncalibrated. Does it matter here?'],
    pitfalls: ['Accepting accuracy', 'Oversampling before the train/test split (leakage)'],
  },
  {
    id: 'ml-leakage', track: 'ml', diff: 2, trend: 'core', time: 8,
    formats: ['onsite', 'take-home'], roles: ['ml', 'genai', 'product'],
    title: 'Offline AUC 0.97, production is bad',
    prompt: 'Your model to predict loan default had 0.97 AUC offline but performs barely better than random in production. What are the most likely causes, and how do you check each?',
    hints: ['Features that know the future', 'Random split on time-ordered data', 'Train/serve skew'],
    answer: `The usual suspects, in order of likelihood:

1. **Target leakage:** a feature is only known after the outcome, or is caused by it. Examples: "number of collection calls", or "account status" updated after default.
   *Check:* for each top feature, ask "would I have this value at decision time?" Look for features with suspiciously high importance.
2. **Wrong split:** a random split on time-ordered data lets the model see the future, and the same customer appears in both train and test.
   *Check:* redo the validation with a time-based split, grouped by customer.
3. **Train/serve skew:** features are computed differently online (different joins, defaults, time zones, missing values filled differently).
   *Check:* log the online features and compare their distributions to the training ones for the same entities.
4. **Population shift:** the production population or policy differs (new markets, a new approval policy).
   *Check:* PSI or drift on inputs and on the score distribution.

Fix: build features "as of" the decision timestamp (point-in-time joins), use time-based validation, and share feature code between training and serving.`,
    rubric: ['Names target leakage with an example', 'Names wrong (random) split on temporal data', 'Names train/serve skew', 'Gives a concrete check for each', 'Proposes point-in-time features / time split'],
    followups: ['How would a feature store help?', 'What monitoring would have caught this in week 1?'],
    pitfalls: ['Jumping to "the model overfit, add regularization"', 'No concrete checks'],
  },
  {
    id: 'ml-bias-variance', track: 'ml', diff: 1, trend: 'core', time: 5,
    formats: ['phone'], roles: ['ml', 'genai', 'product', 'analytics'],
    title: 'Train error 2%, validation error 18%',
    prompt: 'Training error is 2% and validation error is 18%. What is going on and what would you try, in order?',
    hints: ['High variance or high bias?', 'Cheap fixes before expensive ones'],
    answer: `There is a big gap between train and validation error, so this is **high variance (overfitting)**.

Try, roughly cheapest first:
1. Check the validation set is from the same distribution and not broken (leakage, duplicates, a different time period).
2. Regularize more: L1/L2, max depth or min samples per leaf for trees, dropout, early stopping.
3. Simplify: fewer features, a smaller model.
4. Get **more training data**, or use augmentation.
5. Average many models (bagging) to reduce variance.

Plot **learning curves** (error vs training size). If validation error is still falling as data grows, more data will help.

If both errors were high (say 17% and 18%), that would be **bias**: you would need richer features or a more flexible model.`,
    rubric: ['Diagnoses overfitting / variance', 'Lists regularization, simpler model, more data', 'Mentions learning curves', 'Contrasts with the high-bias case'],
    followups: ['What changes if the validation set is from a later time period?'],
    pitfalls: ['Calling it bias', 'Suggesting a bigger model'],
  },
  {
    id: 'ml-l1-l2', track: 'ml', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['ml', 'genai', 'product'],
    title: 'L1 vs L2 regularization',
    prompt: 'What is the difference between L1 (lasso) and L2 (ridge) regularization? When would you pick each?',
    hints: ['Penalty shapes: |w| vs w²', 'Which one gives exact zeros?', 'Correlated features'],
    answer: `Both add a penalty to the loss to shrink the weights and reduce overfitting:
- **L2 (ridge):** loss + λ·Σw². It shrinks all weights smoothly toward 0, but rarely makes them exactly 0. With **correlated features** it spreads the weight across them, which keeps it stable.
- **L1 (lasso):** loss + λ·Σ|w|. It pushes many weights to **exactly 0**, so it does **feature selection**. With correlated features it tends to pick one of them somewhat arbitrarily, and the choice can change between samples.
- **Elastic net:** a mix of both. It gives sparsity while staying stable with correlated groups.

Why L1 gives zeros: the L1 constraint region is a diamond with corners on the axes, and the optimum often lands on a corner. Equivalently, the gradient of |w| doesn't shrink near 0.

When to pick each:
- **L1:** many features and you expect only a few matter, or you want a smaller, interpretable model.
- **L2:** many small effects, or correlated predictors.
- In practice, tune λ (and the mix) by cross-validation, and **standardize features first**, because the penalties depend on scale.`,
    rubric: ['Correct penalty forms', 'L1 → sparsity / feature selection', 'L2 → shrinkage, stable with correlated features', 'Mentions elastic net', 'Standardize features and tune λ by CV'],
    followups: ['What does increasing λ do to bias and variance?'],
    pitfalls: ['Forgetting to scale features', 'Saying L2 removes features'],
  },
  {
    id: 'ml-gbm', track: 'ml', diff: 2, trend: 'core', time: 8,
    formats: ['phone', 'onsite'], roles: ['ml', 'genai', 'product'],
    title: 'Explain gradient boosting',
    prompt: 'Explain how gradient-boosted trees (XGBoost/LightGBM) work, which hyperparameters matter most, and when you\'d still choose logistic regression instead.',
    hints: ['Each tree fits the errors of the current model', 'Learning rate × number of trees', 'Interpretability and calibration'],
    answer: `**How it works:**
1. Start with a simple prediction (for example, the log-odds of the base rate).
2. Each round, compute the **gradient of the loss** for every example. For squared error that is just the residual.
3. Fit a **small tree** to those gradients, and add it to the model scaled by a **learning rate** η (e.g. 0.05).
4. Repeat for hundreds or thousands of rounds. Each tree corrects what the earlier ones got wrong.

**Hyperparameters that matter most:**
- **learning rate × number of trees**: lower η needs more trees. Use **early stopping** on a validation set.
- **tree depth / number of leaves**: controls interactions and overfitting.
- **min samples per leaf** and **subsampling** (rows and columns) for regularization.
- L1/L2 on leaf weights.

**Why GBMs often win on tables:** they handle non-linearity, interactions, mixed feature types and missing values, with little preprocessing.

**When logistic regression is still the better choice:**
- you need **coefficients to explain** (credit, regulation)
- very small data
- you need **stable, well-calibrated** probabilities and simple monitoring
- very high-dimensional sparse text with linear signal
- a strong baseline for comparison: always train one`,
    rubric: ['Sequential trees fitting gradients/residuals', 'Learning rate and early stopping', 'Key regularization hyperparameters', 'Why it works well on tabular data', 'Good reasons to choose logistic regression'],
    followups: ['Bagging (random forest) vs boosting: which reduces variance, which bias?'],
    pitfalls: ['Describing a random forest instead', 'Tuning number of trees without early stopping'],
  },
  {
    id: 'ml-cv-schemes', track: 'ml', diff: 2, trend: 'core', time: 8,
    formats: ['onsite', 'take-home'], roles: ['ml', 'genai', 'product'],
    title: 'Which cross-validation scheme?',
    prompt: 'Pick a validation scheme for each: (a) predicting next week\'s sales per store from 3 years of data; (b) predicting a patient\'s diagnosis where each patient has several visits; (c) a 2% positive-class fraud dataset with no time order.',
    hints: ['Time order', 'Groups that must not be split', 'Class balance in each fold'],
    answer: `- **(a) Time series → forward-chaining / time-based split.** Train on the past and validate on the next period (rolling or expanding window). Random K-fold leaks the future into training. Leave a **gap** between train and validation if features use lagged windows, and test on the latest period last.
- **(b) Repeated patients → GroupKFold by patient.** All visits of one patient go in the same fold. Otherwise the model memorises the patient, not the disease, and the score is too optimistic.
- **(c) Imbalanced, no time order → StratifiedKFold.** Every fold keeps about 2% positives, so the metrics are stable. Use PR-AUC or recall at the operating point, and repeat the CV with different seeds if the data is small.

General rules:
- The split must copy **how the model will be used**: future data, new users, new stores.
- Tune hyperparameters inside the CV (nested CV, or a separate validation set). Do preprocessing (scaling, target encoding, resampling) **inside each fold**.
- Keep a final **untouched test set**.`,
    rubric: ['Time-based split for (a) with gap', 'GroupKFold for (b)', 'StratifiedKFold for (c)', 'Principle: mimic deployment', 'Preprocessing inside folds / held-out test set'],
    followups: ['New stores will open next year. Does (a) change?'],
    pitfalls: ['Random K-fold everywhere', 'Target encoding on the full data before splitting'],
  },
  {
    id: 'ml-calibration', track: 'ml', diff: 2, trend: 'rising', time: 8,
    formats: ['onsite'], roles: ['ml', 'genai', 'product'],
    title: 'The model says 30%, reality is 10%',
    prompt: 'Your conversion model has good AUC, but among users it scores at ~0.30, only 10% actually convert. Marketing uses the score × order value to decide bids. What is wrong and how do you fix it?',
    hints: ['Ranking vs calibrated probabilities', 'Reliability diagram', 'Platt scaling / isotonic regression'],
    answer: `The model **ranks** well (good AUC) but is **miscalibrated**: its scores aren't true probabilities. AUC ignores calibration completely.

This matters here because bids use \`score × value\`. Overconfident scores mean **overbidding by about 3×** on these users.

Common causes:
- training on **resampled** data (oversampled positives or downsampled negatives)
- class weights
- boosted models that are overconfident
- a population shift since training

**Diagnose:** a **reliability diagram** (bin the scores and plot mean prediction vs actual rate), plus the Brier score or log-loss, per segment.

**Fix:**
1. If you downsampled negatives at rate r, correct analytically: \`p = p_s / (p_s + (1 − p_s)/r)\`.
2. Otherwise fit a calibrator on a **held-out** set:
   - **Platt scaling**: logistic regression on the score. Good with little data.
   - **Isotonic regression**: monotone and flexible. Needs more data.
3. Re-check calibration over time and per segment, and recalibrate when drift appears.

Calibration is a monotone transform, so the ranking and the AUC stay the same.`,
    rubric: ['Distinguishes ranking (AUC) from calibration', 'Explains business impact on bids', 'Names causes incl. resampling', 'Reliability diagram / Brier / log-loss', 'Platt or isotonic on held-out data', 'Notes AUC unchanged'],
    followups: ['Derive the correction for negative downsampling.'],
    pitfalls: ['Retraining a bigger model', 'Calibrating on the training set'],
  },
  {
    id: 'ml-feature-importance', track: 'ml', diff: 2, trend: 'core', time: 8,
    formats: ['onsite', 'take-home'], roles: ['ml', 'product', 'genai'],
    title: '"Feature importance says X drives churn"',
    prompt: 'A random forest\'s built-in feature importance ranks "account_id_hash" and "days_since_signup" at the top. A PM wants to act on "the drivers of churn". What do you say about these importances, and what would you use instead?',
    hints: ['Impurity importance is biased toward high-cardinality features', 'Permutation importance and SHAP', 'Importance ≠ causation'],
    answer: `Three problems:
1. **Impurity (Gini) importance is biased** toward high-cardinality and continuous features. An ID hash can look "important" because it lets trees memorise the training data. That is also a sign of **overfitting or leakage**: drop IDs.
2. **Correlated features split the credit** (or one of them takes it all), so rankings are unstable.
3. **Importance ≠ causation.** A feature that predicts churn isn't necessarily a lever. "Days since signup" predicts churn, but you can't change it.

Better tools:
- **Permutation importance on a validation set:** how much does the score drop when the feature is shuffled? It is model-agnostic and measured on held-out data. For correlated features, permute them in groups.
- **SHAP values:** contribution per prediction, with direction. Use them for local explanations and global summaries (beeswarm plots).
- **Partial dependence / ICE plots** to show the shape of the effect.

For "what should we change?": take the levers SHAP suggests and **test them** (A/B test or causal analysis). The importance list gives hypotheses, not decisions.`,
    rubric: ['Explains impurity importance bias (cardinality) and flags the ID', 'Correlated features issue', 'Prediction vs causal lever distinction', 'Permutation importance on held-out data', 'SHAP / PDP', 'Recommends experiments for decisions'],
    followups: ['Two features are 0.95 correlated. How do you report their importance?'],
    pitfalls: ['Presenting the list as causes', 'Keeping ID-like features'],
  },
  {
    id: 'ml-drift', track: 'ml', diff: 2, trend: 'rising', time: 8,
    formats: ['onsite'], roles: ['ml', 'genai'],
    title: 'Monitoring a model in production',
    prompt: 'Your demand-forecast model has been live for 6 months. What do you monitor, and how do you tell data drift from concept drift?',
    hints: ['Inputs, outputs, and outcomes', 'Labels may arrive late', 'Alert thresholds and retraining policy'],
    answer: `**What to monitor (in layers):**
1. **Data quality:** missing values, schema changes, out-of-range values, late or partial data loads. Most incidents are here.
2. **Input distribution (data drift):** P(X) changes. Use PSI or KS per feature against a reference window. PSI > 0.2 is a common "investigate" level.
3. **Prediction distribution:** the mean forecast, and the score distribution. A shift here is often the first sign.
4. **Performance (when labels arrive):** MAPE/WAPE (forecast-error metrics), bias (are we over-forecasting?), per store and segment, against a naive baseline such as last year's same week.
5. **Business outcome:** stock-outs, waste.

**Data drift vs concept drift:**
- **Data drift:** the inputs change, but the relationship P(y|X) holds. Example: more orders come from new cities. The model may still be fine if it generalizes.
- **Concept drift:** P(y|X) changes. Example: a competitor opens, or a promotion changes buying behaviour. You see it as **error rising even when the inputs look similar**.
- Tell them apart by comparing error on recent data **within** similar input ranges. Rising error with stable inputs means concept drift.

**Actions:** alert thresholds with owners, retraining on a schedule plus triggers, a champion/challenger comparison before swapping models, and keeping the naive baseline as a fallback.`,
    rubric: ['Data quality checks', 'Input and prediction drift metrics (PSI/KS)', 'Performance with delayed labels and baseline', 'Clear data vs concept drift definitions and how to tell', 'Retraining/alerting policy'],
    followups: ['Labels take 60 days. What can you monitor in the meantime?'],
    pitfalls: ['Monitoring only accuracy', 'Retraining blindly on drift alerts'],
  },
  {
    id: 'ml-kmeans', track: 'ml', diff: 1, trend: 'core', time: 7,
    formats: ['phone', 'onsite', 'take-home'], roles: ['ml', 'product', 'analytics'],
    title: 'Customer segmentation with k-means',
    prompt: 'Marketing wants customer segments. You plan to use k-means on spend, number of orders and days since last order. What preprocessing and checks do you need, and how do you choose k?',
    hints: ['Scale', 'Skewed features', 'Elbow / silhouette, and usefulness'],
    answer: `**Preprocessing:**
- **Scale the features.** k-means uses Euclidean distance, so spend in dollars would dominate order counts.
- **Handle skew:** log-transform spend and orders, so a few whales don't pull centroids.
- Handle **outliers** (cap them, or cluster them separately).
- Choose features that reflect the business question. These three are classic RFM (recency, frequency, monetary).

**Choosing k:**
- **Elbow plot** of within-cluster sum of squares vs k, and **silhouette score**.
- Most important: **are the segments usable?** Can marketing describe and act on each one ("lapsed high spenders")? Are they big enough and stable?
- **Stability:** rerun with different seeds and on bootstrap samples. Do the segments stay?

**Limits of k-means:** it assumes round, similar-size clusters, and it always returns k clusters even with no structure. Alternatives: Gaussian mixtures, or simple **rule-based RFM tiers**, which are often more actionable.

Validate on the outcome: do segments differ in future retention or response to campaigns?`,
    rubric: ['Feature scaling', 'Log/skew and outliers', 'Elbow and silhouette', 'Business usefulness and stability', 'Limitations and alternatives', 'Validates segments on outcomes'],
    followups: ['How would you assign new customers to segments over time?'],
    pitfalls: ['Clustering raw dollar values', 'Choosing k only by the elbow'],
  },
  {
    id: 'ml-fairness', track: 'ml', diff: 3, trend: 'rising', time: 10,
    formats: ['onsite'], roles: ['ml', 'genai', 'product'],
    title: 'Is the loan model fair?',
    prompt: 'A loan approval model doesn\'t use gender as a feature. Approval rates are 42% for men and 31% for women. The team says "the model can\'t be biased, gender isn\'t an input." Respond and propose an evaluation.',
    hints: ['Proxies', 'Different fairness definitions', 'Error rates by group'],
    answer: `Removing the attribute **doesn't remove bias** ("fairness through unawareness" fails):
- **Proxies** such as occupation, part-time status, purchase categories or career gaps can encode gender.
- The **training labels** may reflect past biased decisions.

**Evaluate with the group attribute** (kept for auditing only):
- **Demographic parity:** approval rate by group, 42% vs 31%. The ratio is 0.74, below the "four-fifths rule" threshold of 0.8 used in some legal contexts.
- **Equal opportunity:** true positive rate by group. Among applicants who **would repay**, are they approved at the same rate?
- **Equalized odds:** both TPR and FPR are equal across groups.
- **Calibration by group:** does a score of 0.7 mean the same repayment rate for both?
- These definitions **can't all hold at once** when base rates differ. Choose with legal and policy input, and document the choice.

**If there is a problem:** find the proxy features (with SHAP by group), get better labels, apply constraints in training or thresholds per group (check the law), and monitor over time.

Selection bias in the labels: we only see repayment for **approved** applicants. Fairness metrics on past approvals can be misleading, so consider reject-inference or a small randomized approval band.`,
    rubric: ['Explains proxies and why unawareness fails', 'Computes / interprets the 0.74 ratio', 'Names several fairness metrics correctly', 'Notes they conflict when base rates differ', 'Concrete mitigation steps', 'Label selection bias from approved-only outcomes'],
    followups: ['Which metric would you pick for a hiring screen and why?'],
    pitfalls: ['Accepting "gender isn\'t an input"', 'One metric presented as the definition of fair'],
  },
  {
    id: 'ml-regression-metrics', track: 'ml', diff: 1, trend: 'core', time: 6,
    formats: ['phone', 'onsite'], roles: ['ml', 'product', 'analytics', 'genai'],
    title: 'RMSE, MAE or MAPE for a demand forecast?',
    prompt: 'You forecast daily units per product. Some products sell 0–2 a day, others 5,000. Which error metric do you report, and why?',
    hints: ['What happens to MAPE when actual = 0?', 'Scale differences between products', 'Cost of over vs under-forecasting'],
    answer: `- **MAPE** (mean absolute % error): easy to explain, but it **blows up or is undefined when actuals are 0 or tiny**, which is common for slow sellers. It also penalises over-forecasting more than under-forecasting.
- **RMSE:** penalises large errors heavily and is dominated by the high-volume products. Its scale depends on the units.
- **MAE:** robust and in units, but still dominated by large products when you average across products.

**A good choice here: WAPE** (weighted absolute % error) = Σ|actual − forecast| / Σ actual:
- It is a single % that business people understand, and it works with zeros.
- It weights products by volume, which usually matches business impact.
- Also compare with a **naive baseline**: MASE scales the error by a seasonal-naive forecast, so "< 1" means you beat the naive method.

Then link to the decision:
- If under-forecasting (stock-outs) costs more than over-forecasting, report **bias** separately.
- Or use a **quantile loss**: forecast the 80th percentile for inventory.
- Slice the results by product tier (fast vs slow sellers).`,
    rubric: ['Explains MAPE failure with zeros and asymmetry', 'RMSE vs MAE trade-off', 'Proposes WAPE or MASE with reason', 'Baseline comparison', 'Links to asymmetric business cost (bias / quantile loss)'],
    followups: ['How would you evaluate intermittent demand (mostly zeros)?'],
    pitfalls: ['Reporting only MAPE', 'One number for all product tiers'],
  },
];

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
];

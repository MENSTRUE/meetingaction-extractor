# Evaluation & Error Analysis

## Final Held-Out Test Evaluation (`n = 4,860` sentences, `190` meetings)
* **Macro-F1:** `0.6283` (95% Bootstrap CI, 500 resamples: `0.6140 – 0.6428`)
* **Balanced Accuracy:** `0.6268`

| Class | Precision | Recall | F1-Score | Support |
| :--- | ---: | ---: | ---: | ---: |
| `other` | 0.848834 | 0.847037 | 0.847935 | 3,308 |
| `decision` | 0.158163 | 0.287926 | 0.204171 | 323 |
| `action_item` | 0.943357 | 0.745321 | 0.832727 | 1,229 |

## Confusion Matrix & Error Analysis
* `other`: 2,802 correct, 453 misclassified as `decision`, 53 as `action_item`.
* `decision`: 93 correct, 228 misclassified as `other`, 2 as `action_item`.
* `action_item`: 916 correct, 271 misclassified as `other`, 42 as `decision`.
* **Root Cause:** Meeting decisions frequently rely on multi-turn conversational context (*"Yes, let's go with that"*), whereas the current classifier scores isolated single sentences. The top 25 highest-confidence errors are archived in `reports/test_errors_top.csv`.

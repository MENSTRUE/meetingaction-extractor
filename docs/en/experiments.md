# Experiments & Champion Selection

## Experiment Configuration
* `SEED = 42`, Kaggle GPU (`Python 3.13.16`, `PyTorch 2.11.0+cu130`).
* TF-IDF vocab dimension: `9,630`; SVD components: `192`.

## Validation Comparison (`n = 4,389`, `190` meetings)
| Model | Trainable | Macro-F1 ↑ | Balanced Acc ↑ | Accuracy ↑ |
| :--- | :---: | ---: | ---: | ---: |
| `svd_mlp_pytorch` | Yes | **0.662841** | **0.686355** | 0.820460 |
| `tfidf_logreg` | Yes | 0.661035 | 0.650752 | 0.854409 |
| `tfidf_sgd_log` | Yes | 0.634659 | 0.609376 | **0.870358** |
| `baseline_majority` | No | 0.275960 | 0.333333 | 0.706311 |

## Champion Selection Logic
Locked strictly on highest Validation Macro-F1 (`0.662841`). `svd_mlp_pytorch` edged out `tfidf_logreg` on Macro-F1 and led clearly on Balanced Accuracy (`0.6864` vs `0.6508`), indicating stronger minority-class recall.

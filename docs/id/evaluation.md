# Evaluasi & Analisis Kesalahan

## Evaluasi Final Held-Out Test (`n = 4.860` kalimat, `190` rapat)
* **Macro-F1:** `0.6283` (95% Bootstrap CI, 500 resample: `0.6140 – 0.6428`)
* **Balanced Accuracy:** `0.6268`

| Kelas | Precision | Recall | F1-Score | Support |
| :--- | ---: | ---: | ---: | ---: |
| `other` | 0.848834 | 0.847037 | 0.847935 | 3.308 |
| `decision` | 0.158163 | 0.287926 | 0.204171 | 323 |
| `action_item` | 0.943357 | 0.745321 | 0.832727 | 1.229 |

## Confusion Matrix & Analisis Error
* `other`: 2.802 benar, 453 salah ke `decision`, 53 salah ke `action_item`.
* `decision`: 93 benar, 228 salah ke `other`, 2 salah ke `action_item`.
* `action_item`: 916 benar, 271 salah ke `other`, 42 salah ke `decision`.
* **Akar Masalah:** Keputusan rapat sering kali bergantung pada konteks multi-kalimat (*"Yes, let's do that"*), sementara klasifikator saat ini mengevaluasi setiap kalimat secara terisolasi. 25 error dengan *confidence* tertinggi tersimpan pada `reports/test_errors_top.csv`.

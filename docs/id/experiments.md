# Eksperimen & Seleksi Champion

## Konfigurasi Eksperimen
* `SEED = 42`, Kaggle GPU (`Python 3.13.16`, `PyTorch 2.11.0+cu130`).
* Dimensi TF-IDF: `9.630`; dimensi SVD: `192`.

## Perbandingan Validasi (`n = 4.389`, `190` rapat)
| Model | Trainable | Macro-F1 ↑ | Balanced Acc ↑ | Accuracy ↑ |
| :--- | :---: | ---: | ---: | ---: |
| `svd_mlp_pytorch` | Ya | **0.662841** | **0.686355** | 0.820460 |
| `tfidf_logreg` | Ya | 0.661035 | 0.650752 | 0.854409 |
| `tfidf_sgd_log` | Ya | 0.634659 | 0.609376 | **0.870358** |
| `baseline_majority` | Tidak | 0.275960 | 0.333333 | 0.706311 |

## Alasan Pemilihan Champion
Champion dikunci murni pada Validation Macro-F1 tertinggi (`0.662841`). `svd_mlp_pytorch` unggul tipis dalam Macro-F1 dan unggul jelas pada Balanced Accuracy (`0.6864` vs `0.6508` milik `tfidf_logreg`), menandakan pemulihan (*recall*) lebih baik pada kelas minoritas.

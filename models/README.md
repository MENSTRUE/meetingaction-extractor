# Models Registry — Day 69

Artefak model asli hasil eksekusi `notebooks/day69_meetingaction_extractor.ipynb` (terverifikasi SHA-256 terhadap `reports/artifact_manifest.json`).

## Inventaris Artefak & Checkpoints
| File | Peran | Detail Teknis |
| :--- | :--- | :--- |
| `meeting_action_extractor.onnx` | **Model Inferensi Utama** | `MeetingMLP` PyTorch (`192 -> 256 -> 128 -> 3`), IR=10, Opset=17, input `svd_features` (`float32`, `[batch, 192]`), output `logits` (`[batch, 3]`), CPU median `0.0203 ms`, `max_abs_diff=2.38e-7` |
| `text_featurizer.joblib` | **Preprocessing Pipeline** | `TfidfVectorizer` (vocab `9.630`, ngram 1–2, sublinear TF, `min_df=2`) + `TruncatedSVD` (`192` komponen) + urutan `classes`, disimpan dengan `scikit-learn==1.6.1` |
| `svd_mlp_pytorch.pt` | Checkpoint PyTorch Champion | State dict asli `MeetingMLP` sebelum ekspor ONNX |
| `tfidf_logreg.joblib` | Model Pembanding | Logistic Regression (`C=2.0`, balanced) |
| `model_metadata.json` | Metadata Registry | Nama champion, urutan kelas, dimensi fitur, validasi ONNX & metrik held-out test |

## Urutan Kelas (Wajib Dipertahankan)
* `0`: `other`
* `1`: `decision`
* `2`: `action_item`

## Cara Inferensi Tanpa Training Ulang
```powershell
.\backend\.venv\Scripts\python.exe scripts\extract_meeting.py "Bob: I will update the API docs by Friday."
```

## Keterbatasan Model
* Bekerja per kalimat independen tanpa konteks dialog sebelumnya sehingga kelas `decision` masih memiliki F1 rendah (`0.2042`) pada held-out test.

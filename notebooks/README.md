# Notebooks — Reproducible Kaggle Experiment

Folder ini menyimpan notebook eksperimen asli:
* **`day69_meetingaction_extractor.ipynb`** — Pipeline lengkap Day 69: audit 12 CSV, split resmi berbasis `note_id` + deduplikasi MD5 lintas split, TF-IDF + SVD khusus train, training 4 model (`baseline_majority`, `tfidf_logreg`, `tfidf_sgd_log`, `svd_mlp_pytorch`), seleksi champion di validasi, evaluasi held-out test, ekspor ONNX CPU (IR=10, Opset=17), dan pembuatan SHA-256 manifest + ZIP bundel.

## Environment Eksekusi Asli
* **Platform:** Kaggle GPU (`CUDA`), Python `3.13.16`, PyTorch `2.11.0+cu130`, `SEED = 42`.
* **Input Path Kaggle:** `/kaggle/input/datasets/wafabila/day-69-dataset/day69_meetingaction_extractor`.
* **Output Bundel:** `day69_meetingaction_extractor_artifacts.zip` (`13.78 MB`, 22 file).

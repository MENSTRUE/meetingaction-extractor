# Reproducibility, Backup & Disaster Recovery

## 1. Standar Reproducibility
* **Global Seed:** `42` (`random`, `numpy`, `torch`, `PYTHONHASHSEED`).
* **Pin Dependensi:** `scikit-learn==1.6.1` wajib terpasang di `backend/.venv` untuk kompatibilitas `models/text_featurizer.joblib`.
* **Checksum Integritas:** Seluruh 21 artefak model, laporan, dan plot memiliki hash SHA-256 pada `reports/artifact_manifest.json`.

## 2. Backup & Disaster Recovery
1. **Pemulihan Cepat:** `git checkout -- models/ reports/ assets/` atau clone ulang `https://github.com/MENSTRUE/meetingaction-extractor.git`.
2. **Re-train Penuh:** Jalankan `notebooks/day69_meetingaction_extractor.ipynb` di Kaggle dengan dataset input `/kaggle/input/datasets/wafabila/day-69-dataset/day69_meetingaction_extractor` (`SEED=42`).
3. **Verifikasi Pasca-Pemulihan:** Audit SHA-256 terhadap `reports/artifact_manifest.json`, lalu jalankan `python -m pytest -v` dan `npm run build`.

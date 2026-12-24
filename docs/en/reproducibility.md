# Reproducibility, Backup & Disaster Recovery

## 1. Reproducibility Standards
* **Global Seed:** `42` (`random`, `numpy`, `torch`, `PYTHONHASHSEED`).
* **Pinned Dependency:** `scikit-learn==1.6.1` is required in `backend/.venv` for `models/text_featurizer.joblib`.
* **Integrity Checksums:** All 21 model, report, and plot artifacts are SHA-256 hashed in `reports/artifact_manifest.json`.

## 2. Backup & Disaster Recovery
1. **Fast Recovery:** `git checkout -- models/ reports/ assets/` or re-clone `https://github.com/MENSTRUE/meetingaction-extractor.git`.
2. **Full Re-Train:** Execute `notebooks/day69_meetingaction_extractor.ipynb` on Kaggle with input `/kaggle/input/datasets/wafabila/day-69-dataset/day69_meetingaction_extractor` (`SEED=42`).
3. **Post-Recovery Validation:** Verify SHA-256 hashes against `reports/artifact_manifest.json`, then run `python -m pytest -v` and `npm run build`.

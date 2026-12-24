# Technical Documentation — English (`docs/en/`)

Complete technical documentation for **Day 69: MeetingAction Extractor Studio**. All metrics and implementation statuses strictly match verified artifacts in `reports/` and `models/`.

* [dataset_provenance.md](dataset_provenance.md) — Dataset Card: AMI Meeting Corpus, synthetic notes, DialogSum, MeetingBank, and zero-leakage audit.
* [methodology.md](methodology.md) — 3-class mapping, TF-IDF + SVD, `MeetingMLP` architecture, and owner/deadline span extractor.
* [experiments.md](experiments.md) — Experiment design, 4-model comparison, and champion selection logic.
* [model_card.md](model_card.md) — Complete Model Card for `svd_mlp_pytorch` (`meeting_action_extractor.onnx`).
* [evaluation.md](evaluation.md) — Held-out test evaluation, per-class metrics, confusion matrix, and `decision` error analysis.
* [architecture.md](architecture.md) — FastAPI, React/TS, CLI architecture, and API contracts.
* [reproducibility.md](reproducibility.md) — Seed, environment, SHA-256 manifest, backup, and disaster recovery guide.
* [deployment.md](deployment.md) — Local configuration, environment variables, security, and production readiness.
* [limitations.md](limitations.md) — `decision` class limitations, regex span limits, language scope, and scientific claim boundaries.
* [troubleshooting.md](troubleshooting.md) — Common fixes for Windows PowerShell, sklearn, and Vite.

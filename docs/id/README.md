# Dokumentasi Teknis — Bahasa Indonesia (`docs/id/`)

Dokumentasi lengkap untuk **Day 69: MeetingAction Extractor Studio**. Seluruh angka dan status implementasi disinkronkan dengan artefak nyata di `reports/` dan `models/`.

* [dataset_provenance.md](dataset_provenance.md) — Dataset Card: AMI Meeting Corpus, korpus sintetis, DialogSum, MeetingBank, dan audit *zero-leakage*.
* [methodology.md](methodology.md) — Pemetaan 3 kelas, TF-IDF + SVD, arsitektur `MeetingMLP`, dan ekstraktor *owner/deadline*.
* [experiments.md](experiments.md) — Desain eksperimen, perbandingan 4 model, dan logika seleksi champion.
* [model_card.md](model_card.md) — Model Card lengkap `svd_mlp_pytorch` (`meeting_action_extractor.onnx`).
* [evaluation.md](evaluation.md) — Evaluasi held-out test, metrik per-kelas, confusion matrix, dan analisis error `decision`.
* [architecture.md](architecture.md) — Arsitektur FastAPI, React/TS, CLI, dan kontrak API.
* [reproducibility.md](reproducibility.md) — Seed, environment, SHA-256 manifest, backup, dan *disaster recovery*.
* [deployment.md](deployment.md) — Konfigurasi lokal, variabel lingkungan, keamanan, dan kesiapan produksi.
* [limitations.md](limitations.md) — Keterbatasan kelas `decision`, aturan regex, bahasa, dan batas klaim ilmiah.
* [troubleshooting.md](troubleshooting.md) — Solusi error umum di Windows PowerShell, sklearn, dan Vite.

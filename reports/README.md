# Reports — Experiment Evidence & Audits

Seluruh file laporan di folder ini dihasilkan otomatis dari `notebooks/day69_meetingaction_extractor.ipynb` tanpa suntingan manual.

## Inventaris Laporan
* `experiment_config.json`: Seed (`42`), hyperparameter, kelas target, versi Python/PyTorch, dan catatan sumber dataset hulu.
* `auxiliary_sources_audit.json`: Audit ukuran dan skema seluruh 12 file CSV input.
* `dataset_audit.json` & `split_summary.csv`: Distribusi 17.591 kalimat unik pada `train` (8.342), `val` (4.389), dan `test` (4.860).
* `leakage_audit.json`: Bukti pemisahan `note_id` (471/190/190 rapat) + deduplikasi MD5 (`14.904` duplikat dihapus, `0` cross-split meeting overlap, `0` cross-split MD5 overlap).
* `validation_comparison.csv` & `validation_selection.json`: Perbandingan 4 model pada `val` dan penguncian champion `svd_mlp_pytorch` (`Macro-F1=0.662841`).
* `history_svd_mlp_pytorch.csv`: Riwayat training loss dan metrik validasi per epoch (`1–18`).
* `test_metrics.json` & `test_per_class_metrics.csv`: Evaluasi satu kali pada held-out test (`n=4.860`): `Macro-F1=0.6283` (95% CI `0.6140–0.6428`), `Balanced Acc=0.6268`, `action_item F1=0.8327`, `other F1=0.8479`, `decision F1=0.2042`, lengkap dengan confusion matrix.
* `test_errors_top.csv`: 25 kesalahan prediksi dengan *confidence* tertinggi.
* `onnx_validation.json`: Verifikasi paritas numerik ONNX CPU (`passed: true`, `max_abs_diff=2.38e-7`, `median_ms_cpu=0.0203`).
* `artifact_manifest.json`: Checksum SHA-256 seluruh artefak penelitian.

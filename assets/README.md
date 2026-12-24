# Assets — Visual Evidence, Screenshots & Diagrams

Seluruh aset visual di folder ini berasal dari eksekusi nyata notebook eksperimen dan aplikasi lokal.

## Inventaris Aset Aktual
* `plots/01_dataset_overview.png`: Distribusi zona kalimat rapat per split (`train`, `val`, `test`) dan histogram panjang kalimat (`Mean=8.7 kata`).
* `plots/02_learning_curves.png`: Kurva training loss `svd_mlp_pytorch` (18 epoch) dan perbandingan Validation Macro-F1 seluruh model.
* `plots/03_test_evaluation.png`: Confusion Matrix dan Per-Zone Test F1 pada held-out test set (`n=4.860`).
* `diagrams/inference_pipeline.mmd`: Diagram Mermaid alur ekstraksi transkrip rapat hingga checklist export.
* `screenshots/Screenshot 2026-12-24 075528.png`: Tangkapan layar nyata `MeetingAction Extractor Studio` berjalan lokal (`ONNX Ready · svd_mlp_pytorch`, `3 Action Items`, `1 Decisions`, `2 Other`, `15.31 ms`).
* `examples/`: Saat ini kosong (`.gitkeep`); contoh output dapat diekspor sebagai `.md` dari UI atau `--json` dari CLI.

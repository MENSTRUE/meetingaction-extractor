# MeetingAction Extractor Studio — Day 69/100

[![Day](https://img.shields.io/badge/100%20Days%20of%20Projects-Day%2069-10b981?style=flat-square)](#)
[![Champion](https://img.shields.io/badge/Champion-SVD%2BMLP%20ONNX%20CPU-38bdf8?style=flat-square)](models/README.md)
[![Held-Out Macro-F1](https://img.shields.io/badge/Held--Out%20Macro--F1-0.6283-f59e0b?style=flat-square)](reports/README.md)
[![Action Item F1](https://img.shields.io/badge/Action%20Item%20F1-0.8327-10b981?style=flat-square)](reports/README.md)
[![ONNX Latency](https://img.shields.io/badge/ONNX%20CPU%20Median-0.0203%20ms-f59e0b?style=flat-square)](reports/README.md)
[![Tests](https://img.shields.io/badge/Backend%20Pytest-4%2F4%20Passed-10b981?style=flat-square)](backend/README.md)
[![Frontend Build](https://img.shields.io/badge/Vite%20Build-Passed-38bdf8?style=flat-square)](frontend/README.md)
[![License](https://img.shields.io/badge/License-MIT-slate?style=flat-square)](LICENSE)

> **Navigasi Dokumentasi Bilingual:** [🇮🇩 Dokumentasi Lengkap (ID)](docs/id/README.md) · [🇬🇧 Full Documentation (EN)](docs/en/README.md) · [📚 Indeks Docs](docs/README.md) · [🤖 Aturan Agent (`AGENTS.md`)](AGENTS.md)

---

## 1. Gambaran Umum & Ringkasan Eksekutif

**MeetingAction Extractor Studio** adalah proyek ke-69 dalam seri **100 Days of Projects** yang mengubah transkrip rapat mentah menjadi daftar **Action Items** dan **Decisions** terstruktur lengkap dengan **Owner** dan **Deadline**, berjalan lokal sepenuhnya di CPU tanpa memerlukan API LLM eksternal.

Sistem ini memadukan **klasifikator kalimat 3-kelas ringan (`PyTorch SVD+MLP`, diekspor ke ONNX CPU IR=10/Opset=17 dengan median latensi `0.0203 ms`)** dan **Rule-Based Span Extractor** untuk mendeteksi penanggung jawab (`owner`) serta tenggat waktu (`deadline`). Pada **held-out test set (`n = 4.860` kalimat dari `190` rapat terpisah, 0 overlap rapat & MD5)**, model mencapai **Macro-F1 `0.6283` (95% CI `0.6140–0.6428`)** dan **Balanced Accuracy `0.6268`**, dengan performa kuat pada **`action_item` (F1 `0.8327`, Precision `94.3%`)** dan **`other` (F1 `0.8479`)**, serta tantangan yang didokumentasikan secara jujur pada kelas minoritas **`decision` (F1 `0.2042`)**.

Seluruh pipeline sudah terintegrasi ke **Backend FastAPI modular**, **Frontend React 18 + TypeScript + Tailwind CSS** (dengan ekspor **Markdown Checklist `.md`**), serta **CLI checker lokal**.

---

## 2. Masalah Nyata, Target Pengguna & Use Cases

### Pernyataan Masalah Nyata
Transkrip rapat panjang umumnya didominasi obrolan pembuka (*small talk*), klarifikasi, dan diskusi eksploratif. Akibatnya, tindak lanjut konkret (*action items*), keputusan final (*decisions*), penanggung jawab (*owner*), dan tenggat waktu (*deadline*) sering tenggelam dan terlewat setelah rapat selesai.

### Target Pengguna & Skenario Penggunaan
* **Product Manager, Scrum Master & Engineering Lead:** Menyaring transkrip *sprint planning*, *daily standup*, atau *launch review* menjadi *checklist* tindak lanjut siap ekspor.
* **Tim Operasional & Notulis Rapat:** Mempercepat penyusunan notulen rapat secara lokal tanpa mengirim isi rapat rahasia ke layanan cloud eksternal.
* **AI/ML Engineer & Peneliti:** Referensi klasifikasi zona percakapan 3-kelas bebas kebocoran rapat (*zero meeting & MD5 overlap*) dengan ekspor ONNX CPU.

---

## 3. Tujuan, Pertanyaan Riset, Scope & Non-Goals

### Tujuan & Pertanyaan Riset
1. **RQ1:** Seberapa akurat klasifikator ringan TF-IDF/SVD + MLP memisahkan `action_item`, `decision`, dan `other` pada rapat baru yang belum pernah dilihat saat training (*disjoint `note_id`*)?
2. **RQ2:** Model mana (`tfidf_logreg`, `tfidf_sgd_log`, `svd_mlp_pytorch`) yang menghasilkan Validation Macro-F1 tertinggi pada kondisi kelas tidak seimbang?
3. **RQ3:** Apakah kombinasi model ONNX CPU + ekstraktor aturan *owner/deadline* dapat berjalan real-time (`< 20 ms` untuk satu transkrip) pada aplikasi web lokal?

### Scope & Non-Goals
* **In-Scope:** Klasifikasi kalimat rapat 3-kelas (`other`, `decision`, `action_item`), deteksi `speaker`, ekstraksi `owner` & `deadline` berbasis aturan, REST API, antarmuka web interaktif + ekspor `.md`, dan CLI.
* **Non-Goals:** Bukan sistem *speech-to-text* (ASR audio), bukan peringkas abstraktif generatif (LLM summarization), dan belum terintegrasi langsung ke Jira/Slack/Notion.

---

## 4. Before — Now — Next

| Fase | Kondisi & Progres Aktual |
| :--- | :--- |
| **Before** | Catatan rapat ditinjau manual dari transkrip panjang sehingga *action item* dan *deadline* rawan terlewat; belum ada pipeline teraudit per `note_id`, model ONNX CPU, maupun studio interaktif. |
| **Now (Verified)** | 12 file CSV diaudit; 17.591 kalimat unik dari 851 rapat (`471` train / `190` val / `190` test) terverifikasi **0 overlap rapat & MD5**; champion `svd_mlp_pytorch` diekspor ke `models/meeting_action_extractor.onnx` (`max_abs_diff=2.38e-7`, `0.0203 ms`); Held-Out Test Macro-F1 `0.6283` (`action_item` F1 `0.8327`); Backend FastAPI (`pytest` 4/4 PASSED), Frontend React/TS/Tailwind (`npm run build` PASSED & diuji lokal `:5173`), CLI `scripts/extract_meeting.py`, dan screenshot nyata sudah tersedia. |
| **Next (Planned)** | Peningkatan recall & precision kelas `decision` (saat ini F1 `0.2042`) menggunakan konteks kalimat tetangga (*sliding window*) atau encoder transformer ringan, integrasi input audio ASR (Whisper), integrasi webhook Jira/Linear, uji UI Playwright, dan kontainerisasi Docker. |

---

## 5. Status Implementasi & Kematangan Fitur

| Komponen / Fitur | Status | Bukti Verifikasi |
| :--- | :---: | :--- |
| Notebook Eksperimen Kaggle (`notebooks/day69_meetingaction_extractor.ipynb`) | ✅ Implemented & Verified | Dieksekusi penuh (GPU CUDA), menghasilkan 22 artefak teraudit |
| Zero-Leakage Audit (`note_id` + MD5) | ✅ Implemented & Verified | `reports/leakage_audit.json` (`cross_split_meeting_overlap: 0`, `cross_split_md5_overlap: 0`) |
| Ekspor ONNX CPU (`models/meeting_action_extractor.onnx`) | ✅ Implemented & Verified | `reports/onnx_validation.json` (`passed: true`, `0.0203 ms`) |
| Backend FastAPI (`/health`, `/api/v1/metrics`, `/api/v1/extract`) | ✅ Implemented & Verified | `python -m pytest -v` -> `4 passed` (`scikit-learn==1.6.1`) |
| Frontend Studio (Presets, Filter Zona, Owner/Deadline Badges, Export `.md`) | ✅ Implemented & Verified | `npm run build` (`tsc && vite build`, `3.25s`) + screenshot aplikasi lokal |
| CLI Extractor (`scripts/extract_meeting.py`) | ✅ Implemented | Siap dijalankan lokal; belum diuji dalam pipeline CI |
| Peningkatan Kelas `decision` (Context Window / Transformer) & Uji UI | ⏳ Planned | Belum diimplementasikan |
| Cloud Deployment & Docker | ⏳ Planned | Panduan kesiapan tersedia di [docs/id/deployment.md](docs/id/deployment.md) |

---

## 6. Arsitektur Sistem & Alur End-to-End

```mermaid
flowchart LR
  U[Pengguna / Browser UI :5173 / CLI] -->|HTTP JSON Transcript| API[FastAPI Backend :8000]
  API --> SPLIT[Speaker & Line Parser + clean_sentence]
  SPLIT --> FEAT[TF-IDF 9.630 vocab + TruncatedSVD 192]
  FEAT --> ONNX[ONNX Runtime CPU: meeting_action_extractor.onnx]
  ONNX --> ZONE[3-Class Softmax: OTHER / DECISION / ACTION_ITEM]
  ZONE --> SPAN[Rule Span Extractor: Owner & Deadline Regex]
  SPAN -->|Structured Items + Export MD| U
```

* **Latensi Terukur:** Inferensi ONNX CPU per kalimat memiliki median **`0.0203 ms`**. Pada pengujian aplikasi lokal untuk 1 transkrip 6 baris, waktu *end-to-end* API (parsing + TF-IDF/SVD + ONNX + ekstraksi owner/deadline) terukur **`15.31 ms`**.

### Tangkapan Layar Aplikasi Nyata

![MeetingAction Extractor Studio — Live Application](assets/screenshots/Screenshot%202026-12-24%20075528.png)
*Gambar 1: Tangkapan layar nyata `MeetingAction Extractor Studio` berjalan lokal (`http://localhost:5173`) terhubung langsung ke Backend FastAPI (`ONNX Ready · svd_mlp_pytorch`), menampilkan kartu metrik Held-Out Test (`0.6283`), Zero-Leakage (`0 Overlap`), ONNX Parity (`0.0203 ms`), serta hasil ekstraksi `3 Action Items`, `1 Decisions`, `2 Other` (`15.31 ms`) lengkap dengan badge Owner & Deadline.*

---

## 7. Sumber Dataset, Provenance, Lisensi & Audit

Folder `datasets/` **sengaja tidak disimpan di Git** sesuai *Fixed Standard*. Data berasal dari bundel Kaggle (`/kaggle/input/datasets/wafabila/day-69-dataset/day69_meetingaction_extractor`) yang memuat 12 file CSV dari sumber-sumber berikut:

| File di Kaggle | Sumber Hulu Asli (URL) | Peran dalam Eksperimen | Lisensi Hulu |
| :--- | :--- | :--- | :--- |
| `meeting_notes_ami_{train,validation,test}.csv` | [Jvachier/meeting-notes-extractive-v1](https://huggingface.co/datasets/Jvachier/meeting-notes-extractive-v1) (berbasis [AMI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/corpus/)) | **Korpus Training/Val/Test Utama:** kalimat rapat AMI beranotasi zona (`action_item`, `decision`, `discussion`) | CC-BY-4.0 |
| `meeting_notes_synthetic_{train,validation,test}.csv` | [Jvachier/meeting-notes-extractive-v1](https://huggingface.co/datasets/Jvachier/meeting-notes-extractive-v1) (subset sintetis) | **Korpus Training/Val/Test Utama:** catatan rapat sintetis dengan anotasi zona & *deadline spans* | CC-BY-4.0 |
| `dialogsum_{train,validation,test}.csv` | [knkarthick/dialogsum](https://huggingface.co/datasets/knkarthick/dialogsum) | **Sumber Sekunder Teraudit:** tercatat di `reports/auxiliary_sources_audit.json`, tidak dipakai pada split utama | Periksa kartu dataset HF |
| `meetingbank_{train,validation,test}.csv` | [huuuyeah/meetingbank](https://huggingface.co/datasets/huuuyeah/meetingbank) | **Sumber Sekunder Teraudit:** tercatat di `reports/auxiliary_sources_audit.json`, tidak dipakai pada split utama | Periksa kartu dataset HF |

### Definisi Kelas, Pembersihan & Zero-Leakage Audit
* **Pemetaan 3 Kelas:** `action_item` -> `action_item`, `decision` -> `decision`, seluruh zona lainnya (`discussion`, `context`, `closing`, dll.) -> `other`.
* **Pembersihan & Pembatasan:** Kalimat `< 6` karakter dibuang, spasi dinormalisasi; seluruh baris `action_item` dan `decision` dipertahankan, sedangkan `other` dibatasi deterministik (`train=10.000`, `val=5.000`, `test=5.000` sebelum deduplikasi).
* **Zero-Leakage Audit:** Split resmi berdasarkan `note_id` dikunci terlebih dahulu pada `test`, dilanjutkan deduplikasi MD5 lintas split (**14.904 duplikat dihapus**). Hasil akhir: **`cross_split_meeting_overlap = 0`** dan **`cross_split_md5_overlap = 0` (`verified_disjoint: true`)**.
* **Pencegahan Kebocoran Fitur:** `TfidfVectorizer` (vocab aktual `9.630`, n-gram 1–2, `min_df=2`) dan `TruncatedSVD` (192 komponen) di-`fit` **hanya pada split `train`**.

| Split | Rapat Unik (`note_id`) | `other` | `decision` | `action_item` | Total Kalimat Unik |
| :--- | ---: | ---: | ---: | ---: | ---: |
| `train` | 471 | 6.543 | 432 | 1.367 | 8.342 |
| `val` | 190 | 3.100 | 243 | 1.046 | 4.389 |
| `test` (Held-Out) | 190 | 3.308 | 323 | 1.229 | 4.860 |
| **Total** | **851** | **12.951** | **998** | **3.642** | **17.591** |

![Dataset Overview](assets/plots/01_dataset_overview.png)
*Gambar 2: Distribusi zona kalimat rapat per split (kiri) dan histogram panjang kalimat dengan rata-rata `8.7` kata (kanan) dari `assets/plots/01_dataset_overview.png`.*

---

## 8. Metodologi, Desain Eksperimen & Seleksi Champion

### Arsitektur Model Champion (`svd_mlp_pytorch`)
* **Feature Pipeline:** `TfidfVectorizer(max_features=25000, ngram_range=(1,2), sublinear_tf=True, min_df=2)` (`9.630` fitur) -> `TruncatedSVD(n_components=192, random_state=42)`.
* **Classifier (`MeetingMLP`):** `Linear(192->256) -> BatchNorm1d -> SiLU -> Dropout(0.30) -> Linear(256->128) -> BatchNorm1d -> SiLU -> Dropout(0.20) -> Linear(128->3)`.
* **Training:** 18 epoch, `batch_size=128`, `AdamW(lr=1.5e-3, weight_decay=1e-4)`, `CrossEntropyLoss` berbobot invers frekuensi kelas, `SEED=42`.

### Perbandingan Validasi (`n = 4.389`, `190` rapat)
Seleksi champion dilakukan **murni pada split `val`** berdasarkan **Macro-F1 tertinggi** (*tie-breaker*: `balanced_acc`), hanya dari model *trainable*:

| Model | Trainable | Val Macro-F1 ↑ | Val Balanced Acc ↑ | Val Accuracy ↑ | Status |
| :--- | :---: | ---: | ---: | ---: | :---: |
| **`svd_mlp_pytorch`** | Ya | **0.662841** | **0.686355** | 0.820460 | 🏆 **Champion** |
| `tfidf_logreg` | Ya | 0.661035 | 0.650752 | 0.854409 | Pembanding |
| `tfidf_sgd_log` | Ya | 0.634659 | 0.609376 | **0.870358** | Pembanding |
| `baseline_majority` | Tidak | 0.275960 | 0.333333 | 0.706311 | Baseline |

![Learning Curves & Validation Comparison](assets/plots/02_learning_curves.png)
*Gambar 3: Kurva training loss `svd_mlp_pytorch` selama 18 epoch dan perbandingan Validation Macro-F1 antar-model (`assets/plots/02_learning_curves.png`).*

---

## 9. Evaluasi Final Held-Out Test, Confusion Matrix & Error Analysis

Champion `svd_mlp_pytorch` dievaluasi **satu kali** pada held-out test set (`n = 4.860` kalimat dari `190` rapat baru):
* **Macro-F1:** `0.6283` (95% Bootstrap CI, 500 resample: `0.6140 – 0.6428`)
* **Balanced Accuracy:** `0.6268`

### Metrik Per-Kelas (Held-Out Test)
| Kelas (`zone_label`) | Precision | Recall | F1-Score | Support |
| :--- | ---: | ---: | ---: | ---: |
| `other` | 0.8488 | 0.8470 | 0.8479 | 3.308 |
| `decision` | 0.1582 | 0.2879 | 0.2042 | 323 |
| `action_item` | **0.9434** | 0.7453 | **0.8327** | 1.229 |

### Confusion Matrix (Held-Out Test)
| True \ Predicted | `other` | `decision` | `action_item` |
| :--- | ---: | ---: | ---: |
| **`other`** | **2.802** | 453 | 53 |
| **`decision`** | 228 | **93** | 2 |
| **`action_item`** | 271 | 42 | **916** |

![Test Evaluation](assets/plots/03_test_evaluation.png)
*Gambar 4: Confusion Matrix dan F1-Score per kelas pada held-out test set (`assets/plots/03_test_evaluation.png`).*

> **Interpretasi Jujur & Error Analysis:** Deteksi `action_item` sudah sangat kuat (**Precision `94.3%`**, **F1 `0.8327`**) karena kalimat tugas memiliki penanda leksikal jelas (*will*, *please*, *by Friday*). Sebaliknya, kelas `decision` (hanya `5.2%` data training) memiliki F1 rendah (`0.2042`) karena keputusan dalam rapat AMI sering tersirat dalam dialog percakapan biasa (*"okay, let's go with that"*) yang tanpa konteks kalimat sebelumnya sulit dibedakan dari `other` (`453` kalimat `other` terprediksi `decision` dan `228` `decision` terprediksi `other`). 25 error dengan *confidence* tertinggi diarsipkan di `reports/test_errors_top.csv`.

---

## 10. Artefak Model, Backend API & Frontend Studio

* **Artefak Utama (`models/`):** `meeting_action_extractor.onnx` (IR=10, Opset=17, input `svd_features` `[batch, 192]`, `max_abs_diff=2.38e-7`, CPU median `0.0203 ms`), `text_featurizer.joblib` (`scikit-learn==1.6.1`), `svd_mlp_pytorch.pt`, `tfidf_logreg.joblib`, dan `model_metadata.json`.
* **Backend API (`backend/`):** FastAPI modular dengan endpoint `GET /health`, `GET /api/v1/metrics`, dan `POST /api/v1/extract`. Validasi input via Pydantic v2 (HTTP 422 jika transkrip kosong). Detail: [backend/README.md](backend/README.md).
* **Frontend Studio (`frontend/`):** React 18 + TypeScript + Tailwind CSS dengan 2 preset rapat, filter zona (`All`, `Action Item`, `Decision`, `Other`), badge **Owner** & **Deadline**, panel metrik live, dan **Export Markdown Checklist (`.md`)**. Detail: [frontend/README.md](frontend/README.md).

---

## 11. Struktur Repository Aktual

```text
meetingaction-extractor/
├── README.md                                  # Dokumentasi utama (file ini)
├── AGENTS.md                                  # Aturan operasional coding agent
├── LICENSE                                    # Lisensi MIT
├── .gitignore
├── .env.example
├── notebooks/
│   ├── README.md
│   └── day69_meetingaction_extractor.ipynb    # Notebook eksperimen Kaggle asli
├── models/
│   ├── README.md
│   ├── meeting_action_extractor.onnx          # Champion SVD+MLP ONNX CPU
│   ├── text_featurizer.joblib                 # TF-IDF (9.630) + SVD (192)
│   ├── svd_mlp_pytorch.pt
│   ├── tfidf_logreg.joblib
│   └── model_metadata.json
├── reports/                                   # 13 file JSON/CSV audit, metrik & SHA-256 manifest
├── assets/
│   ├── README.md
│   ├── plots/                                 # 01_dataset_overview.png, 02_learning_curves.png, 03_test_evaluation.png
│   ├── diagrams/                              # inference_pipeline.mmd
│   ├── screenshots/                           # Screenshot 2026-12-24 075528.png
│   └── examples/
├── backend/                                   # FastAPI modular + ONNX CPU + Rule Span Extractor + pytest
├── frontend/                                  # React 18 + TS + Vite + Tailwind CSS
├── docs/
│   ├── README.md                              # Indeks navigasi bilingual
│   ├── id/                                    # 11 dokumen teknis Bahasa Indonesia
│   └── en/                                    # 11 dokumen teknis Bahasa Inggris
└── scripts/
    ├── README.md
    └── extract_meeting.py                     # CLI extractor lokal
```

---

## 12. Persyaratan, Instalasi, Menjalankan & Pengujian (Windows PowerShell)

### Persyaratan Hardware & Software
* **OS:** Windows 10/11 (PowerShell), Linux, atau macOS.
* **RAM:** Minimal 2 GB (sangat ringan, tanpa bobot LLM/Transformer di runtime).
* **Software:** Python `3.11+` (`scikit-learn==1.6.1` wajib dipin agar cocok dengan `models/text_featurizer.joblib`), Node.js `18+` & `npm`.

### 1. Setup & Pengujian Backend (`pytest`)
```powershell
Set-Location "D:\porto\100 day\day 69\backend"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m pytest -v
```

### 2. Menjalankan Backend API (`http://127.0.0.1:8000`)
```powershell
Set-Location "D:\porto\100 day\day 69\backend"
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --port 8000
```

### 3. Setup, Build & Menjalankan Frontend (`http://localhost:5173`)
```powershell
Set-Location "D:\porto\100 day\day 69\frontend"
npm install
npm run build
npm run dev
```

### 4. Inferensi Tanpa Menjalankan Server (CLI)
```powershell
Set-Location "D:\porto\100 day\day 69"
.\backend\.venv\Scripts\python.exe scripts\extract_meeting.py "Bob: I will finish the OAuth2 migration by Friday."
```

---

## 13. Reproducibility, Backup, Disaster Recovery & Deployment

* **Reproducibility:** Global `SEED = 42`, seluruh artefak model, laporan, dan plot memiliki checksum SHA-256 pada `reports/artifact_manifest.json`.
* **Backup & Disaster Recovery:** Jika artefak hilang, pulihkan lewat `git checkout -- models/ reports/ assets/` atau jalankan ulang `notebooks/day69_meetingaction_extractor.ipynb` pada bundel dataset Kaggle `/kaggle/input/datasets/wafabila/day-69-dataset/day69_meetingaction_extractor`. Detail: [docs/id/reproducibility.md](docs/id/reproducibility.md).
* **Deployment Readiness:** Terverifikasi berjalan penuh secara **lokal** (Windows PowerShell). Panduan kontainerisasi dan keamanan produksi tersedia di [docs/id/deployment.md](docs/id/deployment.md).

---

## 14. Keamanan, Privasi, Keterbatasan & Batas Klaim

* **Privasi:** Transkrip rapat diproses sepenuhnya di memori lokal dan tidak disimpan ke database maupun dikirim ke pihak ketiga.
* **Keterbatasan Utama:**
  1. Performa kelas `decision` masih rendah (`F1 0.2042`) karena minimnya dukungan data (`432` kalimat di train) dan ketergantungan keputusan pada konteks multi-kalimat.
  2. Ekstraktor `owner` dan `deadline` bersifat berbasis regex/aturan (*rule-based*), sehingga format tanggal kompleks atau penyebutan implisit bisa terlewat.
  3. Model dilatih pada transkrip berbahasa Inggris; performa pada rapat Bahasa Indonesia belum dievaluasi.
* **Batas Klaim:** Prototipe riset fungsional untuk asistensi notulen rapat — pengguna tetap perlu meninjau hasil ekstraksi sebelum membagikan notulen resmi.

---

## 15. Roadmap, Troubleshooting & FAQ

### Roadmap Prioritas
* **P1 (High):** Konteks kalimat tetangga (*previous + current + next utterance*) atau model transformer ringan untuk menaikkan F1 `decision` ke `>= 0.55` (*acceptance*: evaluasi held-out test baru).
* **P2 (Medium):** Dukungan input audio via Whisper lokal + format timestamp VTT/SRT (*acceptance*: unit test parser SRT/VTT lulus).
* **P3 (Low):** Pengujian UI Playwright + Dockerfile multi-stage (*acceptance*: CI GitHub Actions hijau).

### Troubleshooting Singkat
* **`InconsistentVersionWarning` sklearn:** Pastikan `scikit-learn==1.6.1` terpasang di `backend/.venv`.
* **Status `API Offline` di UI:** Pastikan Uvicorn berjalan di `http://127.0.0.1:8000` lalu refresh (`F5`).
* Detail lengkap: [docs/id/troubleshooting.md](docs/id/troubleshooting.md).

### FAQ
* **Apakah perlu GPU atau internet untuk menjalankan aplikasi?** Tidak. Seluruh inferensi berjalan 100% offline di CPU lokal menggunakan `onnxruntime`.
* **Apakah harus training ulang?** Tidak. Model ONNX (`models/meeting_action_extractor.onnx`) dan featurizer (`models/text_featurizer.joblib`) sudah tersedia di repository.

---

## 16. Lisensi, Atribusi & Referensi

* **Lisensi Kode:** [MIT License](LICENSE) — © 2026 Wafa Bila Syaefurokhman.
* **Atribusi Dataset Pihak Ketiga:** AMI Meeting Corpus (`https://groups.inf.ed.ac.uk/ami/corpus/`), DialogSum (`knkarthick/dialogsum`), MeetingBank (`huuuyeah/meetingbank`), serta [Jvachier/meeting-notes-extractive-v1](https://huggingface.co/datasets/Jvachier/meeting-notes-extractive-v1) (CC-BY-4.0).
* **Dokumentasi Tambahan:**
  * [docs/README.md](docs/README.md) · [docs/id/README.md](docs/id/README.md) · [docs/en/README.md](docs/en/README.md)
  * [backend/README.md](backend/README.md) · [frontend/README.md](frontend/README.md) · [models/README.md](models/README.md) · [reports/README.md](reports/README.md) · [assets/README.md](assets/README.md) · [notebooks/README.md](notebooks/README.md) · [scripts/README.md](scripts/README.md)


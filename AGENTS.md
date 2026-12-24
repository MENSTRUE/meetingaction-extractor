# AGENTS.md — Operational Engineering Rules (Day 69: MeetingAction Extractor)

Dokumen ini adalah kontrak operasional wajib bagi coding agent yang memodifikasi kode, artefak, atau dokumentasi pada repository `meetingaction-extractor`.

## 1. Project Context & Objectives
* **Tujuan:** Mengklasifikasikan kalimat transkrip rapat menjadi `other`, `decision`, atau `action_item` menggunakan `models/meeting_action_extractor.onnx` (CPU) + mengekstrak `owner` dan `deadline` secara deterministik.

## 2. Source-of-Truth Priority
1. Artefak aktual di `models/` dan `reports/` (`test_metrics.json`, `test_per_class_metrics.csv`, `validation_selection.json`, `onnx_validation.json`, `leakage_audit.json`, `artifact_manifest.json`).
2. Kode sumber aktual di `backend/app/`, `frontend/src/`, `scripts/`, dan `notebooks/day69_meetingaction_extractor.ipynb`.
3. `README.md` root, `docs/id/`, dan `docs/en/`.

## 3. Filesystem Invariants (FIXED STANDARD)
* **DILARANG** menghapus atau mengganti nama folder utama: `notebooks/`, `models/`, `reports/`, `assets/`, `backend/`, `frontend/`, `docs/`, `scripts/`.
* **DILARANG** membuat folder `datasets/` di root repository.
* Gunakan `.gitkeep` hanya untuk folder kosong yang perlu dilacak Git.

## 4. Before — Now — Next Guardrails
* **Before:** Review transkrip rapat manual tanpa klasifikator ONNX & span extractor.
* **Now (Verified):** 17.591 kalimat unik (851 rapat, `0` overlap `note_id` & MD5), `svd_mlp_pytorch` ONNX CPU (`0.0203 ms`, Held-Out Macro-F1 `0.6283`, `action_item` F1 `0.8327`), FastAPI (`pytest` 4/4 PASSED), React/TS/Tailwind (`npm run build` PASSED), CLI & screenshot nyata tersedia.
* **Next (Planned):** Peningkatan kelas `decision` (konteks kalimat tetangga / transformer), input ASR audio, Playwright E2E, Docker. Jangan tandai item *Next* sebagai selesai tanpa bukti pengujian.

## 5. Dataset, Model & Scientific Integrity
* Jangan memodifikasi checkpoint di `models/` tanpa permintaan eksplisit dan pembaruan `reports/artifact_manifest.json` (SHA-256).
* Pertahankan urutan kelas: `["other", "decision", "action_item"]`.
* Pertahankan `scikit-learn==1.6.1` di `backend/requirements.txt` agar kompatibel dengan `models/text_featurizer.joblib`.
* Selalu bedakan **Validation** (`Macro-F1 0.6628`) vs **Held-Out Test** (`Macro-F1 0.6283`).
* Jangan menyembunyikan rendahnya F1 kelas `decision` (`0.2042`) — dokumentasikan secara jujur.
* **DILARANG** mengarang tautan Hugging Face untuk `meeting_notes_synthetic` yang belum terverifikasi.

## 6. Coding, Security & Testing Standards
* **Backend (`backend/AGENTS.md`):** FastAPI modular, Pydantic v2, ONNX Runtime CPU (tanpa `torch` di runtime API), validasi input kosong (HTTP 422), tanpa penyimpanan transkrip ke DB/disk. Wajib lulus `python -m pytest -v`.
* **Frontend (`frontend/AGENTS.md`):** React 18 + strict TypeScript + Vite + Tailwind CSS. Wajib terhubung ke API nyata dan lulus `npm run build`.
* **Dokumentasi Bilingual:** Perubahan pada API, model, atau aset wajib disinkronkan setara ke `README.md`, `docs/id/`, `docs/en/`, dan README komponen.

## 7. Git Hygiene, Prohibited Actions & Definition of Done
* Gunakan Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
* **Prohibited Actions:** Menghapus `reports/`, menambahkan folder `datasets/`, mengarang metrik/screenshot, mengklaim fitur berjalan tanpa tes.
* **Change Checklist / Definition of Done:**
  - [ ] `python -m pytest -v` di `backend/` lulus
  - [ ] `npm run build` di `frontend/` lulus
  - [ ] Semua tautan relatif & gambar di Markdown terverifikasi ada
  - [ ] `docs/id/` dan `docs/en/` memiliki cakupan setara

# Arsitektur Sistem

## 1. Backend (`backend/`)
* **Framework:** FastAPI + Uvicorn + ONNX Runtime CPU (`CPUExecutionProvider`).
* **Startup:** `lifespan` memuat `models/text_featurizer.joblib` dan `models/meeting_action_extractor.onnx` satu kali saat startup.
* **Endpoints:** `GET /health`, `GET /api/v1/metrics`, `POST /api/v1/extract`.

## 2. Frontend (`frontend/`)
* **Stack:** React 18, TypeScript (strict), Vite, Tailwind CSS, `lucide-react`.
* **Alur:** `useMeetingExtractor` mengambil status/metrik dan mengirim transkrip ke `POST /api/v1/extract`. Mendukung filter zona dan ekspor `meeting_action_checklist.md`.

## 3. CLI (`scripts/extract_meeting.py`)
* Memanggil `MeetingActionEngine` langsung untuk penggunaan terminal atau skrip lokal tanpa server HTTP.

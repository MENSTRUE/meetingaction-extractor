# System Architecture

## 1. Backend (`backend/`)
* **Framework:** FastAPI + Uvicorn + ONNX Runtime CPU (`CPUExecutionProvider`).
* **Startup:** `lifespan` loads `models/text_featurizer.joblib` and `models/meeting_action_extractor.onnx` once at startup.
* **Endpoints:** `GET /health`, `GET /api/v1/metrics`, `POST /api/v1/extract`.

## 2. Frontend (`frontend/`)
* **Stack:** React 18, TypeScript (strict), Vite, Tailwind CSS, `lucide-react`.
* **Flow:** `useMeetingExtractor` fetches health/metrics and posts transcripts to `POST /api/v1/extract`. Supports zone filtering and `meeting_action_checklist.md` export.

## 3. CLI (`scripts/extract_meeting.py`)
* Directly invokes `MeetingActionEngine` for terminal or local scripting without an HTTP server.

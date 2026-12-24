# Backend — MeetingAction Extractor API (FastAPI + ONNX CPU)

Backend modular berbasis **FastAPI** yang memecah transkrip rapat per baris/pembicara, menjalankan inferensi 3-kelas (`other`, `decision`, `action_item`) melalui `models/meeting_action_extractor.onnx` pada CPU, serta mengekstrak `owner` dan `deadline` secara deterministik.

## Arsitektur Modular
* `app/main.py`: Inisialisasi FastAPI, CORS, dan `lifespan` model loader.
* `app/core/config.py`: Konfigurasi lingkungan berbasis `pydantic-settings`.
* `app/schemas/meeting.py`: Skema Pydantic v2 (`ExtractRequest`, `ExtractedItem`, `ExtractResponse`, `HealthResponse`).
* `app/inference/extractor.py`: Parser baris pembicara (`Speaker: text`), normalisasi teks, dan ekstraktor regex `extract_owner` serta `extract_deadline`.
* `app/inference/engine.py`: `MeetingActionEngine` — memuat `text_featurizer.joblib` (`TF-IDF` + `SVD`) dan `meeting_action_extractor.onnx` (`CPUExecutionProvider`), melakukan softmax logits, dan menggabungkan hasil span extractor.
* `app/services/meeting_service.py`: Layer orkestrasi ekstraksi dan pembacaan laporan `reports/*.json`.
* `app/api/routes/{health,extract}.py`: Definisi REST API endpoints.
* `tests/test_api.py`: 4 pengujian integrasi API nyata (`/health`, `/api/v1/metrics`, `/api/v1/extract`, dan validasi input kosong `422`).

## Kontrak Endpoint REST API
| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/health` | Status model ONNX, nama champion, tensor input (`svd_features`), dan daftar kelas |
| `GET` | `/api/v1/metrics` | Ringkasan metrik nyata dari `reports/*.json` |
| `POST` | `/api/v1/extract` | Input `{"transcript": "..."}` (`6–50.000` karakter) -> Output agregat jumlah per zona + daftar `items` (`line_number`, `speaker`, `text`, `zone`, `confidence`, `probabilities`, `owner`, `deadline`) + `latency_ms`. |

## Setup, Pengujian & Menjalankan (PowerShell)
```powershell
Set-Location "D:\porto\100 day\day 69\backend"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m pytest -v
uvicorn app.main:app --reload --port 8000
```

## Troubleshooting
* **`InconsistentVersionWarning` sklearn:** Pastikan `scikit-learn==1.6.1` terpasang di `.venv`.
* **HTTP 422 pada `/api/v1/extract`:** Pastikan minimal terdapat 1 baris kalimat dengan panjang `>= 6` karakter.

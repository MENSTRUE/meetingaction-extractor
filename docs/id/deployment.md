# Panduan Deployment & Kesiapan Produksi

## Status Kesiapan
Terverifikasi berjalan penuh secara **lokal** pada Windows PowerShell (Backend `:8000`, Frontend `:5173`). Kontainerisasi Docker dan *cloud deployment* masih berstatus *planned*.

## Variabel Lingkungan (`.env.example`)
* `HOST=0.0.0.0`, `PORT=8000`
* `CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173`
* `MODELS_DIR=../models`, `REPORTS_DIR=../reports`
* `VITE_API_BASE_URL=http://127.0.0.1:8000`

## Keamanan & Sumber Daya
* Sangat ringan (tidak memuat PyTorch atau model Transformer di runtime; cukup RAM < 512 MB).
* Batasi `CORS_ORIGINS` dan aktifkan HTTPS + *rate limiting* di reverse proxy sebelum deployment publik.

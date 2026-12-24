# Deployment Guidance & Readiness

## Current Readiness
Fully verified for **local execution** on Windows PowerShell (Backend `:8000`, Frontend `:5173`). Docker containerization and cloud deployment remain *planned*.

## Environment Variables (`.env.example`)
* `HOST=0.0.0.0`, `PORT=8000`
* `CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173`
* `MODELS_DIR=../models`, `REPORTS_DIR=../reports`
* `VITE_API_BASE_URL=http://127.0.0.1:8000`

## Security & Resource Notes
* Lightweight footprint (no PyTorch or Transformer weights loaded at runtime; `< 512 MB` RAM).
* Restrict `CORS_ORIGINS` and enforce HTTPS + rate limiting at the reverse proxy layer before public deployment.

# Troubleshooting

| Masalah | Penyebab | Solusi | Verifikasi |
| :--- | :--- | :--- | :--- |
| `InconsistentVersionWarning` sklearn | Versi lokal berbeda dari `1.6.1` | Jalankan `pip install scikit-learn==1.6.1` di `backend/.venv` | `python -m pytest -v` bebas warning sklearn |
| HTTP `422` saat klik Extract | Transkrip kosong atau seluruh baris `< 6` karakter | Masukkan minimal 1 kalimat rapat (`>= 6` karakter) | Respons `200 OK` muncul di panel hasil |
| Badge `API Offline` di UI | Server FastAPI belum aktif di port `8000` | Jalankan `uvicorn app.main:app --reload --port 8000` lalu refresh (`F5`) | Badge berubah hijau `ONNX Ready · svd_mlp_pytorch` |
| Error `TS2339` pada `import.meta.env` | File `frontend/src/vite-env.d.ts` hilang | Pastikan berisi `/// <reference types="vite/client" />` | `npm run build` sukses |

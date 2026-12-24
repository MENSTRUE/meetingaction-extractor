# backend/AGENTS.md

Aturan khusus pengembangan `backend/`:
1. Pertahankan pemisahan layer: `api/routes` -> `services` -> `inference` -> `schemas`.
2. Dilarang mengimpor `torch` pada runtime API; gunakan `onnxruntime` (`CPUExecutionProvider`) saja.
3. Pertahankan urutan kelas `["other", "decision", "action_item"]` dan `scikit-learn==1.6.1` di `requirements.txt`.
4. Validasi seluruh input via Pydantic v2 dan tolak input kosong dengan HTTP 422.
5. Setiap perubahan wajib lolos `python -m pytest -v`.

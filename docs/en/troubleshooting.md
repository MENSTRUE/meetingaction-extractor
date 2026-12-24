# Troubleshooting

| Issue | Cause | Fix | Verification |
| :--- | :--- | :--- | :--- |
| `InconsistentVersionWarning` on sklearn | Local version differs from `1.6.1` | Run `pip install scikit-learn==1.6.1` in `backend/.venv` | `python -m pytest -v` runs without sklearn warnings |
| HTTP `422` on Extract | Empty transcript or all lines `< 6` chars | Provide at least one utterance (`>= 6` chars) | `200 OK` response renders in Studio |
| `API Offline` badge in UI | FastAPI server not running on port `8000` | Start `uvicorn app.main:app --reload --port 8000` and refresh (`F5`) | Badge turns green `ONNX Ready · svd_mlp_pytorch` |
| `TS2339` error on `import.meta.env` | Missing `frontend/src/vite-env.d.ts` | Ensure it contains `/// <reference types="vite/client" />` | `npm run build` succeeds |

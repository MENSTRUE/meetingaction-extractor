# Frontend — MeetingAction Extractor Studio (React + TS + Tailwind)

Antarmuka web interaktif berbasis **React 18, TypeScript (strict), Vite, dan Tailwind CSS** yang terhubung langsung ke Backend FastAPI (`http://127.0.0.1:8000`).

## Arsitektur Komponen
* `src/pages/HomePage.tsx`: Halaman utama yang merangkai `Navbar`, `MetricsBar`, banner error, dan `MeetingStudio`.
* `src/hooks/useMeetingExtractor.ts`: Hook untuk memuat `/health` & `/api/v1/metrics` dan mengirim transkrip ke `POST /api/v1/extract`.
* `src/services/api.ts`: Klien HTTP `fetch` menuju `VITE_API_BASE_URL` (default `http://127.0.0.1:8000`).
* `src/components/Navbar.tsx`: Menampilkan status koneksi ONNX (`ONNX Ready · svd_mlp_pytorch` / `API Offline`) dan badge `CPU Runtime`.
* `src/components/MetricsBar.tsx`: Menampilkan 3 kartu bukti eksperimen nyata (Held-Out Test Macro-F1 `0.6283`, Zero-Leakage `0 Overlap`, ONNX CPU Parity `0.0203 ms`).
* `src/components/MeetingStudio.tsx`: Editor transkrip rapat, 2 preset cepat (*Sprint Planning Sync* & *Product Launch Review*), ringkasan jumlah zona, tab filter (`All`, `Action Item`, `Decision`, `Other`), kartu hasil lengkap dengan *confidence*, badge **Owner** & **Deadline**, serta tombol **Export MD** (`meeting_action_checklist.md`).

## Setup, Build & Run (PowerShell)
```powershell
Set-Location "D:\porto\100 day\day 69\frontend"
npm install
npm run build
npm run dev
```

## Keterbatasan UX & Pengujian
* Membutuhkan Backend FastAPI aktif pada `http://127.0.0.1:8000`.
* Build produksi (`npm run build`) sudah terverifikasi; pengujian unit/E2E UI otomatis (Vitest/Playwright) masih *planned*.

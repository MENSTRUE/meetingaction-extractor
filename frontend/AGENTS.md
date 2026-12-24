# frontend/AGENTS.md

Aturan khusus pengembangan `frontend/`:
1. Dilarang membuat data *mock* di UI; semua ekstraksi dan metrik wajib berasal dari `src/services/api.ts`.
2. Pertahankan strict TypeScript (`tsconfig.json`) dan `src/vite-env.d.ts`.
3. Tangani seluruh state *loading*, *error*, dan *empty* secara eksplisit.
4. Setiap perubahan wajib lolos `npm run build` (`tsc && vite build`).

# Keterbatasan & Batas Klaim Ilmiah

1. **Performa Kelas `decision` Rendah (`F1 0.2042`):** Kelas `decision` hanya `5.2%` data training dan sering membutuhkan konteks percakapan sebelumnya untuk dibedakan dari diskusi umum (`other`).
2. **Evaluasi Per-Kalimat Terisolasi:** Model belum membaca konteks kalimat sebelum/sesudah (*turn-level context*).
3. **Ekstraktor Owner & Deadline Berbasis Regex:** Format tanggal tidak standar (mis. *"akhir kuartal"*) atau penugasan implisit tidak tertangkap.
4. **Bahasa & Provenance Sebagian:** Korpus berbahasa Inggris (performa Bahasa Indonesia belum dievaluasi), dan tautan mirror HF spesifik untuk `meeting_notes_synthetic` belum terverifikasi secara publik.

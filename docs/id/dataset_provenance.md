# Dataset Card & Provenance

## 1. Sumber Hulu & Status Verifikasi
1. **`meeting_notes_ami_{train,validation,test}.csv`**  
   * **Basis:** [AMI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/corpus/) (rapat ES2002a, ES2003a, ES2004a, dll.) dengan anotasi zona kalimat (`action_item`, `decision`, `discussion`).  
   * **Catatan Transparansi:** Sumber hulu Hugging Face terverifikasi: [Jvachier/meeting-notes-extractive-v1](https://huggingface.co/datasets/Jvachier/meeting-notes-extractive-v1) (Lisensi: **CC-BY-4.0**).
2. **`meeting_notes_synthetic_{train,validation,test}.csv`**  
   * **Deskripsi:** Korpus sintetis catatan rapat terstruktur (`action_item`, `decision`, `discussion`, `context`, `closing`, serta *deadline spans*).  
   * **Catatan Transparansi:** Sumber hulu Hugging Face terverifikasi: [Jvachier/meeting-notes-extractive-v1](https://huggingface.co/datasets/Jvachier/meeting-notes-extractive-v1) (subset sintetis, Lisensi: **CC-BY-4.0**).
3. **`dialogsum_{train,validation,test}.csv`** — [knkarthick/dialogsum](https://huggingface.co/datasets/knkarthick/dialogsum)  
   * Diaudit pada `reports/auxiliary_sources_audit.json`, tidak dipakai pada split training utama.
4. **`meetingbank_{train,validation,test}.csv`** — [huuuyeah/meetingbank](https://huggingface.co/datasets/huuuyeah/meetingbank)  
   * Diaudit pada `reports/auxiliary_sources_audit.json`, tidak dipakai pada split training utama.

## 2. Lokasi Penyimpanan & Cara Memperoleh Kembali
* **Kaggle Input Path:** `/kaggle/input/datasets/wafabila/day-69-dataset/day69_meetingaction_extractor`
* **Kebijakan Git:** Folder `datasets/` tidak disimpan di GitHub sesuai *Fixed Standard*.
* **Pemulihan Data:** Gunakan bundel Kaggle di atas (atau sumber hulu AMI/DialogSum/MeetingBank) jika ingin melatih ulang notebook.

## 3. Audit Kebersihan & Zero-Leakage
* **Raw vs Clean Unique:** `32.495` kalimat mentah -> `14.904` duplikat dihapus -> **`17.591` kalimat unik** (`train=8.342`, `val=4.389`, `test=4.860`).
* **Rapat Unik (`note_id`):** `train=471`, `val=190`, `test=190` (**851 rapat**).
* **Verifikasi Disjoint:** `cross_split_meeting_overlap = 0` dan `cross_split_md5_overlap = 0` (`verified_disjoint: true`).


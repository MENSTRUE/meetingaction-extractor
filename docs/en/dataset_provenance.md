# Dataset Card & Provenance

## 1. Upstream Sources & Verification Status
1. **`meeting_notes_ami_{train,validation,test}.csv`**  
   * **Base:** [AMI Meeting Corpus](https://groups.inf.ed.ac.uk/ami/corpus/) (ES2002a, ES2003a, ES2004a, etc.) annotated by sentence zone (`action_item`, `decision`, `discussion`).  
   * **Transparency Note:** Verified upstream Hugging Face source: [Jvachier/meeting-notes-extractive-v1](https://huggingface.co/datasets/Jvachier/meeting-notes-extractive-v1) (License: **CC-BY-4.0**).
2. **`meeting_notes_synthetic_{train,validation,test}.csv`**  
   * **Description:** Structured synthetic meeting-notes corpus (`action_item`, `decision`, `discussion`, `context`, `closing`, plus deadline spans).  
   * **Transparency Note:** Verified upstream Hugging Face source: [Jvachier/meeting-notes-extractive-v1](https://huggingface.co/datasets/Jvachier/meeting-notes-extractive-v1) (synthetic subset, License: **CC-BY-4.0**).
3. **`dialogsum_{train,validation,test}.csv`** — [knkarthick/dialogsum](https://huggingface.co/datasets/knkarthick/dialogsum)  
   * Audited in `reports/auxiliary_sources_audit.json`; excluded from primary training split.
4. **`meetingbank_{train,validation,test}.csv`** — [huuuyeah/meetingbank](https://huggingface.co/datasets/huuuyeah/meetingbank)  
   * Audited in `reports/auxiliary_sources_audit.json`; excluded from primary training split.

## 2. Storage & Re-Acquisition
* **Kaggle Input Path:** `/kaggle/input/datasets/wafabila/day-69-dataset/day69_meetingaction_extractor`
* **Git Policy:** Raw datasets are excluded from Git (`datasets/` is not created).
* **Re-Acquisition:** Use the Kaggle input bundle above (or upstream AMI/DialogSum/MeetingBank sources) to re-run training.

## 3. Cleanliness & Zero-Leakage Audit
* **Raw vs Clean Unique:** `32,495` raw rows -> `14,904` duplicates removed -> **`17,591` unique sentences** (`train=8,342`, `val=4,389`, `test=4,860`).
* **Unique Meetings (`note_id`):** `train=471`, `val=190`, `test=190` (**851 meetings**).
* **Disjoint Proof:** `cross_split_meeting_overlap = 0` and `cross_split_md5_overlap = 0` (`verified_disjoint: true`).


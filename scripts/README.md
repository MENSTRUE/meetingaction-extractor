# Scripts — CLI Utilities

## `scripts/extract_meeting.py`
Utilitas baris perintah untuk mengekstrak *Action Items*, *Decisions*, *Owner*, dan *Deadline* dari teks transkrip atau file `.txt` secara langsung menggunakan `models/meeting_action_extractor.onnx` tanpa server FastAPI.

### Penggunaan (PowerShell)
```powershell
# Input teks langsung
.\backend\.venv\Scripts\python.exe scripts\extract_meeting.py "Bob: I will finish the migration by Friday."

# Input file .txt dengan output JSON mentah
.\backend\.venv\Scripts\python.exe scripts\extract_meeting.py transcript.txt --json
```

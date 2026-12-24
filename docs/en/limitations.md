# Limitations & Scientific Claim Boundaries

1. **Low `decision` Class Performance (`F1 0.2042`):** `decision` represents only `5.2%` of training sentences and often requires preceding dialogue turns to distinguish from general discussion (`other`).
2. **Single-Sentence Isolation:** The classifier evaluates each utterance independently without turn-level context windows.
3. **Regex-Based Owner & Deadline Spans:** Non-standard date phrasings or implicit assignments can be missed.
4. **Language & Partial Provenance:** Trained on English transcripts (Indonesian performance not yet evaluated); the exact public HF mirror for `meeting_notes_synthetic` remains unverified.

# Methodology & Pipeline

## 1. Label Mapping & Cleaning
* 3 target classes: `0: other`, `1: decision`, `2: action_item`.
* Drops lines `< 6` chars and normalizes whitespace (`clean_sentence`). Caps `other` deterministically while keeping 100% of `action_item` and `decision` rows.

## 2. Feature Extraction (Zero-Leakage)
* `TfidfVectorizer(max_features=25000, ngram_range=(1, 2), sublinear_tf=True, min_df=2)` -> actual vocab `9,630`, fit **strictly on `train`**.
* `TruncatedSVD(n_components=192, random_state=42)` fit **strictly on `train` TF-IDF**.

## 3. Champion Architecture (`MeetingMLP`) & ONNX Export
* `Linear(192->256) -> BatchNorm1d -> SiLU -> Dropout(0.30) -> Linear(256->128) -> BatchNorm1d -> SiLU -> Dropout(0.20) -> Linear(128->3)`.
* Trained 18 epochs with `AdamW(lr=1.5e-3, weight_decay=1e-4)` and inverse-frequency class-weighted `CrossEntropyLoss`.
* Exported to `models/meeting_action_extractor.onnx` (`ir_version=10`, `opset=17`, `dynamo=False`) and verified on `onnxruntime` CPU.

## 4. Rule-Based Span Extractor (`backend/app/inference/extractor.py`)
* **Speaker Parser:** Splits `Speaker: utterance` lines.
* **Owner Extractor (`action_item` only):** Detects `@mentions`, `<Name> will/to/should` patterns, or falls back to `speaker` on first-person commitments (*I will*, *I'll*, *let me*).
* **Deadline Extractor (`action_item` & `decision`):** Temporal regex (*by Friday*, *by end of day*, *next week*, *before tomorrow*, *today*, *EOD/EOW*).

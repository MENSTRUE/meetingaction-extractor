# Model Card — MeetingAction Extractor (`svd_mlp_pytorch` ONNX)

* **Model Artifact:** `models/meeting_action_extractor.onnx` (exported from PyTorch `MeetingMLP`).
* **Featurizer:** `models/text_featurizer.joblib` (`TF-IDF 9,630 -> SVD 192`, `scikit-learn==1.6.1`).
* **Task:** 3-class meeting sentence zone classification (`other`, `decision`, `action_item`).
* **I/O Contract:** `float32` tensor `svd_features` `[batch, 192]` -> `logits` `[batch, 3]`.
* **Held-Out Test (`n=4,860`):** Macro-F1 `0.6283` (95% CI `0.6140–0.6428`), Balanced Acc `0.6268`; Per-class F1: `other=0.8479`, `action_item=0.8327`, `decision=0.2042`.
* **ONNX CPU Parity:** IR=10, Opset=17, `max_abs_diff=2.38e-7`, median `0.0203 ms`.
* **Intended Use:** Local meeting minutes assistant to highlight action items and decisions.
* **Restrictions:** Always require human review before issuing official minutes or contractual commitments, especially given low `decision` F1.

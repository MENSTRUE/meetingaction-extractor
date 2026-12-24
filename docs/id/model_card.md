# Model Card — MeetingAction Extractor (`svd_mlp_pytorch` ONNX)

* **Artefak Model:** `models/meeting_action_extractor.onnx` (dari `MeetingMLP` PyTorch).
* **Featurizer Pendukung:** `models/text_featurizer.joblib` (`TF-IDF 9.630 -> SVD 192`, `scikit-learn==1.6.1`).
* **Tugas:** Klasifikasi zona kalimat rapat 3-kelas (`other`, `decision`, `action_item`).
* **Input/Output:** Tensor `float32` `svd_features` `[batch, 192]` -> `logits` `[batch, 3]`.
* **Performa Held-Out Test (`n=4.860`):** Macro-F1 `0.6283` (95% CI `0.6140–0.6428`), Balanced Acc `0.6268`; Per-kelas F1: `other=0.8479`, `action_item=0.8327`, `decision=0.2042`.
* **Paritas ONNX CPU:** IR=10, Opset=17, `max_abs_diff=2.38e-7`, median `0.0203 ms`.
* **Intended Use:** Asisten penyaringan notulen rapat lokal untuk menandai *action items* & *decisions*.
* **Restrictions:** Jangan mengandalkan sistem tanpa peninjauan manusia untuk keputusan bisnis/kontrak resmi, terutama mengingat rendahnya F1 kelas `decision`.

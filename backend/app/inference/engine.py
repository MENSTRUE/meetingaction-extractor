import json
import time
from pathlib import Path
from typing import Any, Dict, List

import joblib
import numpy as np
import onnxruntime as ort

from app.inference.extractor import extract_deadline, extract_owner, parse_transcript


class MeetingActionEngine:
    def __init__(self, models_dir: Path) -> None:
        self.models_dir = models_dir
        self.onnx_path = models_dir / "meeting_action_extractor.onnx"
        self.featurizer_path = models_dir / "text_featurizer.joblib"
        self.metadata_path = models_dir / "model_metadata.json"

        self.session: ort.InferenceSession | None = None
        self.tfidf = None
        self.svd = None
        self.classes: List[str] = ["other", "decision", "action_item"]
        self.input_name: str = "svd_features"
        self.champion_model: str = "svd_mlp_pytorch"
        self.metadata: Dict[str, Any] = {}
        self.loaded: bool = False

    def load(self) -> None:
        if not self.onnx_path.exists():
            raise FileNotFoundError(f"ONNX model not found at {self.onnx_path}")
        if not self.featurizer_path.exists():
            raise FileNotFoundError(f"Featurizer not found at {self.featurizer_path}")

        bundle = joblib.load(self.featurizer_path)
        self.tfidf = bundle["tfidf"]
        self.svd = bundle["svd"]
        self.classes = list(bundle.get("classes", ["other", "decision", "action_item"]))

        if self.metadata_path.exists():
            self.metadata = json.loads(self.metadata_path.read_text(encoding="utf-8"))
            self.champion_model = self.metadata.get("champion_model", self.champion_model)

        self.session = ort.InferenceSession(
            str(self.onnx_path),
            providers=["CPUExecutionProvider"],
        )
        self.input_name = self.session.get_inputs()[0].name
        self.loaded = True

    def _predict_probs(self, texts: List[str]) -> np.ndarray:
        assert self.session is not None and self.tfidf is not None and self.svd is not None
        x_tf = self.tfidf.transform(texts)
        if self.input_name == "svd_features":
            x_in = self.svd.transform(x_tf).astype(np.float32)
        else:
            x_in = x_tf.toarray().astype(np.float32)

        outs = self.session.run(None, {self.input_name: x_in})
        if len(outs) >= 2:
            probs = np.asarray(outs[1], dtype=np.float32)
        else:
            logits = np.asarray(outs[0], dtype=np.float32)
            shifted = logits - logits.max(axis=1, keepdims=True)
            exp = np.exp(shifted)
            probs = exp / exp.sum(axis=1, keepdims=True)
        return probs

    def extract(self, transcript: str) -> Dict[str, Any]:
        if not self.loaded:
            raise RuntimeError("MeetingActionEngine is not loaded.")

        t0 = time.perf_counter()
        parsed = parse_transcript(transcript)
        if not parsed:
            return {
                "total_lines": 0,
                "action_items_count": 0,
                "decisions_count": 0,
                "other_count": 0,
                "items": [],
                "latency_ms": 0.0,
                "model_name": self.champion_model,
            }

        texts = [row[2] for row in parsed]
        probs = self._predict_probs(texts)
        latency_ms = (time.perf_counter() - t0) * 1000.0

        items: List[Dict[str, Any]] = []
        counts = {"action_item": 0, "decision": 0, "other": 0}

        for i, (line_no, speaker, text) in enumerate(parsed):
            p = probs[i]
            pred_idx = int(np.argmax(p))
            zone = self.classes[pred_idx]
            counts[zone] = counts.get(zone, 0) + 1
            prob_map = {cls: round(float(p[j]), 4) for j, cls in enumerate(self.classes)}

            items.append({
                "line_number": line_no,
                "speaker": speaker,
                "text": text,
                "zone": zone,
                "confidence": round(float(p[pred_idx]), 4),
                "probabilities": prob_map,
                "owner": extract_owner(speaker, text, zone),
                "deadline": extract_deadline(text) if zone in ("action_item", "decision") else None,
            })

        return {
            "total_lines": len(items),
            "action_items_count": counts["action_item"],
            "decisions_count": counts["decision"],
            "other_count": counts["other"],
            "items": items,
            "latency_ms": round(latency_ms, 2),
            "model_name": self.champion_model,
        }

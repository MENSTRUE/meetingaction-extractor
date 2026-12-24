import json
from pathlib import Path
from typing import Any, Dict

from app.inference.engine import MeetingActionEngine


class MeetingService:
    def __init__(self, engine: MeetingActionEngine, reports_dir: Path) -> None:
        self.engine = engine
        self.reports_dir = reports_dir

    def extract(self, transcript: str) -> Dict[str, Any]:
        return self.engine.extract(transcript)

    def get_reports_summary(self) -> Dict[str, Any]:
        summary: Dict[str, Any] = {"model_metadata": self.engine.metadata}
        for key, fname in [
            ("test_metrics", "test_metrics.json"),
            ("validation_selection", "validation_selection.json"),
            ("onnx_validation", "onnx_validation.json"),
            ("dataset_audit", "dataset_audit.json"),
            ("leakage_audit", "leakage_audit.json"),
        ]:
            fp = self.reports_dir / fname
            if fp.exists():
                summary[key] = json.loads(fp.read_text(encoding="utf-8"))
        return summary

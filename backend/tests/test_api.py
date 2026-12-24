from fastapi.testclient import TestClient
from app.main import app


def test_health_endpoint():
    with TestClient(app) as client:
        res = client.get("/health")
        assert res.status_code == 200
        data = res.json()
        assert data["status"] == "ok"
        assert data["model_loaded"] is True
        assert data["onnx_file"] == "meeting_action_extractor.onnx"
        assert data["classes"] == ["other", "decision", "action_item"]


def test_metrics_endpoint():
    with TestClient(app) as client:
        res = client.get("/api/v1/metrics")
        assert res.status_code == 200
        data = res.json()
        assert "test_metrics" in data
        assert "leakage_audit" in data


def test_extract_transcript():
    sample = (
        "Alice: Good morning everyone, thanks for joining the sprint sync.\n"
        "Bob: I will update the ONNX deployment pipeline by Friday.\n"
        "Carol: We agreed to freeze the schema for v1 release next week.\n"
        "Alice: David will prepare the QA test report before tomorrow."
    )
    with TestClient(app) as client:
        res = client.post("/api/v1/extract", json={"transcript": sample})
        assert res.status_code == 200
        data = res.json()
        assert data["total_lines"] == 4
        assert len(data["items"]) == 4
        assert data["latency_ms"] >= 0.0


def test_extract_empty_rejected():
    with TestClient(app) as client:
        res = client.post("/api/v1/extract", json={"transcript": "   "})
        assert res.status_code == 422

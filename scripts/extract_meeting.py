#!/usr/bin/env python3
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "backend"))

from app.inference.engine import MeetingActionEngine  # noqa: E402


def main() -> int:
    parser = argparse.ArgumentParser(description="Extract Action Items & Decisions from meeting transcript (ONNX CPU).")
    parser.add_argument("input", help="Transcript text or path to .txt file")
    parser.add_argument("--json", action="store_true", help="Output raw JSON")
    args = parser.parse_args()

    text = Path(args.input).read_text(encoding="utf-8") if Path(args.input).exists() else args.input
    engine = MeetingActionEngine(ROOT / "models")
    engine.load()
    res = engine.extract(text)

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(
            f"Lines: {res['total_lines']} | Action Items: {res['action_items_count']} | "
            f"Decisions: {res['decisions_count']} | Latency: {res['latency_ms']} ms"
        )
        for item in res["items"]:
            if item["zone"] == "other":
                continue
            meta = []
            if item["owner"]:
                meta.append(f"Owner: {item['owner']}")
            if item["deadline"]:
                meta.append(f"Deadline: {item['deadline']}")
            suffix = f" ({', '.join(meta)})" if meta else ""
            print(f"- [{item['zone'].upper()}] {item['text']}{suffix}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

import re
from typing import List, Optional, Tuple

SPEAKER_LINE_RE = re.compile(r"^([A-Za-z][A-Za-z0-9_.\- ]{1,30}):\s+(.+)$")

DEADLINE_RE = re.compile(
    r"\b(by\s+(?:end\s+of\s+(?:day|week|month)|eod|eow|monday|tuesday|wednesday|thursday|friday|"
    r"tomorrow|next\s+\w+|the\s+\w+\s+\w+|\d{1,2}[/-]\d{1,2})|"
    r"next\s+(?:monday|tuesday|wednesday|thursday|friday|week|sprint|release)|"
    r"tomorrow|today|before\s+\w+|eod|eow)\b",
    re.IGNORECASE,
)

OWNER_MENTION_RE = re.compile(
    r"(?:@([A-Za-z][A-Za-z0-9_\-]+)|\b([A-Z][a-z]{2,15})\s+(?:will|to|should|needs\s+to|can\s+you)\b)"
)

NON_OWNER_WORDS = {
    "we", "they", "team", "everyone", "please", "let", "this", "that", "it", "the", "our", "all",
}


def clean_sentence(s: str) -> str:
    return re.sub(r"\s+", " ", str(s)).strip()


def parse_transcript(transcript: str) -> List[Tuple[int, Optional[str], str]]:
    """Split transcript into (line_number, speaker, clean_text) tuples."""
    rows: List[Tuple[int, Optional[str], str]] = []
    idx = 0
    for raw_line in transcript.replace("\r\n", "\n").split("\n"):
        line = raw_line.strip()
        if len(line) < 6:
            continue
        speaker: Optional[str] = None
        text = line
        m = SPEAKER_LINE_RE.match(line)
        if m:
            speaker = m.group(1).strip()
            text = m.group(2).strip()
        text = clean_sentence(text)
        if len(text) >= 6:
            idx += 1
            rows.append((idx, speaker, text))
    return rows


def extract_deadline(text: str) -> Optional[str]:
    m = DEADLINE_RE.search(text)
    return m.group(0).strip() if m else None


def extract_owner(speaker: Optional[str], text: str, zone: str) -> Optional[str]:
    if zone != "action_item":
        return None
    m = OWNER_MENTION_RE.search(text)
    if m:
        candidate = (m.group(1) or m.group(2) or "").strip()
        if candidate and candidate.lower() not in NON_OWNER_WORDS:
            return candidate
    if re.search(r"\b(i'll|i will|i can|i'm going to|let me)\b", text, re.IGNORECASE) and speaker:
        return speaker
    return speaker

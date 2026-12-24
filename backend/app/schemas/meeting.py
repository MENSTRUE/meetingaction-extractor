from typing import Dict, List, Literal, Optional
from pydantic import BaseModel, Field


class ExtractRequest(BaseModel):
    transcript: str = Field(..., min_length=6, max_length=50000, description="Raw meeting transcript text")


class ExtractedItem(BaseModel):
    line_number: int
    speaker: Optional[str] = None
    text: str
    zone: Literal["other", "decision", "action_item"]
    confidence: float
    probabilities: Dict[str, float]
    owner: Optional[str] = None
    deadline: Optional[str] = None


class ExtractResponse(BaseModel):
    total_lines: int
    action_items_count: int
    decisions_count: int
    other_count: int
    items: List[ExtractedItem]
    latency_ms: float
    model_name: str


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    champion_model: str
    onnx_file: str
    input_name: str
    classes: List[str]

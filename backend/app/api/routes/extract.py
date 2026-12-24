from fastapi import APIRouter, HTTPException, Request
from app.schemas.meeting import ExtractRequest, ExtractResponse

router = APIRouter(prefix="/api/v1", tags=["Meeting Extraction"])


@router.post("/extract", response_model=ExtractResponse)
def extract_meeting_actions(payload: ExtractRequest, request: Request) -> ExtractResponse:
    if not payload.transcript.strip():
        raise HTTPException(status_code=422, detail="Transcript cannot be empty.")
    res = request.app.state.service.extract(payload.transcript)
    if res["total_lines"] == 0:
        raise HTTPException(status_code=422, detail="Provide at least one sentence (>= 6 characters).")
    return ExtractResponse(**res)

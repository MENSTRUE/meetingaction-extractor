from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.extract import router as extract_router
from app.api.routes.health import router as health_router
from app.core.config import settings
from app.inference.engine import MeetingActionEngine
from app.services.meeting_service import MeetingService


@asynccontextmanager
async def lifespan(app: FastAPI):
    engine = MeetingActionEngine(settings.resolved_models_dir)
    engine.load()
    app.state.engine = engine
    app.state.service = MeetingService(engine, settings.resolved_reports_dir)
    yield


app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="Meeting Transcript Action Items & Decisions Extractor API (Day 69/100)",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(extract_router)

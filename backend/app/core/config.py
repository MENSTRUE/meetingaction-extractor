from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "MeetingAction Extractor Studio API"
    app_env: str = "development"
    host: str = "0.0.0.0"
    port: int = 8000
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    models_dir: str = "../models"
    reports_dir: str = "../reports"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def resolved_models_dir(self) -> Path:
        p = Path(self.models_dir)
        if p.is_absolute():
            return p
        return (Path(__file__).resolve().parents[2] / p).resolve()

    @property
    def resolved_reports_dir(self) -> Path:
        p = Path(self.reports_dir)
        if p.is_absolute():
            return p
        return (Path(__file__).resolve().parents[2] / p).resolve()


settings = Settings()

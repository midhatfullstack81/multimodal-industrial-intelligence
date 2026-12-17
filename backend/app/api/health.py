from fastapi import APIRouter
from pydantic import BaseModel

from app import __version__
from app.core.config import get_settings
from app.database.session import check_database

router = APIRouter(tags=["health"])


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    environment: str
    database: str


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    settings = get_settings()
    database = check_database()
    return HealthResponse(
        status="ok" if database in {"up", "not_configured"} else "degraded",
        service="multimodal-industrial-intelligence-api",
        version=__version__,
        environment=settings.app_env,
        database=database,
    )

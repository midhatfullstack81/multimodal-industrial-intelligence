import logging

from app.core.config import get_settings
from app.core.logging import setup_logging
from app.database.base import Base
from app.database.session import get_engine
import app.models  # noqa: F401  (registers the models on Base.metadata)

logger = logging.getLogger(__name__)


def init_db() -> None:
    Base.metadata.create_all(get_engine())


if __name__ == "__main__":
    setup_logging(get_settings().log_level)
    init_db()
    logger.info("Database tables created (if they did not already exist)")

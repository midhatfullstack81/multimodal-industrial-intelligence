from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings, loaded from environment variables or a .env file."""

    model_config = SettingsConfigDict(env_file=("../.env", ".env"), extra="ignore")

    app_env: str = "development"
    log_level: str = "INFO"
    frontend_origin: str = "http://localhost:3000"
    database_url: str | None = None


@lru_cache
def get_settings() -> Settings:
    return Settings()

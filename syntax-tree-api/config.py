from pydantic_settings import BaseSettings, SettingsConfigDict
from functools import lru_cache

class Settings(BaseSettings):
    allowed_cors_origins: list[str] = []

    model_config = SettingsConfigDict(env_file='.env')

@lru_cache
def get_settings(env_file: str = ".env") -> Settings:
    return Settings(_env_file=env_file)

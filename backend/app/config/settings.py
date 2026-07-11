from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME = "Buildable Land Analysis API"

    DEFAULT_WETLAND_BUFFER = 50

    DEFAULT_TRANSMISSION_BUFFER = 100

    DEFAULT_BUILDING_BUFFER = 20

    DEFAULT_FLOOD_BUFFER = 0


settings = Settings()
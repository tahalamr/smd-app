"""Settings read from environment variables, with defaults for local development."""

import os

DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///ledger.db")
CORS_ORIGINS = os.environ.get(
    "CORS_ORIGINS", "http://127.0.0.1:5500,http://localhost:5500"
).split(",")

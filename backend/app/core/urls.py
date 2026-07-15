from __future__ import annotations

from backend.app.core.config import get_settings


def _public_base_path() -> str:
    base_path = get_settings().public_base_path.strip()
    return f"/{base_path.strip('/')}" if base_path.strip("/") else ""


def public_api_path(path: str) -> str:
    return f"{_public_base_path()}/api/{path.lstrip('/')}"


def strip_public_api_path(path: str) -> str:
    for prefix in (public_api_path(""), "/api/"):
        if path.startswith(prefix):
            return path[len(prefix):]
    return path

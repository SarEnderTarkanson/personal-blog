import ssl
from collections.abc import AsyncGenerator
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase

from app.core.config import get_settings

settings = get_settings()


def _asyncpg_connect_args(database_url: str) -> tuple[str, dict]:
    # Providers (Neon included) hand out bare `postgresql://` connection
    # strings, which makes SQLAlchemy default to the psycopg2 (sync) driver —
    # not installed here, since this app is async end to end. Normalize to
    # the asyncpg driver rather than relying on every env var edit to
    # remember the `+asyncpg` suffix.
    if database_url.startswith("postgresql://"):
        database_url = "postgresql+asyncpg://" + database_url[len("postgresql://") :]
    if not database_url.startswith("postgresql+asyncpg://"):
        return database_url, {}
    # asyncpg's connect() takes an ssl.SSLContext via connect_args, not a
    # `sslmode` query param (that's a libpq/psycopg2 convention it doesn't
    # recognize) — strip it if present and set SSL explicitly, since managed
    # Postgres providers like Neon require it.
    parts = urlsplit(database_url)
    query = dict(parse_qsl(parts.query))
    query.pop("sslmode", None)
    cleaned_url = urlunsplit(parts._replace(query=urlencode(query)))
    return cleaned_url, {"ssl": ssl.create_default_context()}


def build_engine(database_url: str, **engine_kwargs):
    """Shared by the app and by alembic/env.py, so both build connections
    the same way instead of alembic maintaining a second, driftable copy of
    this logic."""
    cleaned_url, connect_args = _asyncpg_connect_args(database_url)
    return create_async_engine(cleaned_url, echo=False, connect_args=connect_args, **engine_kwargs)


engine = build_engine(settings.database_url)
async_session_factory = async_sessionmaker(engine, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


async def get_db() -> AsyncGenerator[AsyncSession]:
    async with async_session_factory() as session:
        yield session

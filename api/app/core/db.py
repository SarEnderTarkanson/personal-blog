import ssl
from collections.abc import AsyncGenerator
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase

from app.core.config import get_settings

settings = get_settings()


def _asyncpg_connect_args(database_url: str) -> tuple[str, dict]:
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


def _build_engine(database_url: str):
    cleaned_url, connect_args = _asyncpg_connect_args(database_url)
    return create_async_engine(cleaned_url, echo=False, connect_args=connect_args)


engine = _build_engine(settings.database_url)
async_session_factory = async_sessionmaker(engine, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


async def get_db() -> AsyncGenerator[AsyncSession]:
    async with async_session_factory() as session:
        yield session

import ssl

from app.core.db import _asyncpg_connect_args, build_engine


def test_asyncpg_url_strips_sslmode_query_param():
    url, _ = _asyncpg_connect_args("postgresql+asyncpg://user:pw@host.neon.tech/db?sslmode=require")
    assert "sslmode" not in url


def test_asyncpg_url_gets_an_ssl_context():
    _, connect_args = _asyncpg_connect_args(
        "postgresql+asyncpg://user:pw@host.neon.tech/db?sslmode=require"
    )
    assert isinstance(connect_args["ssl"], ssl.SSLContext)


def test_non_asyncpg_url_is_left_untouched():
    url, connect_args = _asyncpg_connect_args("sqlite+aiosqlite:///./dev.db")
    assert url == "sqlite+aiosqlite:///./dev.db"
    assert connect_args == {}


def test_bare_postgresql_url_is_normalized_to_asyncpg():
    url, connect_args = _asyncpg_connect_args(
        "postgresql://user:pw@host.neon.tech/db?sslmode=require"
    )
    assert url.startswith("postgresql+asyncpg://")
    assert "sslmode" not in url
    assert isinstance(connect_args["ssl"], ssl.SSLContext)


def test_build_engine_works_end_to_end_for_both_dialects():
    pg_engine = build_engine("postgresql+asyncpg://user:pw@host.neon.tech/db?sslmode=require")
    assert "sslmode" not in str(pg_engine.url)

    sqlite_engine = build_engine("sqlite+aiosqlite:///./dev.db")
    assert str(sqlite_engine.url) == "sqlite+aiosqlite:///./dev.db"


def test_build_engine_accepts_extra_engine_kwargs():
    from sqlalchemy import pool

    engine = build_engine("sqlite+aiosqlite:///./dev.db", poolclass=pool.NullPool)
    assert isinstance(engine.pool, pool.NullPool)

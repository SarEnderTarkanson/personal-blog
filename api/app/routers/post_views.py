from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.repositories.post_view_repository import PostViewRepository
from app.schemas.post_view import PostViewRead
from app.services.post_view_service import PostViewService

router = APIRouter(prefix="/api/v1/posts", tags=["post-views"])


def get_post_view_service(session: AsyncSession = Depends(get_db)) -> PostViewService:
    return PostViewService(PostViewRepository(session))


@router.get("/{slug}/views", response_model=PostViewRead)
async def get_post_views(
    slug: str, service: PostViewService = Depends(get_post_view_service)
) -> PostViewRead:
    return await service.get_views(slug)


@router.post("/{slug}/views", response_model=PostViewRead)
async def record_post_view(
    slug: str, service: PostViewService = Depends(get_post_view_service)
) -> PostViewRead:
    return await service.record_view(slug)

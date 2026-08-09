from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.post_view import PostView


class PostViewRepository:
    def __init__(self, session: AsyncSession):
        self._session = session

    async def get(self, slug: str) -> PostView | None:
        return await self._session.get(PostView, slug)

    async def increment(self, slug: str) -> PostView:
        post_view = await self._session.get(PostView, slug)
        if post_view is None:
            post_view = PostView(slug=slug, count=1)
            self._session.add(post_view)
        else:
            post_view.count += 1
        await self._session.commit()
        await self._session.refresh(post_view)
        return post_view

    async def list_all(self) -> list[PostView]:
        result = await self._session.execute(select(PostView))
        return list(result.scalars().all())

from app.repositories.post_view_repository import PostViewRepository
from app.schemas.post_view import PostViewRead


class PostViewService:
    def __init__(self, repository: PostViewRepository):
        self._repository = repository

    async def get_views(self, slug: str) -> PostViewRead:
        post_view = await self._repository.get(slug)
        count = post_view.count if post_view else 0
        return PostViewRead(slug=slug, count=count)

    async def record_view(self, slug: str) -> PostViewRead:
        post_view = await self._repository.increment(slug)
        return PostViewRead.model_validate(post_view)

from httpx import AsyncClient


async def test_views_start_at_zero(client: AsyncClient) -> None:
    response = await client.get("/api/v1/posts/hello-world/views")
    assert response.status_code == 200
    assert response.json() == {"slug": "hello-world", "count": 0}


async def test_recording_a_view_increments_the_count(client: AsyncClient) -> None:
    first = await client.post("/api/v1/posts/hello-world/views")
    second = await client.post("/api/v1/posts/hello-world/views")

    assert first.json()["count"] == 1
    assert second.json()["count"] == 2

    read = await client.get("/api/v1/posts/hello-world/views")
    assert read.json()["count"] == 2


async def test_view_counts_are_isolated_per_slug(client: AsyncClient) -> None:
    await client.post("/api/v1/posts/post-a/views")

    unrelated = await client.get("/api/v1/posts/post-b/views")
    assert unrelated.json()["count"] == 0

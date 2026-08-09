from pydantic import BaseModel


class PostViewRead(BaseModel):
    slug: str
    count: int

    model_config = {"from_attributes": True}

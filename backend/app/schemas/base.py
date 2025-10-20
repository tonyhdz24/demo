from pydantic import BaseModel
from datetime import datetime
import uuid


# Common base schema that others can inherit
class ORMBase(BaseModel):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        orm_mode = True

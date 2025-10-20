from pydantic import BaseModel
from datetime import datetime
from typing import Optional
import uuid


# Common base schema that others can inherit
class ORMBase(BaseModel):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        orm_mode = True

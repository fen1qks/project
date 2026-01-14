import datetime
from pydantic import BaseModel, Field

class UserRegisterSchema(BaseModel):
    username: str
    password: str

class NoteAddSchema(BaseModel):
    title: str
    description: str
    date: datetime.date = Field(default_factory=datetime.date.today)

class NoteUpdateSchema(BaseModel):
    title: str | None = None
    description: str | None = None
    is_done: bool | None = None
    date: datetime.date | None = None

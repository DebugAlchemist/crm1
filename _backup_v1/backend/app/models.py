from pydantic import BaseModel
from typing import Optional

class Contact(BaseModel):
    id: Optional[int] = None
    name: str
    email: str
    phone: str

class Deal(BaseModel):
    id: Optional[int] = None
    title: str
    value: float
    stage: str

class Task(BaseModel):
    id: Optional[int] = None
    description: str
    due_date: str
    status: str

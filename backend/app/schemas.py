from pydantic import BaseModel


class SalesCreate(BaseModel):
    company: str
    revenue: int
    region: str


class SalesResponse(BaseModel):
    id: int
    company: str
    revenue: int
    region: str

    class Config:
        from_attributes = True
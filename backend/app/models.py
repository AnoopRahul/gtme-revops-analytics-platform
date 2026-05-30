from sqlalchemy import Column, Integer, String
from .database import Base


class SalesData(Base):
    __tablename__ = "sales_data"

    id = Column(Integer, primary_key=True, index=True)
    company = Column(String)
    revenue = Column(Integer)
    region = Column(String)
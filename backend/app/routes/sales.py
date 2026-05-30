from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import SalesData
from ..schemas import SalesCreate

router = APIRouter()


@router.get("/sales")
def get_sales(db: Session = Depends(get_db)):
    return db.query(SalesData).all()


@router.post("/sales")
def add_sales(data: SalesCreate, db: Session = Depends(get_db)):

    sale = SalesData(
        company=data.company,
        revenue=data.revenue,
        region=data.region
    )

    db.add(sale)
    db.commit()
    db.refresh(sale)

    return sale


@router.delete("/sales/{sale_id}")
def delete_sale(sale_id: int, db: Session = Depends(get_db)):

    sale = db.query(SalesData).filter(
        SalesData.id == sale_id
    ).first()

    if sale:
        db.delete(sale)
        db.commit()

    return {"message": "Deleted"}
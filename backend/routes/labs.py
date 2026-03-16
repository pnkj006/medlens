"""
Labs Routes
"""
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database.connection import get_db
from database.models import Lab, LabBooking, BookingStatus
from utils.auth_utils import get_current_user
from services.payment_service import create_order

router = APIRouter()


@router.get("/")
def list_labs(db: Session = Depends(get_db)):
    import json
    labs = db.query(Lab).filter(Lab.is_active == 1).all()
    return [
        {
            "id": l.id, "name": l.name, "location": l.location,
            "tests": json.loads(l.available_tests or "[]"),
            "base_price": l.base_price, "rating": l.rating,
        }
        for l in labs
    ]


class BookLabRequest(BaseModel):
    lab_id:             int
    test_name:          str
    collection_date:    str
    collection_time:    str
    collection_address: str


@router.post("/book")
def book_lab(
    payload: BookLabRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    lab = db.query(Lab).filter(Lab.id == payload.lab_id).first()
    if not lab:
        raise HTTPException(404, "Lab not found")

    total = lab.base_price + 50  # Home collection fee
    order = create_order(
        amount_inr=total,
        notes={"reference_type": "lab_booking", "lab_id": lab.id},
    )

    booking = LabBooking(
        user_id=current_user.id,
        lab_id=lab.id,
        test_name=payload.test_name,
        collection_date=payload.collection_date,
        collection_time=payload.collection_time,
        collection_address=payload.collection_address,
        status=BookingStatus.pending,
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)

    return {
        "booking_id": booking.id,
        "payment_order": order,
        "lab": lab.name,
        "test": payload.test_name,
        "total": total,
    }

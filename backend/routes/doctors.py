"""
Doctors Routes
"""
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database.connection import get_db
from database.models import Doctor, Appointment, Payment, BookingStatus, PaymentStatus
from utils.auth_utils import get_current_user
from services.payment_service import create_order

router = APIRouter()


@router.get("/")
def list_doctors(
    specialization: str = None,
    location: str = None,
    db: Session = Depends(get_db),
):
    q = db.query(Doctor).filter(Doctor.is_active == 1)
    if specialization:
        q = q.filter(Doctor.specialization.ilike(f"%{specialization}%"))
    if location:
        q = q.filter(Doctor.location.ilike(f"%{location}%"))
    doctors = q.all()
    return [
        {
            "id": d.id, "name": d.name, "specialization": d.specialization,
            "hospital": d.hospital, "experience_years": d.experience_years,
            "location": d.location, "fee": d.consultation_fee,
            "rating": d.rating, "reviews": d.total_reviews,
        }
        for d in doctors
    ]


@router.get("/{doctor_id}")
def get_doctor(doctor_id: int, db: Session = Depends(get_db)):
    d = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not d:
        raise HTTPException(404, "Doctor not found")
    return {
        "id": d.id, "name": d.name, "specialization": d.specialization,
        "hospital": d.hospital, "experience_years": d.experience_years,
        "location": d.location, "fee": d.consultation_fee,
        "rating": d.rating, "reviews": d.total_reviews,
        "bio": d.bio, "available_slots": d.available_slots,
    }


class BookDoctorRequest(BaseModel):
    doctor_id:        int
    appointment_date: str
    appointment_time: str
    notes:            str = ""


@router.post("/book")
def book_appointment(
    payload: BookDoctorRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    doctor = db.query(Doctor).filter(Doctor.id == payload.doctor_id).first()
    if not doctor:
        raise HTTPException(404, "Doctor not found")

    # Create payment order
    order = create_order(
        amount_inr=doctor.consultation_fee,
        notes={"reference_type": "appointment", "doctor_id": doctor.id},
    )

    # Save appointment (pending payment)
    appt = Appointment(
        user_id=current_user.id,
        doctor_id=doctor.id,
        appointment_date=payload.appointment_date,
        appointment_time=payload.appointment_time,
        notes=payload.notes,
        status=BookingStatus.pending,
    )
    db.add(appt)
    db.commit()
    db.refresh(appt)

    return {
        "appointment_id": appt.id,
        "payment_order": order,
        "doctor": doctor.name,
        "fee": doctor.consultation_fee,
    }

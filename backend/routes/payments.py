"""Payments Routes"""
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database.connection import get_db
from database.models import Payment, Appointment, LabBooking, Order, PaymentStatus, BookingStatus
from utils.auth_utils import get_current_user
from services.payment_service import verify_payment_signature, create_order

router = APIRouter()


class CreatePaymentRequest(BaseModel):
    amount: float
    reference_type: str   # appointment | lab_booking | order
    reference_id: int


@router.post("/create")
def create_payment(
    payload: CreatePaymentRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    order = create_order(
        amount_inr=payload.amount,
        notes={
            "reference_type": payload.reference_type,
            "reference_id": payload.reference_id,
            "user_id": current_user.id,
        },
    )

    payment = Payment(
        user_id=current_user.id,
        amount=payload.amount,
        gateway="razorpay",
        gateway_order_id=order["order_id"],
        reference_type=payload.reference_type,
        reference_id=payload.reference_id,
        payment_status=PaymentStatus.pending,
    )
    db.add(payment)
    db.commit()
    db.refresh(payment)

    return {
        "payment_id": payment.id,
        "gateway_order_id": order["order_id"],
        "amount": payload.amount,
        "key_id": order["key_id"],
    }


class VerifyPaymentRequest(BaseModel):
    payment_id: int
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str


@router.post("/verify")
def verify_payment(
    payload: VerifyPaymentRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    payment = db.query(Payment).filter(
        Payment.id == payload.payment_id,
        Payment.user_id == current_user.id
    ).first()

    if not payment:
        raise HTTPException(404, "Payment not found")

    # Verify Razorpay signature
    is_valid = verify_payment_signature(
        payload.razorpay_order_id,
        payload.razorpay_payment_id,
        payload.razorpay_signature,
    )

    if not is_valid:
        payment.payment_status = PaymentStatus.failed
        db.commit()
        raise HTTPException(400, "Payment verification failed")

    # Mark payment as paid
    payment.payment_status = PaymentStatus.paid
    payment.gateway_payment_id = payload.razorpay_payment_id
    db.commit()

    # Update linked booking/order status
    if payment.reference_type == "appointment":
        appt = db.query(Appointment).filter(Appointment.id == payment.reference_id).first()
        if appt:
            appt.status = BookingStatus.confirmed
            appt.payment_id = payment.id
    elif payment.reference_type == "lab_booking":
        booking = db.query(LabBooking).filter(LabBooking.id == payment.reference_id).first()
        if booking:
            booking.status = BookingStatus.confirmed
            booking.payment_id = payment.id
    elif payment.reference_type == "order":
        order = db.query(Order).filter(Order.id == payment.reference_id).first()
        if order:
            order.status = "confirmed"
            order.payment_id = payment.id

    db.commit()

    return {"status": "success", "message": "Payment verified and booking confirmed"}


@router.get("/history")
def payment_history(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    payments = db.query(Payment).filter(
        Payment.user_id == current_user.id
    ).order_by(Payment.created_at.desc()).all()

    return [
        {
            "id": p.id, "amount": p.amount, "status": p.payment_status.value,
            "reference_type": p.reference_type, "reference_id": p.reference_id,
            "created_at": p.created_at.isoformat() if p.created_at else None,
        }
        for p in payments
    ]

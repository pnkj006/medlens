"""
Payment Service — Razorpay Integration
Handles order creation, payment verification, and refunds.
"""
import os
import hmac
import hashlib
import razorpay
from fastapi import HTTPException

RAZORPAY_KEY_ID     = os.getenv("RAZORPAY_KEY_ID", "rzp_test_xxx")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "secret_xxx")

client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))


def create_order(amount_inr: float, currency: str = "INR", notes: dict = None) -> dict:
    """
    Create a Razorpay order.
    amount_inr: amount in Indian Rupees (will be converted to paise).
    Returns: {order_id, amount, currency, key_id}
    """
    amount_paise = int(amount_inr * 100)

    order_data = {
        "amount": amount_paise,
        "currency": currency,
        "receipt": f"medlens_{notes.get('reference_type','payment')}_{notes.get('reference_id', 0)}",
        "notes": notes or {},
        "payment_capture": 1,   # Auto-capture
    }

    try:
        order = client.order.create(data=order_data)
        return {
            "order_id": order["id"],
            "amount": amount_inr,
            "currency": currency,
            "key_id": RAZORPAY_KEY_ID,
        }
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Payment gateway error: {str(e)}")


def verify_payment_signature(
    razorpay_order_id: str,
    razorpay_payment_id: str,
    razorpay_signature: str
) -> bool:
    """
    Verify Razorpay webhook signature using HMAC-SHA256.
    Returns True if signature is valid.
    """
    message = f"{razorpay_order_id}|{razorpay_payment_id}"
    generated_signature = hmac.new(
        RAZORPAY_KEY_SECRET.encode("utf-8"),
        message.encode("utf-8"),
        hashlib.sha256
    ).hexdigest()

    return hmac.compare_digest(generated_signature, razorpay_signature)


def fetch_payment_details(payment_id: str) -> dict:
    """Fetch full payment details from Razorpay."""
    try:
        return client.payment.fetch(payment_id)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Could not fetch payment: {str(e)}")


def initiate_refund(payment_id: str, amount_inr: float = None) -> dict:
    """
    Initiate a full or partial refund.
    If amount_inr is None, full refund is processed.
    """
    refund_data = {}
    if amount_inr:
        refund_data["amount"] = int(amount_inr * 100)

    try:
        return client.payment.refund(payment_id, refund_data)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Refund failed: {str(e)}")

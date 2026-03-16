"""
SQLAlchemy ORM Models for Medlens
"""
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database.connection import Base
import enum


class FoodPreference(str, enum.Enum):
    veg = "veg"
    nonveg = "nonveg"


class PaymentStatus(str, enum.Enum):
    pending = "pending"
    paid = "paid"
    failed = "failed"
    refunded = "refunded"


class BookingStatus(str, enum.Enum):
    pending = "pending"
    confirmed = "confirmed"
    completed = "completed"
    cancelled = "cancelled"


# ── Users ─────────────────────────────────────────────────────────────────────
class User(Base):
    __tablename__ = "users"

    id             = Column(Integer, primary_key=True, index=True)
    name           = Column(String(100), nullable=False)
    email          = Column(String(255), unique=True, index=True, nullable=False)
    password_hash  = Column(String(255), nullable=False)
    age            = Column(Integer)
    gender         = Column(String(20))
    height_cm      = Column(Float)
    weight_kg      = Column(Float)
    food_preference = Column(Enum(FoodPreference), default=FoodPreference.veg)
    created_at     = Column(DateTime(timezone=True), server_default=func.now())
    updated_at     = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    reports      = relationship("Report",      back_populates="user", cascade="all, delete")
    appointments = relationship("Appointment", back_populates="user")
    lab_bookings = relationship("LabBooking",  back_populates="user")
    orders       = relationship("Order",       back_populates="user")
    payments     = relationship("Payment",     back_populates="user")


# ── Reports ───────────────────────────────────────────────────────────────────
class Report(Base):
    __tablename__ = "reports"

    id             = Column(Integer, primary_key=True, index=True)
    user_id        = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    report_file    = Column(String(500))          # Cloud storage URL
    ocr_text       = Column(Text)                 # Extracted text
    report_summary = Column(Text)                 # AI summary
    abnormal_markers = Column(Text)               # JSON: list of abnormal markers
    risk_analysis  = Column(Text)                 # AI risk insights
    diet_plan      = Column(Text)                 # AI diet recommendations (JSON)
    weekly_meal_plan = Column(Text)               # JSON
    health_score   = Column(Integer)              # 0–100
    created_at     = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="reports")


# ── Doctors ───────────────────────────────────────────────────────────────────
class Doctor(Base):
    __tablename__ = "doctors"

    id             = Column(Integer, primary_key=True, index=True)
    name           = Column(String(100), nullable=False)
    specialization = Column(String(100))
    hospital       = Column(String(200))
    experience_years = Column(Integer)
    location       = Column(String(100))
    consultation_fee = Column(Float)
    rating         = Column(Float, default=0.0)
    total_reviews  = Column(Integer, default=0)
    bio            = Column(Text)
    profile_image  = Column(String(500))
    available_slots = Column(Text)               # JSON: schedule data
    is_active      = Column(Integer, default=1)

    appointments   = relationship("Appointment", back_populates="doctor")


# ── Labs ──────────────────────────────────────────────────────────────────────
class Lab(Base):
    __tablename__ = "labs"

    id             = Column(Integer, primary_key=True, index=True)
    name           = Column(String(200), nullable=False)
    location       = Column(String(200))
    available_tests = Column(Text)               # JSON: test list with prices
    base_price     = Column(Float)
    rating         = Column(Float, default=0.0)
    is_active      = Column(Integer, default=1)

    bookings       = relationship("LabBooking", back_populates="lab")


# ── Products ──────────────────────────────────────────────────────────────────
class Product(Base):
    __tablename__ = "products"

    id             = Column(Integer, primary_key=True, index=True)
    name           = Column(String(200), nullable=False)
    category       = Column(String(100))
    price          = Column(Float, nullable=False)
    description    = Column(Text)
    image_url      = Column(String(500))
    stock          = Column(Integer, default=0)
    rating         = Column(Float, default=0.0)
    total_reviews  = Column(Integer, default=0)
    is_active      = Column(Integer, default=1)


# ── Appointments ──────────────────────────────────────────────────────────────
class Appointment(Base):
    __tablename__ = "appointments"

    id             = Column(Integer, primary_key=True, index=True)
    user_id        = Column(Integer, ForeignKey("users.id"), nullable=False)
    doctor_id      = Column(Integer, ForeignKey("doctors.id"), nullable=False)
    appointment_date = Column(String(20))
    appointment_time = Column(String(20))
    payment_id     = Column(Integer, ForeignKey("payments.id"), nullable=True)
    status         = Column(Enum(BookingStatus), default=BookingStatus.pending)
    notes          = Column(Text)
    created_at     = Column(DateTime(timezone=True), server_default=func.now())

    user   = relationship("User",    back_populates="appointments")
    doctor = relationship("Doctor",  back_populates="appointments")


# ── Lab Bookings ──────────────────────────────────────────────────────────────
class LabBooking(Base):
    __tablename__ = "lab_bookings"

    id             = Column(Integer, primary_key=True, index=True)
    user_id        = Column(Integer, ForeignKey("users.id"), nullable=False)
    lab_id         = Column(Integer, ForeignKey("labs.id"), nullable=False)
    test_name      = Column(String(200))
    collection_date = Column(String(20))
    collection_time = Column(String(50))
    collection_address = Column(Text)
    payment_id     = Column(Integer, ForeignKey("payments.id"), nullable=True)
    status         = Column(Enum(BookingStatus), default=BookingStatus.pending)
    created_at     = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="lab_bookings")
    lab  = relationship("Lab",  back_populates="bookings")


# ── Orders ────────────────────────────────────────────────────────────────────
class Order(Base):
    __tablename__ = "orders"

    id             = Column(Integer, primary_key=True, index=True)
    user_id        = Column(Integer, ForeignKey("users.id"), nullable=False)
    items          = Column(Text)                # JSON: [{product_id, qty, price}]
    total_price    = Column(Float)
    payment_id     = Column(Integer, ForeignKey("payments.id"), nullable=True)
    status         = Column(String(50), default="pending")
    delivery_address = Column(Text)
    created_at     = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="orders")


# ── Payments ──────────────────────────────────────────────────────────────────
class Payment(Base):
    __tablename__ = "payments"

    id             = Column(Integer, primary_key=True, index=True)
    user_id        = Column(Integer, ForeignKey("users.id"), nullable=False)
    amount         = Column(Float, nullable=False)
    currency       = Column(String(10), default="INR")
    payment_method = Column(String(50))          # card, upi, netbanking
    gateway        = Column(String(50))          # razorpay / stripe
    gateway_order_id  = Column(String(200))      # Gateway-generated order ID
    gateway_payment_id = Column(String(200))     # Gateway-generated payment ID
    payment_status = Column(Enum(PaymentStatus), default=PaymentStatus.pending)
    reference_type = Column(String(50))          # appointment / lab_booking / order
    reference_id   = Column(Integer)
    created_at     = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="payments")

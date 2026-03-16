"""
Authentication Routes — Signup, Login
"""
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session

from database.connection import get_db
from database.models import User, FoodPreference
from utils.auth_utils import hash_password, verify_password, create_access_token

router = APIRouter()


class SignupRequest(BaseModel):
    name:            str
    email:           EmailStr
    password:        str
    age:             int
    gender:          str
    height_cm:       float
    weight_kg:       float
    food_preference: FoodPreference = FoodPreference.veg


class LoginRequest(BaseModel):
    email:    EmailStr
    password: str


class AuthResponse(BaseModel):
    access_token: str
    token_type:   str = "bearer"
    user: dict


@router.post("/signup", response_model=AuthResponse, status_code=201)
async def signup(payload: SignupRequest, db: Session = Depends(get_db)):
    # Check duplicate email
    if db.query(User).filter(User.email == payload.email).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    user = User(
        name            = payload.name,
        email           = payload.email,
        password_hash   = hash_password(payload.password),
        age             = payload.age,
        gender          = payload.gender,
        height_cm       = payload.height_cm,
        weight_kg       = payload.weight_kg,
        food_preference = payload.food_preference,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user.id, user.email)
    return {
        "access_token": token,
        "user": {
            "id": user.id, "name": user.name, "email": user.email,
            "age": user.age, "gender": user.gender,
        }
    }


@router.post("/login", response_model=AuthResponse)
async def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    token = create_access_token(user.id, user.email)
    return {
        "access_token": token,
        "user": {
            "id": user.id, "name": user.name, "email": user.email,
            "age": user.age, "gender": user.gender,
        }
    }

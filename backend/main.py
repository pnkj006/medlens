"""
Medlens Healthcare Platform - FastAPI Backend
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.connection import engine
from database import models
from routes import auth, reports, diet, doctors, labs, marketplace, payments

app = FastAPI(
    title="Medlens API",
    description="AI-powered healthcare platform backend",
    version="1.0.0"
)

# ── CORS ─────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://medlens.health"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Create tables on startup ─────────────────────────────────────────────────
models.Base.metadata.create_all(bind=engine)

# ── Register routes ──────────────────────────────────────────────────────────
app.include_router(auth.router,        prefix="/auth",        tags=["Authentication"])
app.include_router(reports.router,     prefix="/reports",     tags=["Reports"])
app.include_router(diet.router,        prefix="/diet",        tags=["Diet"])
app.include_router(doctors.router,     prefix="/doctors",     tags=["Doctors"])
app.include_router(labs.router,        prefix="/labs",        tags=["Labs"])
app.include_router(marketplace.router, prefix="/marketplace", tags=["Marketplace"])
app.include_router(payments.router,    prefix="/payments",    tags=["Payments"])

@app.get("/")
def root():
    return {"message": "Medlens API v1.0.0", "status": "healthy"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

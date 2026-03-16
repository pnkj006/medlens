"""
Reports Routes — Upload, OCR, AI Analysis
"""
import json
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session

from database.connection import get_db
from database.models import Report, User
from services.ocr_service import extract_text_from_report, clean_report_text, upload_report_to_storage
from services.ai_analysis import analyze_blood_report
from utils.auth_utils import get_current_user

router = APIRouter()

ALLOWED_TYPES = {"application/pdf", "image/jpeg", "image/png", "image/tiff"}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB


@router.post("/upload-and-analyze")
async def upload_and_analyze_report(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Upload blood report, run OCR, analyze with Gemini AI."""

    # Validate
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(400, "Unsupported file type. Upload PDF, JPG, or PNG.")

    file_bytes = await file.read()
    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(400, "File too large. Maximum 10 MB.")

    # 1. Upload to cloud storage
    file_url = upload_report_to_storage(file_bytes, file.filename, current_user.id)

    # 2. OCR extraction
    raw_text = extract_text_from_report(file_bytes, file.filename)
    clean_text = clean_report_text(raw_text)

    # 3. AI analysis with user profile
    user_profile = {
        "name": current_user.name,
        "age": current_user.age,
        "gender": current_user.gender,
        "height": current_user.height_cm,
        "weight": current_user.weight_kg,
        "food_preference": current_user.food_preference.value,
    }
    analysis = await analyze_blood_report(clean_text, user_profile)

    # 4. Save to database
    report = Report(
        user_id          = current_user.id,
        report_file      = file_url,
        ocr_text         = clean_text,
        report_summary   = analysis.get("summary"),
        abnormal_markers = json.dumps(analysis.get("abnormal_markers", [])),
        risk_analysis    = json.dumps(analysis.get("health_risks", [])),
        diet_plan        = json.dumps(analysis.get("diet_plan", {})),
        weekly_meal_plan = json.dumps(analysis.get("weekly_meal_plan", {})),
        health_score     = analysis.get("health_score", 70),
    )
    db.add(report)
    db.commit()
    db.refresh(report)

    return {
        "report_id": report.id,
        "health_score": report.health_score,
        "summary": report.report_summary,
        "risk_level": analysis.get("risk_level"),
        "abnormal_markers": analysis.get("abnormal_markers"),
        "health_risks": analysis.get("health_risks"),
        "lifestyle_recommendations": analysis.get("lifestyle_recommendations"),
        "diet_plan": analysis.get("diet_plan"),
        "weekly_meal_plan": analysis.get("weekly_meal_plan"),
    }


@router.get("/")
def get_user_reports(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get all reports for the current user."""
    reports = db.query(Report).filter(
        Report.user_id == current_user.id
    ).order_by(Report.created_at.desc()).all()

    return [
        {
            "id": r.id,
            "report_file": r.report_file,
            "health_score": r.health_score,
            "summary": r.report_summary,
            "created_at": r.created_at.isoformat() if r.created_at else None,
        }
        for r in reports
    ]


@router.get("/{report_id}")
def get_report_detail(
    report_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get full analysis for a specific report."""
    report = db.query(Report).filter(
        Report.id == report_id,
        Report.user_id == current_user.id
    ).first()

    if not report:
        raise HTTPException(404, "Report not found")

    return {
        "id": report.id,
        "report_file": report.report_file,
        "health_score": report.health_score,
        "summary": report.report_summary,
        "abnormal_markers": json.loads(report.abnormal_markers or "[]"),
        "health_risks": json.loads(report.risk_analysis or "[]"),
        "diet_plan": json.loads(report.diet_plan or "{}"),
        "weekly_meal_plan": json.loads(report.weekly_meal_plan or "{}"),
        "created_at": report.created_at.isoformat() if report.created_at else None,
    }

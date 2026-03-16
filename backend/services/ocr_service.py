"""
OCR Service — Extract text from blood report PDFs and images.
Uses pytesseract for images and pdfminer for PDFs.
"""
import io
import os
import tempfile
from pathlib import Path

import pytesseract
from PIL import Image
from pdfminer.high_level import extract_text as pdf_extract_text
import boto3

# ── Cloud Storage (AWS S3 / Cloudflare R2) ───────────────────────────────────
s3_client = boto3.client(
    "s3",
    aws_access_key_id=os.getenv("AWS_ACCESS_KEY"),
    aws_secret_access_key=os.getenv("AWS_SECRET_KEY"),
    region_name=os.getenv("AWS_REGION", "ap-south-1"),
)
BUCKET_NAME = os.getenv("S3_BUCKET", "medlens-reports")


def upload_report_to_storage(file_bytes: bytes, filename: str, user_id: int) -> str:
    """Upload report file to S3 and return the public URL."""
    key = f"reports/user_{user_id}/{filename}"
    s3_client.put_object(
        Bucket=BUCKET_NAME,
        Key=key,
        Body=file_bytes,
        ContentType="application/pdf" if filename.endswith(".pdf") else "image/jpeg",
        ServerSideEncryption="AES256",
    )
    return f"https://{BUCKET_NAME}.s3.amazonaws.com/{key}"


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extract text from a PDF file."""
    with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as tmp:
        tmp.write(file_bytes)
        tmp_path = tmp.name

    try:
        text = pdf_extract_text(tmp_path)
        return text.strip()
    finally:
        os.unlink(tmp_path)


def extract_text_from_image(file_bytes: bytes) -> str:
    """Extract text from an image using Tesseract OCR."""
    image = Image.open(io.BytesIO(file_bytes))

    # Preprocess: convert to grayscale for better OCR
    image = image.convert("L")

    # Tesseract OCR with medical report optimizations
    custom_config = r"--oem 3 --psm 6 -c preserve_interword_spaces=1"
    text = pytesseract.image_to_string(image, config=custom_config)
    return text.strip()


def extract_text_from_report(file_bytes: bytes, filename: str) -> str:
    """
    Auto-detect file type and extract text.
    Returns the raw OCR/extracted text.
    """
    ext = Path(filename).suffix.lower()

    if ext == ".pdf":
        text = extract_text_from_pdf(file_bytes)
        # If PDF is scanned (no text layer), fall back to OCR
        if len(text) < 100:
            # Convert PDF page to image and OCR
            text = _ocr_scanned_pdf(file_bytes)
    elif ext in (".jpg", ".jpeg", ".png", ".tiff", ".bmp"):
        text = extract_text_from_image(file_bytes)
    else:
        raise ValueError(f"Unsupported file type: {ext}")

    if not text or len(text) < 50:
        raise ValueError("Could not extract readable text from the report. Please upload a clearer image.")

    return text


def _ocr_scanned_pdf(file_bytes: bytes) -> str:
    """Convert scanned PDF pages to images and OCR them."""
    try:
        import pdf2image
        images = pdf2image.convert_from_bytes(file_bytes, dpi=300)
        all_text = []
        for img in images:
            img = img.convert("L")
            text = pytesseract.image_to_string(img, config="--oem 3 --psm 6")
            all_text.append(text)
        return "\n\n".join(all_text)
    except ImportError:
        return ""


def clean_report_text(raw_text: str) -> str:
    """
    Clean and normalize OCR output for AI processing.
    Removes noise, fixes common OCR errors.
    """
    import re

    lines = raw_text.split("\n")
    cleaned = []
    for line in lines:
        line = line.strip()
        if len(line) < 2:
            continue
        # Normalize common OCR mistakes
        line = re.sub(r"\s{2,}", " ", line)
        line = re.sub(r"[|]{1}", "I", line)
        cleaned.append(line)

    return "\n".join(cleaned)

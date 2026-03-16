# 🔬 Medlens — AI-Powered Healthcare Platform

A complete, production-ready healthcare platform with AI blood report analysis, doctor booking, lab home collection, and supplements marketplace.

---

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 🤖 AI Report Analysis | Google Gemini analyzes blood reports with OCR extraction |
| 🥗 Personalized Diet | Custom meal plans based on blood markers + health profile |
| 👨‍⚕️ Doctor Booking | Find & book specialist doctors with payment |
| 🏠 Home Lab Collection | Schedule home blood sample collection |
| 💊 Supplements Shop | Health supplements marketplace with cart & checkout |
| 🌐 Multilingual | English, Hindi, Odia, Bengali support |
| 💳 Payments | Razorpay integration for all services |

---

## 🛠 Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **react-i18next** (EN / HI / OD / BN)
- **Zustand** for state management
- **React Query** for server state
- **Recharts** for health data visualization
- **React Dropzone** for file uploads

### Backend
- **Python FastAPI**
- **SQLAlchemy ORM**
- **PostgreSQL**
- **JWT Authentication** (python-jose)
- **BCrypt** password hashing

### AI & OCR
- **Google Gemini 1.5 Pro** — blood report analysis & diet generation
- **Tesseract OCR** — text extraction from images
- **PDFMiner** — text extraction from PDFs

### Infrastructure
- **AWS S3** — report file storage
- **Razorpay** — payment gateway

---

## 📁 Project Structure

```
medlens/
├── frontend/                    # Next.js application
│   ├── app/
│   │   ├── page.tsx             # Home page
│   │   ├── auth/page.tsx        # Login / Signup
│   │   ├── dashboard/page.tsx   # User dashboard
│   │   ├── upload/page.tsx      # Report upload
│   │   ├── analysis/page.tsx    # AI analysis results
│   │   ├── diet/page.tsx        # Diet plan
│   │   ├── doctors/page.tsx     # Doctors listing
│   │   ├── doctors/[id]/page.tsx # Doctor profile + booking
│   │   ├── labs/page.tsx        # Labs listing
│   │   ├── labs/[id]/page.tsx   # Lab booking
│   │   ├── marketplace/page.tsx # Supplements shop
│   │   ├── cart/page.tsx        # Shopping cart
│   │   ├── payment/page.tsx     # Checkout
│   │   └── success/page.tsx     # Booking confirmation
│   ├── components/              # Reusable components
│   ├── i18n/translations.ts     # Multilingual strings
│   └── package.json
│
└── backend/                     # FastAPI application
    ├── main.py                  # App entry point
    ├── requirements.txt
    ├── .env.example
    ├── database/
    │   ├── connection.py        # SQLAlchemy setup
    │   └── models.py            # ORM models
    ├── routes/
    │   ├── auth.py              # POST /auth/signup, /auth/login
    │   ├── reports.py           # POST /reports/upload-and-analyze
    │   ├── diet.py              # GET /diet/
    │   ├── doctors.py           # GET /doctors/, POST /doctors/book
    │   ├── labs.py              # GET /labs/, POST /labs/book
    │   ├── marketplace.py       # GET /marketplace/products, POST /order
    │   └── payments.py          # POST /payments/create, /payments/verify
    ├── services/
    │   ├── ai_analysis.py       # Google Gemini integration
    │   ├── ocr_service.py       # Tesseract + PDFMiner + S3
    │   ├── payment_service.py   # Razorpay integration
    │   └── diet_generator.py    # AI diet plan generation
    └── utils/
        └── auth_utils.py        # JWT + bcrypt helpers
```

---

## ⚡ Quick Start

### Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Install system dependencies
sudo apt install tesseract-ocr poppler-utils   # Ubuntu/Debian
brew install tesseract poppler                  # macOS

# Configure environment
cp .env.example .env
# Edit .env with your keys

# Create PostgreSQL database
createdb medlens_db
createuser medlens_user

# Run migrations
alembic upgrade head

# Start server
uvicorn main:app --reload --port 8000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your API URL

# Start development server
npm run dev
```

---

## 🗃 Database Tables

| Table | Key Fields |
|-------|-----------|
| **users** | id, name, email, password_hash, age, gender, height_cm, weight_kg, food_preference |
| **reports** | id, user_id, report_file (S3 URL), ocr_text, report_summary, abnormal_markers (JSON), diet_plan (JSON), health_score |
| **doctors** | id, name, specialization, hospital, experience_years, location, consultation_fee, rating |
| **labs** | id, name, location, available_tests (JSON), base_price, rating |
| **products** | id, name, category, price, description, image_url, stock |
| **appointments** | id, user_id, doctor_id, date, time, payment_id, status |
| **lab_bookings** | id, user_id, lab_id, test_name, collection_date, address, payment_id, status |
| **orders** | id, user_id, items (JSON), total_price, payment_id, status |
| **payments** | id, user_id, amount, gateway, gateway_order_id, payment_status, reference_type |

---

## 🔌 API Endpoints

### Authentication
```
POST   /auth/signup              Create account with health profile
POST   /auth/login               Login, receive JWT token
```

### Reports
```
POST   /reports/upload-and-analyze   Upload + OCR + AI analysis
GET    /reports/                     List user's reports
GET    /reports/{id}                 Get full analysis
```

### Diet
```
GET    /diet/                    Get personalized diet plan
```

### Doctors
```
GET    /doctors/                 List doctors (filter by spec/location)
GET    /doctors/{id}             Doctor profile + slots
POST   /doctors/book             Book appointment → creates payment order
```

### Labs
```
GET    /labs/                    List labs
POST   /labs/book                Book home collection → payment order
```

### Marketplace
```
GET    /marketplace/products     List products (filter by category)
GET    /marketplace/products/{id} Product detail
POST   /marketplace/order        Place order → payment order
```

### Payments
```
POST   /payments/create          Create Razorpay order
POST   /payments/verify          Verify payment + confirm booking
GET    /payments/history         User payment history
```

---

## 🤖 AI Prompt Structure

The Gemini AI analyzes reports using patient context:

```
Patient: Age, Gender, Height, Weight, BMI, Food Preference
Report Text: (OCR extracted)

Output JSON:
├── health_score (0-100)
├── summary
├── risk_level (Low/Moderate/High)  
├── abnormal_markers[]
├── health_risks[]
├── lifestyle_recommendations[]
├── diet_plan { calories, macros, foods_to_eat, foods_to_avoid }
└── weekly_meal_plan { Mon–Sun × breakfast/lunch/dinner/snacks }
```

---

## 💳 Payment Flow

```
User selects service
    ↓
POST /payments/create  →  Razorpay order created
    ↓
Frontend loads Razorpay SDK with order ID
    ↓
User enters card/UPI details
    ↓
Razorpay webhook fires
    ↓
POST /payments/verify  →  HMAC signature verified
    ↓
Booking status → "confirmed"  |  Payment status → "paid"
    ↓
Confirmation page shown
```

---

## 🌐 Multilingual Support

Languages supported via `react-i18next`:

| Code | Language |
|------|----------|
| `en` | English |
| `hi` | Hindi (हिंदी) |
| `od` | Odia (ଓଡ଼ିଆ) |
| `bn` | Bengali (বাংলা) |

Language switcher in navbar. Translations in `frontend/i18n/translations.ts`.

---

## 🔐 Security

- **Passwords**: BCrypt hashed (cost factor 12)
- **JWT**: HS256 signed, 7-day expiry
- **Files**: S3 server-side encryption (AES-256)
- **Payments**: Razorpay HMAC-SHA256 signature verification
- **HTTPS**: Required in production
- **CORS**: Configured per environment

---

## 🚢 Deployment

### Backend (AWS / Railway / Render)
```bash
# Dockerfile included
docker build -t medlens-api .
docker run -p 8000:8000 --env-file .env medlens-api
```

### Frontend (Vercel)
```bash
vercel deploy
# Set environment variables in Vercel dashboard
```

---

## 📝 Environment Variables

See `.env.example` for all required variables:

- `DATABASE_URL` — PostgreSQL connection string
- `JWT_SECRET_KEY` — Random 32+ char secret
- `GEMINI_API_KEY` — Google AI Studio API key
- `AWS_ACCESS_KEY / AWS_SECRET_KEY` — S3 storage
- `S3_BUCKET` — Report storage bucket name
- `RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET` — Payment gateway

---

Built with ❤️ for healthcare accessibility across India.

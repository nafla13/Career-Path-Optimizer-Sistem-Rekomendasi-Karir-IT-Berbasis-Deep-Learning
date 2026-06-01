"""
Career Path AI — FastAPI Backend
Integrates TensorFlow BiLSTM+Attention model for IT career prediction.
"""

import os
import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import Optional

from career_data import CAREER_DETAILS, match_skills
from model_service import model_service
from database import init_db, User, AnalysisHistory
from auth import (
    get_db,
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    get_optional_user,
)
from schemas import (
    AnalyzeRequest,
    AnalyzeResponse,
    CareerMatch,
    ClassificationBreakdown,
    HealthResponse,
    Metadata,
    UserRegisterRequest,
    UserLoginRequest,
    TokenResponse,
    UserResponse,
    HistoryResponse,
)

# ── Model directory (relative to this file) ──────────────────
# Points to the drive_export folder containing saved_model/
MODEL_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "drive_export")


# ── Lifespan: load model on startup ──────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load model at startup, cleanup on shutdown."""
    print("[START] Starting Career Path AI Backend...")
    print("[DB] Initializing SQLite database...")
    try:
        init_db()
        print("[DB] SQLite database initialized successfully.")
    except Exception as e:
        print(f"[DB ERROR] Database initialization failed: {e}")
        
    print(f"[MODEL] Loading model from: {os.path.abspath(MODEL_DIR)}")
    try:
        model_service.load(MODEL_DIR)
    except Exception as e:
        print(f"[ERROR] Failed to load model: {e}")
        raise
    yield
    print("[STOP] Shutting down Career Path AI Backend.")


# ── FastAPI App ───────────────────────────────────────────────
app = FastAPI(
    title="Career Path AI API",
    description="AI-powered IT career path prediction using BiLSTM + Attention model",
    version="2.0.7",
    lifespan=lifespan,
)

# CORS — allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",   # Vite dev server
        "http://localhost:3000",   # alternate dev port
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
        "*",                       # allow all for capstone demo
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Medal mapping ────────────────────────────────────────────
MEDALS = {0: "🥇", 1: "🥈", 2: "🥉"}


# ── Endpoints ─────────────────────────────────────────────────

@app.get("/")
def root():
    """Root endpoint with API info."""
    return {
        "message": "Career Path AI API v2.0.7",
        "docs": "/docs",
        "health": "/api/v1/health",
        "analyze": "/api/v1/analyze",
    }


@app.get("/api/v1/health", response_model=HealthResponse)
def health():
    """Health check — returns model status and config info."""
    return HealthResponse(
        status="ok" if model_service.is_loaded else "loading",
        nlp_engine="online" if model_service.is_loaded else "offline",
        model_version="v2.0.7",
        classes=model_service.config.get("num_classes", 36),
        vocab_size=model_service.config.get("vocab_size", 30000),
        max_len=model_service.config.get("max_len", 300),
    )


@app.post("/api/v1/analyze", response_model=AnalyzeResponse)
def analyze(
    req: AnalyzeRequest,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """
    Analyze resume text and return top career matches.

    The response format is designed to match the frontend React components:
    - careers[]: top-K matches with medal, score, skills
    - classificationBreakdown[]: score distribution for charts
    - metadata: model info and latency
    """
    if not model_service.is_loaded:
        raise HTTPException(status_code=503, detail="Model belum siap. Coba lagi nanti.")

    text = req.resume_text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Resume text tidak boleh kosong.")

    # Determine if translation is needed
    # 'auto' and 'en' skip translation; explicit non-en locales (e.g. 'id') trigger it
    locale = req.locale.lower()
    need_translate = locale not in ("en", "auto")

    # Run prediction
    try:
        result = model_service.predict(
            text=text,
            top_k=req.top_k,
            locale=locale if need_translate else "en",
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

    predictions = result["predictions"]
    breakdown = result["breakdown"]
    latency_ms = result["latency_ms"]

    # Build career matches with skill enrichment
    careers: list[CareerMatch] = []
    for i, (career_name, confidence) in enumerate(predictions):
        # Match skills from resume against career expected skills
        skills_matched, skills_gap = match_skills(text, career_name)

        # If no skills matched from exact matching, use career default skills
        display_skills = skills_matched if skills_matched else (
            CAREER_DETAILS.get(career_name.lower(), {}).get("skills", [])[:3]
        )

        score = round(confidence * 100)

        careers.append(
            CareerMatch(
                id=i + 1,
                title=career_name.title(),
                medal=MEDALS.get(i),
                score=score,
                skills=display_skills,
                isBest=(i == 0),
            )
        )

    # Build classification breakdown
    classification_breakdown: list[ClassificationBreakdown] = []
    for career_name, confidence in breakdown:
        classification_breakdown.append(
            ClassificationBreakdown(
                label=career_name.title(),
                score=round(confidence * 100),
            )
        )

    # Top-1 confidence as decimal
    top_confidence = predictions[0][1] if predictions else 0.0

    response = AnalyzeResponse(
        request_id=str(uuid.uuid4()),
        confidence_score=round(top_confidence, 4),
        careers=careers,
        classificationBreakdown=classification_breakdown,
        metadata=Metadata(
            model_version="v2.0.7",
            latency_ms=latency_ms,
            timestamp=datetime.now(timezone.utc).isoformat(),
        ),
    )

    # Automatically save search history if user is logged in
    if current_user:
        try:
            # Serialize the AnalyzeResponse using standard model_dump_json() in Pydantic v2
            prediction_json = response.model_dump_json()
            history_entry = AnalysisHistory(
                user_id=current_user.id,
                resume_text=text,
                prediction_result=prediction_json
            )
            db.add(history_entry)
            db.commit()
            print(f"[DB] Successfully saved analysis history for user: {current_user.email}")
        except Exception as e:
            db.rollback()
            print(f"[DB ERROR] Failed to save search history: {e}")

    return response


# ── Authentication Endpoints ─────────────────────────────────

@app.post("/api/v1/auth/register", status_code=201)
def register_user(req: UserRegisterRequest, db: Session = Depends(get_db)):
    """Register a new user in the system."""
    email = req.email.strip().lower()
    password = req.password
    
    if not email or "@" not in email:
        raise HTTPException(status_code=400, detail="Format email tidak valid.")
    if len(password) < 4:
        raise HTTPException(status_code=400, detail="Kata sandi harus minimal 4 karakter.")
        
    existing_user = db.query(User).filter(User.email == email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email sudah terdaftar.")
        
    new_user = User(email=email, hashed_password=hash_password(password))
    try:
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        print(f"[DB] Successfully registered new user: {new_user.email}")
        return {"message": "Registrasi berhasil.", "email": new_user.email}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Registrasi gagal: {str(e)}")


@app.post("/api/v1/auth/login", response_model=TokenResponse)
def login_user(req: UserLoginRequest, db: Session = Depends(get_db)):
    """Authenticate credentials and return a JWT access token."""
    email = req.email.strip().lower()
    password = req.password
    
    user = db.query(User).filter(User.email == email).first()
    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Email atau kata sandi salah.")
        
    access_token = create_access_token(data={"sub": user.email})
    return TokenResponse(access_token=access_token, token_type="bearer")


@app.get("/api/v1/auth/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    """Get the current authenticated user profile."""
    return current_user


# ── History Endpoints ────────────────────────────────────────

@app.get("/api/v1/history", response_model=list[HistoryResponse])
def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve search/analysis history for current authenticated user."""
    try:
        history = db.query(AnalysisHistory).filter(
            AnalysisHistory.user_id == current_user.id
        ).order_by(AnalysisHistory.created_at.desc()).all()
        return history
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gagal mengambil riwayat: {str(e)}")

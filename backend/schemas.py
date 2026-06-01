"""
Pydantic schemas for Career Path AI API.
Defines request/response models matching frontend expectations.
"""

from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


# ── Request Models ────────────────────────────────────────────

class AnalyzeRequest(BaseModel):
    """Request body for POST /api/v1/analyze"""
    resume_text: str = Field(
        ...,
        min_length=1,
        max_length=7000,
        description="Resume or skills text (plain text, max 7000 chars)"
    )
    top_k: int = Field(
        default=5,
        ge=1,
        le=36,
        description="Number of top career matches to return"
    )
    locale: str = Field(
        default="en",
        description="ISO 639-1 locale code. If not 'en', text will be auto-translated."
    )


# ── Response Models ───────────────────────────────────────────

class CareerMatch(BaseModel):
    """A single career match result"""
    id: int = Field(description="Sequential rank ID (1-based)")
    title: str = Field(description="Career title in Title Case")
    medal: Optional[str] = Field(default=None, description="Medal emoji for top 3")
    score: int = Field(description="Match score as integer percentage (0-100)")
    skills: list[str] = Field(description="Skills matched from resume")
    isBest: bool = Field(default=False, description="True if this is the #1 match")


class ClassificationBreakdown(BaseModel):
    """Score breakdown for a career class"""
    label: str = Field(description="Career label")
    score: int = Field(description="Confidence score as integer percentage")


class Metadata(BaseModel):
    """Response metadata"""
    model_version: str = Field(default="v2.0.7")
    latency_ms: int = Field(description="Inference latency in milliseconds")
    timestamp: str = Field(description="ISO 8601 timestamp")


class AnalyzeResponse(BaseModel):
    """Full response for POST /api/v1/analyze"""
    request_id: str = Field(description="UUID for this analysis request")
    confidence_score: float = Field(description="Top-1 confidence as decimal (0.0–1.0)")
    careers: list[CareerMatch] = Field(description="Top-K career matches")
    classificationBreakdown: list[ClassificationBreakdown] = Field(
        description="Top-N score breakdown for charts"
    )
    metadata: Metadata


class HealthResponse(BaseModel):
    """Response for GET /api/v1/health"""
    status: str = "ok"
    nlp_engine: str = "online"
    model_version: str = "v2.0.7"
    classes: int = 36
    vocab_size: int = 30000
    max_len: int = 300
    latency_ms: Optional[int] = None
    uptime_pct: float = 99.97


# ── Authentication & History Schemas ──────────────────────────

class UserRegisterRequest(BaseModel):
    """Request for POST /api/v1/auth/register"""
    email: str
    password: str


class UserLoginRequest(BaseModel):
    """Request for POST /api/v1/auth/login"""
    email: str
    password: str


class TokenResponse(BaseModel):
    """Response for POST /api/v1/auth/login"""
    access_token: str
    token_type: str = "bearer"


class UserResponse(BaseModel):
    """Response for GET /api/v1/auth/me"""
    id: int
    email: str
    created_at: datetime

    class Config:
        from_attributes = True


class HistoryResponse(BaseModel):
    """Response for GET /api/v1/history"""
    id: int
    resume_text: str
    prediction_result: str  # JSON string
    created_at: datetime

    class Config:
        from_attributes = True


import os
from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Text, ForeignKey, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker, relationship

DATABASE_URL = "sqlite:///./career_path.db"

# connect_args={"check_same_thread": False} is required for SQLite in multi-threaded FastAPI
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# User Model
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationship to analysis history
    history = relationship("AnalysisHistory", back_populates="user", cascade="all, delete-orphan")

# Analysis History Model
class AnalysisHistory(Base):
    __tablename__ = "analysis_history"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    resume_text = Column(Text, nullable=False)
    prediction_result = Column(Text, nullable=False)  # JSON-serialized string
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="history")

def init_db():
    """Initialize all tables in SQLite database."""
    Base.metadata.create_all(bind=engine)

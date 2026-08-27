from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    DateTime
)

from datetime import datetime

from .db import Base


class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(String)

    email = Column(
        String,
        unique=True
    )

    password = Column(String)


class Resume(Base):

    __tablename__ = "resumes"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    filename = Column(String)

    email = Column(String)

    phone = Column(String)

    ats_score = Column(Float)

    semantic_similarity = Column(Float)

    skills_count = Column(Integer)

    uploaded_at = Column(
        DateTime,
        default=datetime.utcnow
    )
from app.database.db import SessionLocal
from app.database.models import Resume


def save_resume_analysis(

    filename,
    email,
    phone,
    ats_score,
    semantic_similarity,
    skills_count

):

    db = SessionLocal()

    try:

        resume = Resume(

            filename=filename,

            email=email,

            phone=phone,

            ats_score=ats_score,

            semantic_similarity=semantic_similarity,

            skills_count=skills_count

        )

        db.add(resume)

        db.commit()

        db.refresh(resume)

        return resume

    finally:

        db.close()


def get_all_analyses():

    db = SessionLocal()

    try:

        return db.query(
            Resume
        ).order_by(
            Resume.uploaded_at.desc()
        ).all()

    finally:

        db.close()
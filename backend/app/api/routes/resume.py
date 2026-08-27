from fastapi import APIRouter, UploadFile, File, Form
from fastapi.responses import JSONResponse

import shutil
import os

from app.database.crud import save_resume_analysis

from app.ai.parser import (
    extract_text_from_pdf,
    extract_skills,
    extract_email,
    extract_phone,
    categorize_skills
)

from app.ai.ats_engine import calculate_ats_score

from app.ai.semantic_match import calculate_similarity

from app.ai.recommendations import (
    generate_recommendations,
    generate_resume_summary
)

router = APIRouter()

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

# =========================================================
# BASIC RESUME ANALYSIS
# =========================================================

@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...)
):

    try:

        file_path = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        with open(
            file_path,
            "wb"
        ) as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        text = extract_text_from_pdf(
            file_path
        )

        skills = extract_skills(
            text
        )

        categorized_skills = categorize_skills(
            skills
        )

        email = extract_email(
            text
        )

        phone = extract_phone(
            text
        )

        return JSONResponse(

            status_code=200,

            content={

                "filename":
                    file.filename,

                "email":
                    email,

                "phone":
                    phone,

                "skills":
                    skills,

                "categorized_skills":
                    categorized_skills,

                "message":
                    "Resume analyzed successfully"

            }

        )

    except Exception as e:

        return JSONResponse(

            status_code=500,

            content={
                "error": str(e)
            }

        )


# =========================================================
# ATS ANALYSIS
# =========================================================

@router.post("/ats-analysis")
async def ats_analysis(

    file: UploadFile = File(...),

    job_description: str = Form(...)

):

    try:

        file_path = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        with open(
            file_path,
            "wb"
        ) as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        # =====================================================
        # EXTRACT RESUME TEXT
        # =====================================================

        resume_text = extract_text_from_pdf(
            file_path
        )

        # =====================================================
        # CONTACT INFO
        # =====================================================

        email = extract_email(
            resume_text
        )

        phone = extract_phone(
            resume_text
        )

        # =====================================================
        # SKILLS
        # =====================================================

        resume_skills = extract_skills(
            resume_text
        )

        categorized_resume_skills = categorize_skills(
            resume_skills
        )

        # =====================================================
        # ATS SCORE
        # =====================================================

        ats_result = calculate_ats_score(

            resume_text,

            job_description

        )

        # =====================================================
        # SEMANTIC MATCHING
        # =====================================================

        similarity_score = calculate_similarity(

            resume_text,

            job_description

        )

        # =====================================================
        # SAVE TO DATABASE
        # =====================================================

        save_resume_analysis(

            filename=file.filename,

            email=email,

            phone=phone,

            ats_score=ats_result["ats_score"],

            semantic_similarity=similarity_score,

            skills_count=len(
                resume_skills
            )

        )

        # =====================================================
        # AI RECOMMENDATIONS
        # =====================================================

        ai_results = generate_recommendations(

            ats_result["missing_skills"]

        )

        # =====================================================
        # RESUME SUMMARY
        # =====================================================

        resume_summary = generate_resume_summary(

            ats_result["ats_score"],

            similarity_score,

            len(
                resume_skills
            ),

            len(
                ats_result["missing_skills"]
            )

        )

        # =====================================================
        # RESPONSE
        # =====================================================

        return JSONResponse(

            status_code=200,

            content={

                "filename":
                    file.filename,

                "email":
                    email,

                "phone":
                    phone,

                "resume_skills":
                    resume_skills,

                "categorized_resume_skills":
                    categorized_resume_skills,

                "ats_score":
                    ats_result["ats_score"],

                "skills_score":
                    ats_result["skills_score"],

                "keyword_score":
                    ats_result["keyword_score"],

                "project_score":
                    ats_result["project_score"],

                "experience_score":
                    ats_result["experience_score"],

                "resume_summary":
                    resume_summary,

                "resume_strengths":
                    ats_result["resume_strengths"],

                "resume_weaknesses":
                    ats_result["resume_weaknesses"],

                "semantic_similarity":
                    similarity_score,

                "matched_skills":
                    ats_result["matched_skills"],

                "missing_skills":
                    ats_result["missing_skills"],

                "recommendations":
                    ai_results["recommendations"],

                "learning_roadmap":
                    ai_results["roadmap"],

                "career_matches":
                    ai_results["career_matches"],

                "message":
                    "ATS analysis completed successfully"

            }

        )

    except Exception as e:

        return JSONResponse(

            status_code=500,

            content={
                "error": str(e)
            }

        )
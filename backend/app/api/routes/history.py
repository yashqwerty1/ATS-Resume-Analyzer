from fastapi import APIRouter

from app.database.crud import (
    get_all_analyses
)

router = APIRouter()


@router.get("/history")

def analysis_history():

    analyses = get_all_analyses()

    return [

        {

            "id": item.id,

            "filename": item.filename,

            "email": item.email,

            "phone": item.phone,

            "ats_score": item.ats_score,

            "semantic_similarity":
                item.semantic_similarity,

            "skills_count":
                item.skills_count,

            "uploaded_at":
                item.uploaded_at

        }

        for item in analyses

    ]
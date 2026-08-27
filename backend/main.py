from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from dotenv import load_dotenv

from app.database.db import engine
from app.database.models import Base

from app.api.routes.resume import router as resume_router
from app.api.routes.history import (
    router as history_router
)

load_dotenv()

app = FastAPI(
    title="AI Resume Analyzer",
    version="1.0.0"
)

# =========================================================
# DATABASE
# =========================================================

Base.metadata.create_all(bind=engine)

# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================================================
# ROUTES
# =========================================================

app.include_router(
    resume_router,
    prefix="/resume",
    tags=["Resume"]
)

app.include_router(
    history_router,
    prefix="/resume",
    tags=["History"]
)

# =========================================================
# HOME ROUTE
# =========================================================

@app.get("/")
def home():

    return {
        "message": "AI Resume Analyzer Backend Running Successfully"
    }
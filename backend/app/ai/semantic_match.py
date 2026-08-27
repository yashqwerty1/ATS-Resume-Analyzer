from sklearn.metrics.pairwise import cosine_similarity

from app.ai.embeddings import generate_embedding
from app.ai.parser import (
    extract_skills_section,
    clean_text
)


# =========================================================
# EXTRACT RELEVANT CONTENT
# =========================================================

def extract_relevant_content(text):

    cleaned = clean_text(text)

    skills_section = extract_skills_section(cleaned)

    return skills_section


# =========================================================
# SEMANTIC SIMILARITY
# =========================================================

def calculate_similarity(resume_text, job_description):

    # Extract important sections only

    relevant_resume = extract_relevant_content(
        resume_text
    )

    relevant_jd = clean_text(
        job_description
    )

    # Generate embeddings

    resume_embedding = generate_embedding(
        relevant_resume
    )

    jd_embedding = generate_embedding(
        relevant_jd
    )

    # Cosine similarity

    similarity = cosine_similarity(
        [resume_embedding],
        [jd_embedding]
    )[0][0]

    # Convert to percentage

    similarity_percentage = round(
        float(similarity) * 100,
        2
    )

    return similarity_percentage
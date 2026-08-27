from app.ai.parser import (
    extract_skills,
    categorize_skills
)


def calculate_ats_score(resume_text, job_description):

    resume_skills = extract_skills(
        resume_text
    )

    jd_skills = list(
    set(
        extract_skills(
            job_description
        )
    )
)
    print("\n========== JD SKILLS ==========")
    print(jd_skills)

    print("\n========== RESUME SKILLS ==========")
    print(resume_skills)

    print("\n========== EXTRACTED SKILLS ==========")
    print(resume_skills)

    categorized_resume_skills = categorize_skills(
    resume_skills
)
    print("\n========== CATEGORIZED ==========")
    print(categorized_resume_skills)

    matched_skills = []

    missing_skills = []

    resume_lower = [
        skill.lower()
        for skill in resume_skills
    ]

    for skill in jd_skills:

        if skill.lower() in resume_lower:

            matched_skills.append(skill)

        else:

            missing_skills.append(skill)

    # ==========================================
    # MAIN ATS SCORE
    # ==========================================

    if len(jd_skills) == 0:

        ats_score = 0

    else:

        ats_score = int(
            (
                len(matched_skills)
                /
                len(jd_skills)
            ) * 100
        )

    # ==========================================
    # ATS BREAKDOWN
    # ==========================================

    skills_score = ats_score

    keyword_score = min(
        100,
        int(
            (len(resume_skills) / 25) * 100
        )
    )

    project_score = (
        85
        if "project" in resume_text.lower()
        else 50
    )

    experience_score = (
        90
        if (
            "intern" in resume_text.lower()
            or
            "experience" in resume_text.lower()
        )
        else 60
    )

    # ==========================================
    # SKILL CATEGORIZATION
    # ==========================================

    categorized_resume_skills = categorize_skills(
        resume_skills
    )

    categorized_jd_skills = categorize_skills(
        jd_skills
    )

    # ==========================================
    # RESUME STRENGTHS
    # ==========================================

    resume_strengths = []

    if ats_score >= 70:

        resume_strengths.append(
            "Strong ATS compatibility"
        )

    if len(resume_skills) >= 15:

        resume_strengths.append(
            "Strong technical skill coverage"
        )

    if project_score >= 80:

        resume_strengths.append(
            "Projects section detected"
        )

    if experience_score >= 80:

        resume_strengths.append(
            "Experience section detected"
        )

    # ==========================================
    # RESUME WEAKNESSES
    # ==========================================

    resume_weaknesses = []

    if len(missing_skills) > 0:

        resume_weaknesses.append(
            f"Missing {len(missing_skills)} required skills"
        )

    if keyword_score < 60:

        resume_weaknesses.append(
            "Low keyword density"
        )

    if project_score < 80:

        resume_weaknesses.append(
            "Projects section could be improved"
        )

    if experience_score < 80:

        resume_weaknesses.append(
            "Experience section could be stronger"
        )

    # ==========================================
    # RESUME SUMMARY
    # ==========================================

    resume_summary = (
        f"Resume contains "
        f"{len(resume_skills)} identified skills, "
        f"achieved an ATS score of "
        f"{ats_score}%, "
        f"and matched "
        f"{len(matched_skills)} required job skills."
    )

    # ==========================================
    # RETURN
    # ==========================================

    return {

        "ats_score": ats_score,

        "skills_score": skills_score,

        "keyword_score": keyword_score,

        "project_score": project_score,

        "experience_score": experience_score,

        "matched_skills": matched_skills,

        "missing_skills": missing_skills,

        "categorized_resume_skills":
            categorized_resume_skills,

        "categorized_jd_skills":
            categorized_jd_skills,

        "resume_strengths":
            resume_strengths,

        "resume_weaknesses":
            resume_weaknesses,

        "resume_summary":
            resume_summary
    }
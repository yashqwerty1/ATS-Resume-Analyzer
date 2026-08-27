def generate_resume_summary(
    ats_score,
    semantic_similarity,
    resume_skills_count,
    missing_skills_count
):

    role_fit = (
        "strong"
        if ats_score >= 75
        else "moderate"
        if ats_score >= 50
        else "developing"
    )

    strengths = []

    if ats_score >= 75:
        strengths.append(
            "good ATS compatibility"
        )

    if semantic_similarity >= 60:
        strengths.append(
            "strong relevance to the target role"
        )

    if resume_skills_count >= 15:
        strengths.append(
            "broad technical skill coverage"
        )

    if not strengths:
        strengths.append(
            "a foundation for future growth"
        )

    return (
        f"This resume demonstrates "
        f"{', '.join(strengths)}. "
        f"The profile currently shows "
        f"{role_fit} alignment with the target role, "
        f"containing {resume_skills_count} identified skills "
        f"and an ATS score of {ats_score}%. "
        f"{missing_skills_count} missing skills were detected, "
        f"representing the primary opportunity for improving "
        f"recruiter visibility and ATS ranking."
    )


def generate_recommendations(missing_skills):

    recommendations = []

    roadmap = []

    career_matches = {
        "AI Engineer": 65,
        "ML Engineer": 70,
        "Data Scientist": 68,
        "Backend Developer": 60,
        "Data Analyst": 55,
    }

    if not missing_skills:

        recommendations.append(
            "Excellent match for the job description."
        )

        return {
            "recommendations": recommendations,
            "roadmap": roadmap,
            "career_matches": career_matches,
        }

    boost_map = {

        "Python": [
            "AI Engineer",
            "ML Engineer",
            "Backend Developer",
        ],

        "React": [
            "Frontend Developer",
            "Full Stack Developer",
        ],

        "Docker": [
            "Backend Developer",
            "DevOps Engineer",
        ],

        "AWS": [
            "Cloud Engineer",
            "ML Engineer",
        ],

        "Machine Learning": [
            "AI Engineer",
            "Data Scientist",
        ],
    }

    for skill in missing_skills:

        recommendations.append(
            f"Add {skill} projects and practical experience to improve ATS ranking."
        )

        roadmap.append(
            f"Learn {skill}"
        )

        if skill in boost_map:

            for role in boost_map[skill]:

                if role in career_matches:

                    career_matches[role] += 5

    return {
        "recommendations": recommendations,
        "roadmap": roadmap,
        "career_matches": career_matches,
    }
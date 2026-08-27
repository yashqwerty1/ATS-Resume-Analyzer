import re
import fitz
import spacy

from app.ai.skills_db import SKILLS_DB

# =========================================================
# LOAD NLP MODELS
# =========================================================

nlp = spacy.load("en_core_web_sm")


# =========================================================
# PDF TEXT EXTRACTION
# =========================================================

def extract_text_from_pdf(pdf_path):

    text = ""

    doc = fitz.open(pdf_path)

    for page in doc:

        text += page.get_text()

    return text


# =========================================================
# TEXT CLEANING
# =========================================================

def clean_text(text):

    text = text.lower()

    text = re.sub(r"\s+", " ", text)

    symbols = [
        "●",
        "•",
        "|",
        "/",
        "\\",
        ":",
        ";",
        ",",
        "(",
        ")"
    ]

    for symbol in symbols:

        text = text.replace(symbol, " ")

    return text.strip()


# =========================================================
# EMAIL EXTRACTION
# =========================================================

def extract_email(text):

    pattern = r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+"

    matches = re.findall(pattern, text)

    return matches[0] if matches else None


# =========================================================
# PHONE EXTRACTION
# =========================================================

def extract_phone(text):

    pattern = r"(\+?\d[\d\s\-\(\)]{8,}\d)"

    matches = re.findall(pattern, text)

    return matches[0] if matches else None


# =========================================================
# SKILLS SECTION EXTRACTION
# =========================================================

def extract_skills_section(text):

    headers = [

        "technical skills",
        "skills",
        "core skills",
        "key skills",
        "technical proficiencies"

    ]

    start_index = -1

    for header in headers:

        idx = text.find(header)

        if idx != -1:

            start_index = idx

            break

    # Fallback

    if start_index == -1:

        return text

    skills_text = text[start_index:]

    stop_sections = [

        "education",
        "experience",
        "projects",
        "certifications",
        "achievements",
        "summary",
        "volunteer"

    ]

    end_index = len(skills_text)

    for section in stop_sections:

        idx = skills_text.find(section)

        if idx > 0:

            end_index = min(end_index, idx)

    return skills_text[:end_index]


# =========================================================
# SKILL EXTRACTION
# =========================================================

# =========================================================
# SKILL EXTRACTION
# =========================================================

def extract_skills(text):

    extracted_skills = set()

    text_lower = text.lower()

    # Strict matching only

    for skill in SKILLS_DB:

        pattern = rf"\b{re.escape(skill.lower())}\b"

        if re.search(
            pattern,
            text_lower,
            re.IGNORECASE
        ):
            extracted_skills.add(skill)

    return sorted(
        list(extracted_skills)
    )

# =========================================================
# CATEGORIZE SKILLS
# =========================================================

def categorize_skills(skills):

    categories = {

        "Programming Languages": [],
        "Frontend Development": [],
        "Backend Development": [],
        "AI/ML": [],
        "Databases": [],
        "Cloud/DevOps": [],
        "Cybersecurity": [],
        "Microsoft Office": [],
        "Marketing": [],
        "Collaboration Tools": [],
        "Management": [],
        "Developer Tools": [],
        "Soft Skills": [],
        "Other": []

    }

    for skill in skills:

        skill_lower = skill.lower()

        # =================================================
        # PROGRAMMING LANGUAGES
        # =================================================

        if skill_lower in [

            "python",
            "java",
            "c",
            "c++",
            "c#",
            "javascript",
            "typescript",
            "go",
            "rust",
            "php",
            "ruby",
            "swift",
            "kotlin",
            "r"

        ]:

            categories["Programming Languages"].append(skill)

        # =================================================
        # FRONTEND
        # =================================================

        elif skill_lower in [

            "react",
            "next.js",
            "angular",
            "vue.js",
            "html",
            "css",
            "tailwind css",
            "bootstrap"

        ]:

            categories["Frontend Development"].append(skill)

        # =================================================
        # BACKEND
        # =================================================

        elif skill_lower in [

            "fastapi",
            "django",
            "flask",
            "node.js",
            "express.js",
            "spring boot"

        ]:

            categories["Backend Development"].append(skill)

        # =================================================
        # AI / ML
        # =================================================

        elif skill_lower in [

            "machine learning",
            "deep learning",
            "artificial intelligence",
            "tensorflow",
            "pytorch",
            "keras",
            "nlp",
            "computer vision",
            "generative ai",
            "llm",
            "hugging face",
            "langchain"

        ]:

            categories["AI/ML"].append(skill)

        # =================================================
        # DATABASES
        # =================================================

        elif skill_lower in [

            "sql",
            "mysql",
            "postgresql",
            "mongodb",
            "sqlite",
            "oracle",
            "firebase",
            "redis"

        ]:

            categories["Databases"].append(skill)

        # =================================================
        # CLOUD / DEVOPS
        # =================================================

        elif skill_lower in [

            "aws",
            "azure",
            "gcp",
            "google cloud",
            "docker",
            "kubernetes",
            "jenkins",
            "ci/cd"

        ]:

            categories["Cloud/DevOps"].append(skill)

        # =================================================
        # CYBERSECURITY
        # =================================================

        elif skill_lower in [

            "vapt",
            "penetration testing",
            "burp suite",
            "wireshark",
            "metasploit",
            "nmap",
            "kali linux",
            "ethical hacking"

        ]:

            categories["Cybersecurity"].append(skill)

        # =================================================
        # MICROSOFT OFFICE
        # =================================================

        elif skill_lower in [

            "microsoft excel",
            "microsoft word",
            "microsoft powerpoint"

        ]:

            categories["Microsoft Office"].append(skill)

        # =================================================
        # MARKETING
        # =================================================

        elif skill_lower in [

            "email marketing",
            "hubspot"

        ]:

            categories["Marketing"].append(skill)

        # =================================================
        # COLLABORATION TOOLS
        # =================================================

        elif skill_lower in [

            "asana",
            "smartsheet",
            "jira"

        ]:

            categories["Collaboration Tools"].append(skill)

        # =================================================
        # MANAGEMENT
        # =================================================

        elif skill_lower in [

            "project management",
            "agile",
            "scrum",
            "business analysis"

        ]:

            categories["Management"].append(skill)

        # =================================================
        # DEVELOPER TOOLS
        # =================================================

        elif skill_lower in [

            "git",
            "github",
            "gitlab",
            "postman",
            "figma",
            "vs code"

        ]:

            categories["Developer Tools"].append(skill)

        # =================================================
        # SOFT SKILLS
        # =================================================

        elif skill_lower in [

            "leadership",
            "teamwork",
            "communication",
            "problem solving",
            "critical thinking",
            "time management"

        ]:

            categories["Soft Skills"].append(skill)

        # =================================================
        # OTHER
        # =================================================

        else:

            categories["Other"].append(skill)

    # =====================================================
    # REMOVE EMPTY CATEGORIES
    # =====================================================

    cleaned_categories = {}

    for category, values in categories.items():

        if values:

            cleaned_categories[category] = values

    return cleaned_categories
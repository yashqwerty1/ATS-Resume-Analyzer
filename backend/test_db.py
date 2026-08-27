from sqlalchemy import create_engine

DATABASE_URL = "postgresql://postgres:admin%40123@localhost/resume_analyzer"

engine = create_engine(DATABASE_URL)

connection = engine.connect()

print("Database Connected Successfully!")
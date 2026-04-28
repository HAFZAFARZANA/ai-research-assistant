import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DATABASE_NAME = "ai_research_db"

UPLOAD_DIR = "data/uploads"
VECTOR_STORE_DIR = "data/vector_store"
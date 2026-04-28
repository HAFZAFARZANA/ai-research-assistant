from fastapi import APIRouter, UploadFile, File, Form
import os
import shutil
import numpy as np

from app.services.document_loader import load_document
from app.services.chunking import split_text
from app.services.embeddings import embed_texts
from app.services.vector_store import create_faiss_index
from app.services.index_manager import save_index

router = APIRouter()

UPLOAD_DIR = "data"


@router.post("/upload")
async def upload_file(user_id: str = Form(...), file: UploadFile = File(...)):
    
    print("📥 UPLOAD REQUEST RECEIVED")
    print("👉 USER ID:", user_id)
    print("👉 FILE NAME:", file.filename)

    # ✅ Create user folder
    user_path = os.path.join(UPLOAD_DIR, user_id)
    os.makedirs(user_path, exist_ok=True)

    file_path = os.path.join(user_path, file.filename)

    # ✅ Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    print("✅ File saved at:", file_path)

    # ✅ Load document
    text = load_document(file_path)

    if not text:
        return {"message": "No text extracted from file"}

    print("📄 TEXT LENGTH:", len(text))

    # ✅ Split into chunks
    chunks = split_text(text)

    print("🧩 CHUNKS CREATED:", len(chunks))

    if not chunks:
        return {"message": "No chunks created"}

    # ✅ Create embeddings
    embeddings = embed_texts(chunks)

    if len(embeddings) == 0:
        return {"message": "Embeddings failed"}

    embeddings = np.array(embeddings)

    print("🔢 EMBEDDINGS SHAPE:", embeddings.shape)

    # ✅ Create FAISS index
    index = create_faiss_index(embeddings)

    print("📦 FAISS INDEX CREATED")

    # ✅ Save index + chunks
    save_index(user_id, index, chunks)

    print("💾 INDEX SAVED for user:", user_id)

    return {"message": "File uploaded and indexed successfully"}
import os
import pickle
import faiss

BASE_PATH = "data"

def get_user_path(user_id):
    path = os.path.join(BASE_PATH, user_id)
    os.makedirs(path, exist_ok=True)
    return path


# ✅ SAVE INDEX + CHUNKS
def save_index(user_id, index, chunks):
    user_path = get_user_path(user_id)

    faiss.write_index(index, os.path.join(user_path, "index.faiss"))

    with open(os.path.join(user_path, "chunks.pkl"), "wb") as f:
        pickle.dump(chunks, f)


# ✅ LOAD INDEX + CHUNKS
def load_index(user_id):
    user_path = get_user_path(user_id)

    index_path = os.path.join(user_path, "index.faiss")
    chunk_path = os.path.join(user_path, "chunks.pkl")

    if not os.path.exists(index_path) or not os.path.exists(chunk_path):
        return None, None

    index = faiss.read_index(index_path)

    with open(chunk_path, "rb") as f:
        chunks = pickle.load(f)

    return index, chunks
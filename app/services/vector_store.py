import faiss
import numpy as np

def create_faiss_index(embeddings):
    embeddings = np.array(embeddings)

    # Fix shape issue
    if len(embeddings.shape) == 1:
        embeddings = embeddings.reshape(1, -1)

    dimension = embeddings.shape[1]

    index = faiss.IndexFlatL2(dimension)
    index.add(embeddings.astype("float32"))

    return index


def search(index, query_embedding, k=3):
    query_embedding = np.array(query_embedding).astype("float32")

    if len(query_embedding.shape) == 1:
        query_embedding = query_embedding.reshape(1, -1)

    distances, indices = index.search(query_embedding, k)
    return indices
from transformers import pipeline
import numpy as np
from app.services.embeddings import embed_texts
from app.services.vector_store import search
from app.services.index_manager import load_index

generator = pipeline("text-generation", model="gpt2")

def generate_answer(user_id, query):
    index, chunks = load_index(user_id)

    if index is None:
        return "No documents uploaded for this user."

    query_embedding = embed_texts([query])
    query_embedding = np.array(query_embedding)

    indices = search(index, query_embedding)

    context = ""
    for idx in indices[0]:
        context += chunks[idx] + "\n"

    prompt = f"""
    Answer strictly using the context below.
    If answer is not in context, say you don't know.

    Context:
    {context}

    Question:
    {query}

    Answer:
    """

    response = generator(prompt, max_length=300)
    return response[0]["generated_text"]



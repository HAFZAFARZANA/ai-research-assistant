import numpy as np
from app.services.embeddings import embed_texts

# ================= RAG TOOL =================
def rag_tool(question, index, chunks):
    query_embedding = embed_texts([question])
    query_embedding = np.array(query_embedding)

    D, I = index.search(query_embedding, k=3)

    results = [chunks[i] for i in I[0] if i < len(chunks)]

    return "\n".join(results)


# ================= SUMMARY TOOL =================
def summarize_tool(context):
    return f"""
Summarize the following content in simple English:

{context}
"""


# ================= KEY POINTS TOOL =================
def keypoints_tool(context):
    return f"""
Extract the key points from the following content:

{context}
"""


# ================= TOPIC TOOL =================
def topic_tool(context):
    return f"""
Identify the main topic of the following content:

{context}
"""
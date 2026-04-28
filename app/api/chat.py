from fastapi import APIRouter
from pydantic import BaseModel
import os
from groq import Groq

# ✅ Agents
from app.agents.multi_agent import run_multi_agent

# ✅ Services
from app.services.index_manager import load_index
from app.services.memory import save_chat

# ✅ NEW: Guardrails & Logger
from app.services.guardrails import validate_question
from app.services.logger import log_info, log_error

router = APIRouter()

# ✅ GROQ CLIENT
client = Groq(api_key=os.getenv("GROQ_API_KEY"))


class ChatRequest(BaseModel):
    user_id: str
    question: str
    history: list = []


@router.post("/chat")
async def chat(req: ChatRequest):

    # ================= LOGGING =================
    log_info(f"User Question: {req.question}")

    # ================= GUARDRAILS =================
    is_valid, error = validate_question(req.question)

    if not is_valid:
        log_error(f"Invalid Question: {error}")
        return {"response": error}

    try:
        # ================= LOAD INDEX =================
        index, chunks = load_index(req.user_id)

        if index is None or chunks is None:
            return {"response": "No documents uploaded."}

        # ================= MULTI-AGENT =================
        context = run_multi_agent(req.question, index, chunks)

        log_info("Context generated using multi-agent system")

        # ================= BUILD HISTORY =================
        history = req.history or []

        conversation = ""
        for msg in history:
            role = "User" if msg["type"] == "user" else "Assistant"
            conversation += f"{role}: {msg['text']}\n"

        # ================= PROMPT =================
        prompt = f"""
You are a helpful AI assistant.

Follow user intent carefully:
- If summary → short summary
- If keypoints → bullet points
- If topic → one-line topic
- Else → clear explanation

Context:
{context}

Conversation so far:
{conversation}

Question:
{req.question}

Answer:
"""

        # ================= LLM =================
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "system",
                    "content": "Answer clearly with proper structure and simple English."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.5
        )

        answer = response.choices[0].message.content.strip()

        if not answer:
            answer = "Could not generate answer."

        # ================= SAVE HISTORY =================
        save_chat(req.user_id, req.question, answer)

        log_info("Chat response generated successfully")

        return {"response": answer}

    except Exception as e:
        # ================= ERROR HANDLING =================
        log_error(f"Chat Error: {str(e)}")
        return {"response": "Error generating answer"}
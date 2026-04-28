from app.agents.tools import (
    rag_tool,
    summarize_tool,
    keypoints_tool,
    topic_tool
)
from groq import Groq
import os

# ✅ GROQ CLIENT
client = Groq(api_key=os.getenv("GROQ_API_KEY"))


# ================= LLM TOOL DECISION =================
def decide_tool_llm(question: str):

    prompt = f"""
You are an AI agent.

Decide the best tool for the user question.

Available tools:
- rag → general question answering
- summary → summarize content
- keypoints → extract important points
- topic → identify main topic

Return ONLY one word from:
rag / summary / keypoints / topic

Question:
{question}

Answer:
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}],
            temperature=0
        )

        tool = response.choices[0].message.content.strip().lower()

        print("🤖 LLM TOOL:", tool)

        return tool

    except Exception as e:
        print("❌ TOOL DECISION ERROR:", e)
        return "rag"


# ================= AGENT =================
def run_agent(question, index, chunks):

    # Step 1: get base context
    context = rag_tool(question, index, chunks)

    # Step 2: LLM decides tool
    tool = decide_tool_llm(question)

    # Step 3: apply tool
    if tool == "summary":
        return summarize_tool(context)

    elif tool == "keypoints":
        return keypoints_tool(context)

    elif tool == "topic":
        return topic_tool(context)

    else:
        return context
# app/agents/multi_agent.py

from app.agents.tools import rag_tool, summarize_tool, keypoints_tool, topic_tool

# ================= PLANNER =================
def planner_agent(question):
    q = question.lower()

    if "summary" in q:
        return "summary"
    elif "key" in q:
        return "keypoints"
    elif "topic" in q:
        return "topic"
    else:
        return "rag"


# ================= RETRIEVER =================
def retriever_agent(question, index, chunks):
    return rag_tool(question, index, chunks)


# ================= PROCESSOR =================
def processor_agent(tool, context):

    if tool == "summary":
        return summarize_tool(context)

    elif tool == "keypoints":
        return keypoints_tool(context)

    elif tool == "topic":
        return topic_tool(context)

    else:
        return context


# ================= FINAL PIPELINE =================
def run_multi_agent(question, index, chunks):

    tool = planner_agent(question)
    print("🧠 PLANNER:", tool)

    context = retriever_agent(question, index, chunks)
    print("📄 RETRIEVER DONE")

    processed = processor_agent(tool, context)
    print("⚙️ PROCESSOR DONE")

    return processed
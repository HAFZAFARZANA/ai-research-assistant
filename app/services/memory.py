from app.database.mongodb import history_collection

def save_chat(user_id, question, answer):
    history_collection.insert_one({
        "user_id": user_id,
        "question": question,
        "answer": answer
    })


def get_history(user_id):
    chats = history_collection.find({"user_id": user_id})

    result = []
    for chat in chats:
        result.append({
            "question": chat["question"],
            "answer": chat["answer"]
        })

    return result
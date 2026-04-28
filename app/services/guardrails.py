def validate_question(question: str):
    if not question or len(question.strip()) == 0:
        return False, "Question cannot be empty."

    if len(question) > 500:
        return False, "Question too long."

    banned_words = ["hack", "attack", "illegal"]

    for word in banned_words:
        if word in question.lower():
            return False, "Unsafe content detected."

    return True, None
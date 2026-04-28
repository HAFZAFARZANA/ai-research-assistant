import os
from PyPDF2 import PdfReader

def load_document(file_path: str):
    text = ""

    if file_path.endswith(".pdf"):
        reader = PdfReader(file_path)
        for page in reader.pages:
            text += page.extract_text() + "\n"

    return text
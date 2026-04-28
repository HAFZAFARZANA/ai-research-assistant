from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_chat_empty():
    response = client.post("/chat", json={
        "user_id": "test",
        "question": ""
    })
    assert response.status_code == 200

def test_chat_basic():
    response = client.post("/chat", json={
        "user_id": "test",
        "question": "What is AI?"
    })
    assert response.status_code == 200
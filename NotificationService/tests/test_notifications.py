from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_send_notification():
    payload = {"user_id": 1, "message": "Hello User!"}
    response = client.post("/notify", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "sent"
    assert data["user_id"] == 1
    assert data["message"] == "Hello User!"


from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="NotificationService")

# Request model for notifications
class Notification(BaseModel):
    user_id: int
    message: str

# Health check endpoint
@app.get("/health")
def health_check():
    return {"status": "ok"}

# Send notification endpoint
@app.post("/notify")
def send_notification(notification: Notification):
    # For demo purposes, just return the payload
    return {
        "status": "sent",
        "user_id": notification.user_id,
        "message": notification.message
    }


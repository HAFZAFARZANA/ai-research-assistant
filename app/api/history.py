from fastapi import APIRouter
from app.services.memory import get_history

router = APIRouter()

@router.get("/history/{user_id}")
def history(user_id: str):
    data = get_history(user_id)
    return {"history": data}
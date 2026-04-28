from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import uuid

router = APIRouter()

# TEMP in-memory DB
users_db = {}

class User(BaseModel):
    email: str
    password: str


@router.post("/signup")
def signup(user: User):
    if user.email in users_db:
        raise HTTPException(status_code=400, detail="User already exists")

    user_id = str(uuid.uuid4())

    users_db[user.email] = {
        "user_id": user_id,
        "password": user.password
    }

    return {"message": "Signup successful", "user_id": user_id}


@router.post("/login")
def login(user: User):
    if user.email not in users_db:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if users_db[user.email]["password"] != user.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return {
        "message": "Login successful",
        "user_id": users_db[user.email]["user_id"]
    }
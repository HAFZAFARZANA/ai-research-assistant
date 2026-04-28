from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import chat, upload, user, history

app = FastAPI()

# ✅ CORS (for React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # later restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ ROUTES
app.include_router(user.router)
app.include_router(upload.router)
app.include_router(chat.router)
app.include_router(history.router)

# ✅ ROOT API
@app.get("/")
def home():
    return {"message": "AI Personal Research Assistant Running"}
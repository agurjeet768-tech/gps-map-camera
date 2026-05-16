from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from datetime import datetime

app = FastAPI(title="GPS Map Camera API", version="1.0.0")

# CORS - allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Models ─────────────────────────────────────────────
class PhotoMeta(BaseModel):
    id: str
    lat: Optional[float] = None
    lng: Optional[float] = None
    address: Optional[str] = None
    weather_temp: Optional[float] = None
    weather_desc: Optional[str] = None
    captured_at: str  # ISO datetime string


# ─── In-Memory store (replace with MongoDB Atlas for production) ─────
photo_store: List[dict] = []

# ─── Routes ─────────────────────────────────────────────

@app.get("/health")
def health():
    return {"status": "ok", "time": datetime.utcnow().isoformat()}


@app.post("/api/photos/save-meta")
def save_photo_meta(meta: PhotoMeta):
    """Save photo metadata (GPS, address, weather). Photo itself stays client-side."""
    photo_store.append(meta.dict())
    return {"ok": True, "id": meta.id}


@app.get("/api/photos/meta")
def list_photo_meta():
    """Return all saved photo metadata."""
    return photo_store[-100:]  # Return last 100


@app.delete("/api/photos/{photo_id}")
def delete_photo(photo_id: str):
    global photo_store
    before = len(photo_store)
    photo_store = [p for p in photo_store if p["id"] != photo_id]
    if len(photo_store) == before:
        raise HTTPException(status_code=404, detail="Photo not found")
    return {"ok": True}


# ─── Optional MongoDB integration ───────────────────────
# Uncomment below and add MONGO_URL to .env for production:
#
# from motor.motor_asyncio import AsyncIOMotorClient
# MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
# client = AsyncIOMotorClient(MONGO_URL)
# db = client["gps_camera"]
# photos_col = db["photos"]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

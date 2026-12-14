import os
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Kentron Cuts API")

ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

class ClientInfo(BaseModel):
    name: str = Field(..., min_length=1, max_length=80)
    phone: str = Field(..., min_length=5, max_length=40)

class BookingPayload(BaseModel):
    lang: str = "ru"
    master: str
    slot: str
    baseService: str
    addons: list[str] = []
    totalAmd: int = Field(..., ge=0)
    durationMin: int = Field(..., ge=0)
    client: ClientInfo

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/api/bookings")
async def create_booking(payload: BookingPayload):
    token = os.getenv("TELEGRAM_BOT_TOKEN")
    chat_id = os.getenv("TELEGRAM_CHAT_ID")
    if not token or not chat_id:
        raise HTTPException(status_code=500, detail="Telegram env vars are missing")

    addons_text = ", ".join(payload.addons) if payload.addons else "нет"
    text = (
        "💈 *Новая бронь — KENTRON CUTS*\n"
        f"Мастер: *{payload.master}*\n"
        f"Время: *{payload.slot}* ({payload.durationMin} мин)\n"
        f"Услуга: `{payload.baseService}`\n"
        f"Допы: {addons_text}\n"
        f"Сумма: *{payload.totalAmd:,} AMD*\n"
        f"Клиент: {payload.client.name} — `{payload.client.phone}`"
    )

    url = f"https://api.telegram.org/bot{token}/sendMessage"
    async with httpx.AsyncClient(timeout=10) as client:
        res = await client.post(
            url,
            json={"chat_id": chat_id, "text": text, "parse_mode": "Markdown"},
        )
    if res.status_code != 200:
        raise HTTPException(status_code=502, detail="Telegram API error")

    return {"status": "sent"}
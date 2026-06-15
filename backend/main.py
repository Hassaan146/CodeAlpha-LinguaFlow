"""
Translator App — FastAPI Backend
Uses deep-translator (free Google Translate wrapper, no API key needed)
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from deep_translator import GoogleTranslator
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Translator API", version="1.0.0")

# CORS — allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Models ──────────────────────────────────────────────────────────────────

class TranslateRequest(BaseModel):
    text: str
    from_lang: str = "auto"  # "auto" for auto-detect
    to_lang: str = "en"


class TranslateResponse(BaseModel):
    translated_text: str
    from_lang: str
    to_lang: str


# ── Cached language list ────────────────────────────────────────────────────

_languages_cache = None


def get_languages():
    """Return supported languages (cached after first call)."""
    global _languages_cache
    if _languages_cache is None:
        langs = GoogleTranslator().get_supported_languages(as_dict=True)
        # langs is { "english": "en", "spanish": "es", ... }
        _languages_cache = [
            {"code": code, "name": name.title()}
            for name, code in langs.items()
        ]
        _languages_cache.sort(key=lambda x: x["name"])
    return _languages_cache


# ── Routes ──────────────────────────────────────────────────────────────────

@app.get("/")
def health():
    return {"status": "ok", "message": "Translator API is running"}


@app.get("/api/languages")
def list_languages():
    """Return all supported languages."""
    try:
        return {"languages": get_languages()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/translate", response_model=TranslateResponse)
def translate(req: TranslateRequest):
    """Translate text from one language to another."""
    if not req.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    try:
        translator = GoogleTranslator(source=req.from_lang, target=req.to_lang)
        result = translator.translate(req.text)

        return TranslateResponse(
            translated_text=result,
            from_lang=req.from_lang,
            to_lang=req.to_lang,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Translation failed: {str(e)}")

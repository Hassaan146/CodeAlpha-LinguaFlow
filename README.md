# LinguaFlow — AI Translator

A beautiful, real-time translator app built with **FastAPI** (backend) and **React + Three.js** (frontend).

![LinguaFlow](https://img.shields.io/badge/LinguaFlow-Translator-00e5ff?style=for-the-badge&logo=googletranslate&logoColor=white)

## ✨ Features

- 🌍 **100+ Languages** — Powered by Google Translate (via `deep-translator`)
- ⚡ **Instant Translation** — Real-time results with no sign-up required
- 📋 **Copy to Clipboard** — One-click copy for easy paste
- 🎨 **Stunning UI** — 3D animated globe, glassmorphism design, smooth page transitions
- 🔒 **Free & Private** — No API keys, no data collection

## 🛠 Tech Stack

| Layer      | Technology                                     |
| ---------- | ---------------------------------------------- |
| Backend    | FastAPI + Uvicorn                              |
| Translator | `deep-translator` (free Google Translate)      |
| Frontend   | React 18 + Vite                                |
| 3D         | @react-three/fiber + @react-three/drei         |
| Animations | Framer Motion                                  |
| Styling    | Vanilla CSS (dark glassmorphism)               |

## 🚀 Getting Started

### 1. Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be running at `http://localhost:8000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`.

## 📡 API Endpoints

| Method | Endpoint           | Description                     |
| ------ | ------------------ | ------------------------------- |
| GET    | `/api/languages`   | List all supported languages    |
| POST   | `/api/translate`   | Translate text                  |

### Translate Request

```json
{
  "text": "Hello, how are you?",
  "from_lang": "auto",
  "to_lang": "es"
}
```

### Translate Response

```json
{
  "translated_text": "Hola, ¿cómo estás?",
  "from_lang": "auto",
  "to_lang": "es"
}
```

## 📁 Project Structure

```
├── backend/
│   ├── main.py              # FastAPI app
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Environment config
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components (Welcome, Translate, About)
│   │   ├── App.jsx          # Router setup
│   │   └── index.css        # Design system
│   └── index.html
└── README.md
```

## ⌨️ Keyboard Shortcuts

- **Ctrl + Enter** — Translate text

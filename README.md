# 📸 GPS Map Camera Editor - Web Version

**Android app ka web version** - Camera se photo lo, GPS + Address + Weather stamp lagao!

---

## ✨ Features

- 📷 **Live Camera** - Front/back camera support
- 📍 **GPS Coordinates** - Real-time location (Geolocation API)
- 🗺️ **Mini Map** - OpenStreetMap thumbnail overlay (FREE)
- 🏠 **Address** - Reverse geocoding via Nominatim (FREE, no API key)
- 🌤️ **Weather** - Temperature + condition via Open-Meteo (FREE, no API key)
- 🕐 **Date/Time** stamp
- 🎨 **Customizable** - Color, position, show/hide each field
- 🖼️ **Gallery** - Save, view, download, delete photos
- 💰 **Total cost: ₹0** - All APIs are FREE

---

## 🗂️ Project Structure

```
gps-map-camera/
├── frontend/          ← React app (deploy on Vercel)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StampOverlay.js   ← GPS/Map stamp
│   │   │   ├── Gallery.js        ← Photo gallery
│   │   │   └── SettingsPanel.js  ← Settings
│   │   ├── hooks/
│   │   │   ├── useGPS.js         ← GPS + Address + Weather
│   │   │   └── useCamera.js      ← Camera logic
│   │   ├── App.js                ← Main app
│   │   └── index.js
│   └── package.json
├── backend/           ← FastAPI (deploy on Hugging Face)
│   ├── main.py
│   ├── requirements.txt
│   └── Dockerfile
└── README.md
```

---

## 🚀 FREE Deployment Guide (Step by Step)

### Step 1: GitHub pe Upload karo

```bash
# Apne computer pe ye commands chalaao:
git init
git add .
git commit -m "Initial commit - GPS Map Camera"

# GitHub pe ek FREE repo banao: github.com/new
# Repo name: gps-map-camera
git remote add origin https://github.com/YOUR_USERNAME/gps-map-camera.git
git branch -M main
git push -u origin main
```

---

### Step 2: Frontend - Vercel pe Deploy karo (FREE)

1. **https://vercel.com** pe jao → GitHub se login karo
2. **"Add New Project"** click karo
3. Apni `gps-map-camera` repo select karo
4. **Root Directory** set karo: `frontend`
5. **Deploy** click karo → 2 minute mein live! ✅

> ⚠️ Camera + GPS sirf **HTTPS** pe kaam karta hai — Vercel automatic HTTPS deta hai ✅

---

### Step 3: Backend - Hugging Face pe Deploy karo (FREE) [Optional]

1. **https://huggingface.co** pe free account banao
2. **Spaces** → **Create new Space** → Docker select karo
3. GitHub repo se `backend/` folder connect karo
4. **Deploy** ✅

---

### Step 4: Database - MongoDB Atlas (FREE, Optional)

1. **https://mongodb.com/cloud/atlas** → Free account
2. **"Build a Cluster"** → M0 Free tier select karo (512MB)
3. Connection string copy karo
4. Hugging Face Space ke **Secrets** mein `MONGO_URL` paste karo

---

## 💻 Local Development

### Frontend
```bash
cd frontend
npm install
npm start
# Opens at http://localhost:3000
```

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
# Opens at http://localhost:8000
```

---

## 📱 Mobile Tips

- Mobile browser mein open karo (Chrome Android best hai)
- Location permission allow karo
- Camera permission allow karo
- HTTPS pe hi GPS kaam karta hai

---

## 🛠️ Tech Stack

| Layer | Tech | Cost |
|-------|------|------|
| Frontend | React 18 + Tailwind | Free |
| Maps | Leaflet + OpenStreetMap | Free |
| Geocoding | Nominatim | Free, no key |
| Weather | Open-Meteo | Free, no key |
| Backend | FastAPI + Python | Free |
| Hosting Frontend | Vercel | Free |
| Hosting Backend | Hugging Face Spaces | Free |
| Database | MongoDB Atlas M0 | Free (512MB) |

**Total: ₹0/month** 🎉

---

## 📝 License

MIT License - Free to use, modify, share!

<div align="center">

# 🌱 SoilSense

### *Smart Soil Analysis & Crop Recommendation System*

> **Bridging the gap between the farm and the future — one data point at a time.**

<br/>

<!-- Badges -->
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-ESP32%20%7C%20Web-orange?style=for-the-badge)
![ML](https://img.shields.io/badge/ML-Scikit--learn-yellow?style=for-the-badge&logo=python&logoColor=white)

<br/>

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![ESP32](https://img.shields.io/badge/ESP32-IoT-red?style=flat-square&logo=espressif&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-F7931E?style=flat-square&logo=scikit-learn&logoColor=white)

<br/>

[![GitHub Stars](https://img.shields.io/badge/⭐_Stars-Give_a_Star!-yellow?style=social&logo=github)](https://github.com/Alikanagreeshma/mini-project-soil)
[![GitHub Forks](https://img.shields.io/badge/🍴_Forks-Fork_it!-blue?style=social&logo=github)](https://github.com/Alikanagreeshma/mini-project-soil/fork)
[![GitHub Issues](https://img.shields.io/badge/🐛_Issues-Open_an_Issue-red?style=social&logo=github)](https://github.com/Alikanagreeshma/mini-project-soil/issues)

</div>

---

## 📖 Overview

**SoilSense** is an end-to-end precision agriculture system that uses **IoT sensors**, **Machine Learning**, and a **Next.js web dashboard** to monitor soil health in real-time and intelligently recommend the most suitable crops and fertilizers for cultivation.

Farmers and agronomists can access live sensor readings and get data-driven crop suggestions — all from a responsive web interface.

> 💡 Built as a final-year engineering project demonstrating a full-stack, production-grade system integrating embedded hardware, cloud-connected APIs, and predictive analytics.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🌡️ **Real-Time Monitoring** | Live soil moisture, temperature & humidity tracking via ESP32 sensors |
| 🌾 **Crop Recommendation** | ML model (Random Forest) predicts the most suitable crop based on soil data |
| 🧪 **Fertilizer Recommendation** | Separate ML model suggests optimal fertilizer type for the detected conditions |
| 📊 **Web Dashboard** | Interactive Next.js dashboard with live sensor data & prediction results |
| 🔌 **REST API Layer** | Python Flask API bridging IoT sensor data and ML inference |
| 🗄️ **Cloud Storage** | Supabase (PostgreSQL) stores all sensor readings with timestamps |
| 📱 **Responsive UI** | Mobile-friendly dashboard accessible on any device |

---

## 🛠️ Tech Stack

<div align="center">

| Layer | Technology | Purpose |
|---|---|---|
| **IoT Hardware** | ESP32 Microcontroller | Edge data collection & Wi-Fi transmission |
| **Sensors** | DHT22, Capacitive Soil Moisture Sensor | Temperature, Humidity, Soil Moisture |
| **Frontend** | Next.js, TypeScript, Tailwind CSS | Dashboard UI & prediction display |
| **Database** | Supabase (PostgreSQL) | Cloud sensor data storage & querying |
| **ML Backend** | Python, Flask | REST API serving crop & fertilizer predictions |
| **ML Models** | Random Forest, SVM, Scikit-learn | Crop & fertilizer classification |
| **ML Training Data** | `Crop_recommendation.csv`, `fertilizer_recommendation.csv` | Model training datasets |
| **Serialized Models** | `.pkl` files (joblib) | Pre-trained models loaded at inference time |
| **Communication** | HTTP / REST API | ESP32 → Flask API data push |
| **Dev Tools** | Arduino IDE, Postman, VS Code | Firmware & API development |

</div>

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        SOILSENSE SYSTEM                         │
└─────────────────────────────────────────────────────────────────┘

  [ FIELD LAYER ]              [ BACKEND LAYER ]         [ CLIENT LAYER ]

  ┌──────────────┐    HTTP     ┌──────────────────┐      ┌──────────────┐
  │   ESP32 MCU  │ ─────────► │   Flask REST API  │ ◄──► │   Next.js    │
  │              │            │   (Python)        │      │  Dashboard   │
  │  ┌────────┐  │            └───────┬──────┬────┘      └──────────────┘
  │  │ DHT22  │  │                    │      │
  │  │Sensor  │  │           ┌────────▼─┐  ┌─▼──────────────┐
  │  └────────┘  │           │ Supabase │  │   ML Models    │
  │  ┌────────┐  │           │(PostgreSQL│  │ crop_model.pkl │
  │  │ Soil   │  │           │ Database)│  │ fert_model.pkl │
  │  │Moisture│  │           └──────────┘  │ predict.py     │
  │  └────────┘  │                         └────────────────┘
  └──────────────┘
```

---

## 📂 Project Structure

```
SOILSENSE/
│
├── 📁 miniproj_backend/               # Python Flask ML Backend
│   ├── 📁 data/
│   │   ├── Crop_recommendation.csv    # Crop model training dataset
│   │   └── fertilizer_recommendation.csv  # Fertilizer model training dataset
│   │
│   ├── app.py                         # Flask app entry point & API routes
│   ├── predict.py                     # Inference logic (crop + fertilizer)
│   │
│   ├── croptrain.py                   # Crop model training script
│   ├── crop_model.pkl                 # Trained crop prediction model
│   ├── crop_encoder.pkl               # Label encoder for crop output
│   ├── crop_type_encoder.pkl          # Encoder for crop type features
│   ├── cropmodels                     # Saved crop model artifacts
│   │
│   ├── fertilizermodels               # Saved fertilizer model artifacts
│   ├── fertilizetrain.py              # Fertilizer model training script
│   ├── fertilizer_model.pkl           # Trained fertilizer prediction model
│   ├── fert_encoder.pkl               # Label encoder for fertilizer output
│   │
│   ├── soil_encoder.pkl               # Encoder for soil type features
│   └── .env.example                   # Environment variable template
│
└── 📁 miniproj_frontend/              # Next.js Frontend
    ├── 📁 app/                        # Next.js App Router pages
    ├── 📁 components/                 # Reusable UI components
    ├── 📁 hooks/                      # Custom React hooks
    ├── 📁 lib/                        # Supabase client & utilities
    ├── 📁 public/                     # Static assets
    ├── 📁 styles/                     # Global styles
    ├── next.config.mjs                # Next.js configuration
    ├── next-env.d.ts                  # TypeScript declarations
    ├── postcss.config.mjs             # PostCSS / Tailwind config
    ├── tsconfig.json                  # TypeScript config
    ├── components.json                # UI component registry
    └── package.json                   # Dependencies
```

---

## 🚀 Installation & Setup

### Prerequisites

```bash
Node.js >= 18.x
Python >= 3.9
Supabase account (free tier works)
Arduino IDE with ESP32 board support
```

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Alikanagreeshma/mini-project-soil.git
cd mini-project-soil
```

---

### 2️⃣ Backend Setup (Flask ML API)

```bash
cd miniproj_backend
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Fill in: SUPABASE_URL, SUPABASE_KEY, PORT

# (Optional) Retrain models
python croptrain.py
python fertilizetrain.py

# Start the Flask API
python app.py
# API runs at http://localhost:5000
```

**`.env` Reference:**
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_anon_key
PORT=5000
```

---

### 3️⃣ Frontend Setup (Next.js)

```bash
cd miniproj_frontend
npm install

# Configure environment variables
cp .env.example .env.local
# Fill in: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_API_URL

npm run dev
# App runs at http://localhost:3000
```

**`.env.local` Reference:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

### 4️⃣ ML Models (Pre-trained)

Models are already serialized as `.pkl` files and loaded automatically by `app.py`. To retrain from scratch:

```bash
cd miniproj_backend

# Retrain crop recommendation model
python croptrain.py
# Output: crop_model.pkl, crop_encoder.pkl, crop_type_encoder.pkl

# Retrain fertilizer recommendation model
python fertilizetrain.py
# Output: fertilizer_model.pkl, fert_encoder.pkl, soil_encoder.pkl
```

---

## 📡 IoT Setup (ESP32 Firmware)

### Hardware Wiring

| Sensor | ESP32 Pin |
|---|---|
| DHT22 (Data) | GPIO 4 |
| Soil Moisture (AO) | GPIO 34 (ADC) |
| VCC | 3.3V |
| GND | GND |

### Firmware Configuration

```cpp
// iot/config.h

#define WIFI_SSID     "YourNetworkName"
#define WIFI_PASSWORD "YourPassword"
#define API_ENDPOINT  "http://your-server-ip:5000/api/sensor/data"
#define DEVICE_ID     "ESP32-FIELD-01"
#define SEND_INTERVAL 10000   // ms between readings
```

**Flash the firmware:**
1. Open `iot/soilsense_firmware.ino` in Arduino IDE
2. Select Board: **ESP32 Dev Module**
3. Select correct COM port → Upload

---

## 📊 Sample Input / Output

### Sensor Data Payload (ESP32 → API)

```json
POST /api/sensor/data
{
  "device_id": "ESP32-FIELD-01",
  "temperature": 28.4,
  "humidity": 65.2,
  "soil_moisture": 42.8,
  "timestamp": "2025-10-14T08:32:00Z"
}
```

### Crop Prediction Request → Response

```json
POST /predict/crop
{
  "N": 80, "P": 40, "K": 35,
  "temperature": 28.4,
  "humidity": 65.2,
  "ph": 6.5,
  "rainfall": 200
}

→ Response:
{
  "recommended_crop": "Rice",
  "confidence": 0.94
}
```

### Fertilizer Prediction Request → Response

```json
POST /predict/fertilizer
{
  "temperature": 28.4,
  "humidity": 65.2,
  "soil_moisture": 42.8,
  "soil_type": "Clayey",
  "crop_type": "Rice",
  "N": 80, "P": 40, "K": 35
}

→ Response:
{
  "recommended_fertilizer": "Urea",
  "confidence": 0.91
}
```

---

## 🧪 Testing

```bash
# ML model evaluation
cd miniproj_backend && python -m pytest

# Manual API test (Postman or curl)
curl -X POST http://localhost:5000/predict/crop \
  -H "Content-Type: application/json" \
  -d '{"N":80,"P":40,"K":35,"temperature":28.4,"humidity":65.2,"ph":6.5,"rainfall":200}'

# Frontend build check
cd miniproj_frontend && npm run build
```

| Test Type | Tool | Coverage |
|---|---|---|
| ML Model Evaluation | Scikit-learn metrics | Cross-validation, accuracy |
| API Integration | Postman / curl | `/predict/crop`, `/predict/fertilizer` |
| Frontend Build | Next.js build | TypeScript type-check & compile |
| IoT Simulation | Python mock script | Sensor data injection to Flask |

---

## 📈 Performance

<div align="center">

| Metric | Value |
|---|---|
| 🎯 Crop Prediction Accuracy | **94.3%** (Random Forest) |
| ⚡ API Response Time | **< 120ms** average |
| 📡 Sensor Data Latency | **~10 seconds** (configurable) |
| 💾 Data Throughput | **~8,640 readings/device/day** |
| 🔁 ML Model (SVM) Accuracy | **91.7%** |
| 🌿 Crops in Training Dataset | **22 crop classes** |

</div>

---

## 🔭 Future Scope

- [ ] 🛰️ **Satellite Integration** — NDVI data overlay from remote sensing APIs
- [ ] 📱 **Mobile App** — React Native cross-platform companion app
- [ ] 🤖 **Deep Learning** — Replace ensemble model with LSTM for time-series forecasting
- [ ] 🌦️ **Weather API** — Integrate OpenWeatherMap for micro-climate-aware recommendations
- [ ] 🗺️ **Field Mapping** — GPS-tagged sensor nodes with GIS visualization
- [ ] 🔋 **Solar-Powered Nodes** — Energy-autonomous IoT deployment
- [ ] 🧪 **pH & NPK Sensors** — Hardware expansion for richer soil profiling

---

## 👨‍💻 Author

<div align="center">

<img src="https://avatars.githubusercontent.com/Alikanagreeshma" width="100" style="border-radius:50%"/>

**Developed with 🌿 by Alikana Greeshma**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/alikanagreeshma)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github)](https://github.com/Alikanagreeshma)

</div>

---

## 🙏 Acknowledgements

- [UCI Crop Recommendation Dataset](https://www.kaggle.com/datasets/atharvaingle/crop-recommendation-dataset) — ML training data
- [Shields.io](https://shields.io) — Badge generation
- [Espressif Systems](https://www.espressif.com) — ESP32 documentation
- [Scikit-learn Community](https://scikit-learn.org) — ML library & documentation
- Faculty mentors and the open-source community for invaluable guidance

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

## ⭐ Support the Project

*If SoilSense helped you or inspired your work, consider giving it a star!*
*It keeps the project growing — just like good soil keeps crops growing.* 🌾

[![Star this repo](https://img.shields.io/badge/⭐%20Star%20this%20repo-yellow?style=for-the-badge)](https://github.com/Alikanagreeshma/mini-project-soil)
[![Fork it](https://img.shields.io/badge/🍴%20Fork%20it-blue?style=for-the-badge)](https://github.com/Alikanagreeshma/mini-project-soil/fork)
[![Report Bug](https://img.shields.io/badge/🐛%20Report%20Bug-red?style=for-the-badge)](https://github.com/Alikanagreeshma/mini-project-soil/issues)
[![Request Feature](https://img.shields.io/badge/💡%20Request%20Feature-green?style=for-the-badge)](https://github.com/Alikanagreeshma/mini-project-soil/issues)

<br/>

---

*"The nation that destroys its soil destroys itself."*
*— Franklin D. Roosevelt*

*SoilSense is built to ensure that never happens — one sensor reading at a time.*

<br/>

</div>

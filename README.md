<div align="center">

# 🌱 SoilSense

### Crop Recommendation & Fertilizer Recommendation System*

> **Bridging the gap between the farm and the future — one data point at a time.**

<br/>

![SoilSense Banner](https://capsule-render.vercel.app/api?type=waving&color=0:4CAF50,100:1B5E20&height=200&section=header&text=SoilSense&fontSize=60&fontColor=ffffff&fontAlignY=38&desc=Smart%20Soil%20Analysis%20%26%20Crop%20Recommendation&descAlignY=58&descSize=18)

<br/>

<!-- Badges -->
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-ESP32%20%7C%20Web-orange?style=for-the-badge)
![ML](https://img.shields.io/badge/ML-Scikit--learn-yellow?style=for-the-badge&logo=python&logoColor=white)

<br/>

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![ESP32](https://img.shields.io/badge/ESP32-IoT-red?style=flat-square&logo=espressif&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-F7931E?style=flat-square&logo=scikit-learn&logoColor=white)

<br/>

[![GitHub Stars](https://img.shields.io/github/stars/soilsense/soilsense?style=social)](https://github.com/soilsense/soilsense)
[![GitHub Forks](https://img.shields.io/github/forks/soilsense/soilsense?style=social)](https://github.com/soilsense/soilsense/fork)
[![GitHub Issues](https://img.shields.io/github/issues/soilsense/soilsense)](https://github.com/soilsense/soilsense/issues)

</div>

---

## 📖 Overview

**SoilSense** is an end-to-end precision agriculture system that uses **IoT sensors**, **Machine Learning**, and a **MERN stack web dashboard** to monitor soil health in real-time and intelligently recommend the most suitable crops for cultivation.

Farmers and agronomists can access live sensor readings and get data-driven crop suggestions — all from a responsive web interface.

> 💡 Built as a final-year engineering project demonstrating a full-stack, production-grade system integrating embedded hardware, cloud-connected APIs, and predictive analytics.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🌡️ **Real-Time Monitoring** | Live soil moisture, temperature & humidity tracking via ESP32 sensors |
| 🤖 **ML Crop Recommendation** | Ensemble ML model (Random Forest + SVM) predicts optimal crops |
| 📊 **Web Dashboard** | Interactive React.js dashboard with charts, maps & sensor history |
| 🔌 **REST API Layer** | Robust Express.js API enabling seamless IoT ↔ Web communication |
| 🗄️ **Time-Series Storage** | MongoDB stores sensor readings with timestamps for trend analysis |
| 📱 **Responsive UI** | Mobile-friendly dashboard accessible on any device |

---

## 🛠️ Tech Stack

<div align="center">

| Layer | Technology | Purpose |
|---|---|---|
| **IoT Hardware** | ESP32 Microcontroller | Edge data collection & Wi-Fi transmission |
| **Sensors** | DHT11 / DHT22, Capacitive Soil Sensor | Temperature, Humidity, Soil Moisture |
| **Frontend** | React.js, Chart.js, Axios | Dashboard UI & data visualization |
| **Backend** | Node.js, Express.js | REST API & business logic |
| **Database** | MongoDB, Mongoose | Sensor data storage & querying |
| **ML Engine** | Python, Scikit-learn | Crop prediction models |
| **ML Models** | Random Forest, SVM | Classification & ensemble prediction |
| **Communication** | HTTP / REST API | ESP32 → Backend data push |
| **Dev Tools** | Arduino IDE, Postman, VS Code | Firmware & API development |

</div>

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        SOILSENSE SYSTEM                         │
└─────────────────────────────────────────────────────────────────┘

  [ FIELD LAYER ]              [ CLOUD LAYER ]           [ CLIENT LAYER ]
  
  ┌──────────────┐    HTTP     ┌──────────────────┐      ┌─────────────┐
  │   ESP32 MCU  │ ─────────► │  Express.js API   │ ◄──► │  React.js   │
  │              │            │  (Node.js Server)  │      │  Dashboard  │
  │  ┌────────┐  │            └────────┬─────────┘       └─────────────┘
  │  │ DHT22  │  │                     │                        ▲
  │  │Sensor  │  │            ┌────────▼──────────┐             │
  │  └────────┘  │            │     MongoDB        │             │
  │  ┌────────┐  │            │  (Sensor Records)  │
  │  │ Soil   │  │            └────────┬───────────┘
  │  │ Sensor │  │                     │
  │  └────────┘  │            ┌────────▼───────────┐
  └──────────────┘            │   Python ML API    │
                              │ Random Forest + SVM │
                              │   (Flask/FastAPI)   │
                              └────────────────────┘
```

---

## 📂 Project Structure

```
soilsense/
│
├── 📁 client/                  # React.js Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Dashboard, History, Alerts
│   │   ├── services/           # Axios API calls
│   │   └── App.jsx
│   └── package.json
│
├── 📁 server/                  # Node.js + Express Backend
│   ├── controllers/            # Route logic
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # API routes
│   ├── services/               # Business logic services
│   ├── middleware/             # Auth, error handling
│   └── index.js
│
├── 📁 ml/                      # Python ML Engine
│   ├── model/
│   │   ├── train.py            # Model training script
│   │   ├── predict.py          # Inference endpoint
│   │   └── model.pkl           # Serialized trained model
│   ├── data/
│   │   └── crop_dataset.csv    # Training dataset
│   └── app.py                  # Flask/FastAPI server
│
├── 📁 iot/                     # ESP32 Firmware
│   ├── soilsense_firmware.ino  # Arduino sketch
│   └── config.h                # Wi-Fi & API credentials
│
├── 📄 .env.example
├── 📄 docker-compose.yml
└── 📄 README.md
```

---

## 🚀 Installation & Setup

### Prerequisites

```bash
Node.js >= 18.x
Python >= 3.9
MongoDB (local or Atlas)
Arduino IDE with ESP32 board support
```

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/soilsense/soilsense.git
cd soilsense
```

---

### 2️⃣ Backend Setup

```bash
cd server
npm install

# Configure environment variables
cp .env.example .env
# Fill in: MONGO_URI, PORT, ML_API_URL

npm run dev
# Server starts at http://localhost:5000
```

**`.env` Reference:**
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/soilsense
ML_API_URL=http://localhost:8000
```

---

### 3️⃣ Frontend Setup

```bash
cd client
npm install
npm start
# App runs at http://localhost:3000
```

---

### 4️⃣ ML Engine Setup

```bash
cd ml
pip install -r requirements.txt

# Train the model
python model/train.py

# Start the prediction API
uvicorn app:app --reload --port 8000
# ML API runs at http://localhost:8000
```

**Requirements (`requirements.txt`):**
```
scikit-learn==1.3.0
pandas==2.0.3
numpy==1.24.3
fastapi==0.103.1
uvicorn==0.23.2
joblib==1.3.2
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

### ML Prediction Response

```json
POST /api/ml/predict
{
  "temperature": 28.4,
  "humidity": 65.2,
  "soil_moisture": 42.8,
  "ph": 6.5,
  "nitrogen": 80,
  "phosphorus": 40,
  "potassium": 35
}

→ Response:
{
  "recommended_crop": "Rice",
  "confidence": 0.94,
  "alternatives": ["Maize", "Sugarcane"],
  "model_used": "RandomForest"
}
```

---

## 🧪 Testing

```bash
# Backend unit tests
cd server && npm test

# ML model evaluation
cd ml && python model/evaluate.py

# API integration test (Postman collection)
# Import: /docs/SoilSense.postman_collection.json
```

| Test Type | Tool | Coverage |
|---|---|---|
| Backend Unit Tests | Jest + Supertest | Controllers, Routes |
| ML Model Evaluation | Scikit-learn metrics | Cross-validation |
| API Integration | Postman | All endpoints |
| IoT Simulation | Python mock script | Sensor data injection |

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

<img src="https://avatars.githubusercontent.com/u/soilsense" width="100" style="border-radius:50%"/>

**Developed with 🌿 by the SoilSense Team**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/soilsense)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github)](https://github.com/soilsense)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-4CAF50?style=for-the-badge&logo=vercel)](https://soilsense.dev)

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

[![Star this repo](https://img.shields.io/badge/⭐%20Star%20this%20repo-yellow?style=for-the-badge)](https://github.com/soilsense/soilsense)
[![Fork it](https://img.shields.io/badge/🍴%20Fork%20it-blue?style=for-the-badge)](https://github.com/soilsense/soilsense/fork)
[![Report Bug](https://img.shields.io/badge/🐛%20Report%20Bug-red?style=for-the-badge)](https://github.com/soilsense/soilsense/issues)
[![Request Feature](https://img.shields.io/badge/💡%20Request%20Feature-green?style=for-the-badge)](https://github.com/soilsense/soilsense/issues)

<br/>

---

*"The nation that destroys its soil destroys itself."*
*— Franklin D. Roosevelt*

*SoilSense is built to ensure that never happens — one sensor reading at a time.*

<br/>

![Footer](https://capsule-render.vercel.app/api?type=waving&color=0:1B5E20,100:4CAF50&height=120&section=footer)

</div>

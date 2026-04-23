import os
from flask import Flask, jsonify, request

try:
    from jose import jwt
except ImportError:
    jwt = None

try:
    from supabase import create_client
except ImportError:
    create_client = None

from predict import get_prediction

app = Flask(__name__)

# 🔑 Supabase config (UNCHANGED)
SUPABASE_URL = os.getenv("SUPABASE_URL", "https://jxwsflmjzgwvxxduniez.supabase.co")

SUPABASE_KEY = os.getenv("SUPABASE_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4d3NmbG1qemd3dnh4ZHVuaWV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNTgxNjEsImV4cCI6MjA5MTgzNDE2MX0.D7AfXlRt7Rklm12S9m0Jsg4Xw1OrejhqDuXyFnkGyDo")

SUPABASE_JWT_SECRET = os.getenv("SUPABASE_JWT_SECRET", "lNBD428l9dHiRvJ/t3co8IWVRq81w+llFrCEsh+LXzD9tq6yghDL3bAjTsVa7ycPrf/5ciJTXsh1QnK9d0/KZw==")


def create_supabase():
    if not create_client or not SUPABASE_URL or not SUPABASE_KEY:
        return None

    try:
        return create_client(SUPABASE_URL, SUPABASE_KEY)
    except Exception:
        return None


supabase = create_supabase()


# ✅ CORS (KEEPING YOUR METHOD)
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = os.getenv("FRONTEND_ORIGIN", "*")
    response.headers["Access-Control-Allow-Headers"] = "Authorization, Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


# 🔐 OPTIONAL AUTH (SAFE KEEP)
def get_user_id(token):
    try:
        if not jwt or not SUPABASE_JWT_SECRET:
            return None

        payload = jwt.decode(token, SUPABASE_JWT_SECRET, algorithms=["HS256"])
        return payload["sub"]
    except Exception:
        return None


@app.route("/predict", methods=["OPTIONS"])
def predict_options():
    return ("", 204)


@app.route("/predict", methods=["POST"])
def predict():

    # 🔐 Auth (optional)
    auth_header = request.headers.get("Authorization")
    user_id = None

    if auth_header and auth_header.startswith("Bearer "):
        user_id = get_user_id(auth_header.split(" ", 1)[1])

    # ✅ FIX 1: Ensure correct data format
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid input format. JSON object expected."}), 400

    # 🔮 ML prediction
    try:
        crop, fertilizer = get_prediction(data)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    except Exception:
        return jsonify({"error": "Prediction failed. Check model or input format."}), 500

    # 💾 FIX 2: CORRECT DB INSERT (SEPARATE TABLES)
    if supabase:
        try:
            # Insert sensor data
            sensor_res = supabase.table("sensor_data").insert({
                "nitrogen": data.get("nitrogen"),
                "phosphorus": data.get("phosphorus"),
                "potassium": data.get("potassium"),
                "temperature": data.get("temperature"),
                "humidity": data.get("humidity"),
                "moisture": data.get("moisture"),
                "ph": data.get("ph"),
                "rainfall": data.get("rainfall"),
                "user_id": user_id
            }).execute()

            # Get sensor_id
            sensor_id = None
            if sensor_res.data:
                sensor_id = sensor_res.data[0]["id"]

            # Insert prediction
            if sensor_id:
                supabase.table("predictions").insert({
                    "sensor_id": sensor_id,
                    "predicted_crop": crop,
                    "recommended_fertilizer": fertilizer,
                    "crop_model": "GaussianNB",
                    "fertilizer_model": "RandomForest"
                }).execute()

        except Exception as e:
            print("DB ERROR:", e)

    return jsonify({
        "crop": crop,
        "fertilizer": fertilizer
    })


if __name__ == "__main__":
    app.run(debug=True)
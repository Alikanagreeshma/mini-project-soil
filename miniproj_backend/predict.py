import pickle
from pathlib import Path

import pandas as pd

BASE_DIR = Path(__file__).resolve().parent


def load_pickle(filename):
    with (BASE_DIR / filename).open("rb") as file:
        return pickle.load(file)


crop_model = load_pickle("crop_model.pkl")
fert_model = load_pickle("fertilizer_model.pkl")
crop_encoder = load_pickle("crop_encoder.pkl")
crop_type_encoder = load_pickle("crop_type_encoder.pkl")
fert_encoder = load_pickle("fert_encoder.pkl")

def get_prediction(data):
    try:
        N = float(data["N"])
        P = float(data["P"])
        K = float(data["K"])
        temp = float(data["temperature"])
        humidity = float(data["humidity"])
        moisture = float(data["moisture"])
        ph = float(data["ph"])
    except (KeyError, TypeError, ValueError) as exc:
        raise ValueError(
            "Prediction input must include numeric N, P, K, temperature, humidity, moisture, and ph values."
        ) from exc

    # Rainfall logic
    if humidity > 80:
        rainfall = 200
    elif humidity > 60:
        rainfall = 120
    else:
        rainfall = 50

    # Crop prediction
    crop_df = pd.DataFrame([[N, P, K, temp, humidity, ph, rainfall]],
                           columns=['N','P','K','temperature','humidity','ph','rainfall'])

    crop_pred = crop_model.predict(crop_df)
    crop_name = crop_encoder.inverse_transform(crop_pred)[0].lower()

    if crop_name not in crop_type_encoder.classes_:
        crop_name = crop_type_encoder.classes_[0]

    crop_encoded = crop_type_encoder.transform([crop_name])[0]

    # Fertilizer prediction
    fert_df = pd.DataFrame(
        [[temp, moisture, ph, N, P, K, crop_encoded]],
        columns=["Temperature", "Moisture", "PH", "Nitrogen", "Phosphorous", "Potassium", "Crop"],
    )

    fert_pred = fert_model.predict(fert_df)
    fert_name = fert_encoder.inverse_transform(fert_pred)[0]

    return crop_name, fert_name

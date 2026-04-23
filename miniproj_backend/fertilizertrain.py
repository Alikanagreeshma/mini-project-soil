import pickle

import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.tree import DecisionTreeClassifier

try:
    from xgboost import XGBClassifier
except ImportError:
    XGBClassifier = None

# 🔷 Load dataset
data = pd.read_csv("data/fertilizer_recommendation_dataset.csv")
data.columns = data.columns.str.strip()

# convert to lowercase
data["Crop"] = data["Crop"].str.strip().str.lower()
data["Fertilizer"] = data["Fertilizer"].str.strip().str.lower()

# 🔥 Clean column names
data.columns = data.columns.str.strip()

print(data.head())
print(data.columns)

# 🔷 Encode categorical column (Crop)
crop_encoder = LabelEncoder()
data["Crop"] = crop_encoder.fit_transform(data["Crop"])

# 🔷 Features (INCLUDING pH now)
X = data[['Temperature', 'Moisture', 'PH', 'Nitrogen', 'Phosphorous', 'Potassium', 'Crop']]

# 🔷 Target
y = data["Fertilizer"]

# 🔥 Encode target
fertilizer_encoder = LabelEncoder()
y = fertilizer_encoder.fit_transform(y)

# 🔷 Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# 🔷 Train model
models = {
    "Decision Tree Classifier": DecisionTreeClassifier(random_state=42),
    "K-Nearest Neighbors (KNN)": KNeighborsClassifier(n_neighbors=5),
    "Naive Bayes (GaussianNB)": GaussianNB(),
    "Random Forest Classifier": RandomForestClassifier(n_estimators=200, random_state=42),
}

if XGBClassifier is not None:
    models["XGBoost Classifier"] = XGBClassifier(
        n_estimators=200,
        max_depth=6,
        learning_rate=0.1,
        subsample=1.0,
        colsample_bytree=1.0,
        eval_metric="mlogloss",
        random_state=42,
    )

# 🔷 Accuracy
print("Fertilizer Model Comparison")
print("-" * 50)
for model_name, model in models.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)
    print(f"{model_name}: {accuracy:.4f}")

print("-" * 50)
if XGBClassifier is None:
    print("XGBoost Classifier: skipped because xgboost is not installed.")


final_model_name = "Random Forest Classifier"
final_model = RandomForestClassifier(n_estimators=200, random_state=42)
final_model.fit(X_train, y_train)
final_predictions = final_model.predict(X_test)
final_accuracy = accuracy_score(y_test, final_predictions)

# 🔥 SAVE EVERYTHING
with open("fertilizer_model.pkl", "wb") as file:
    pickle.dump(final_model, file)

with open("crop_type_encoder.pkl", "wb") as file:
    pickle.dump(crop_encoder, file)

with open("fert_encoder.pkl", "wb") as file:
    pickle.dump(fertilizer_encoder, file)

print(f"\nFinal Fertilizer Model: {final_model_name}")
print(f"Final Fertilizer Accuracy: {final_accuracy:.4f}")
print("Fertilizer model and encoders saved successfully.")

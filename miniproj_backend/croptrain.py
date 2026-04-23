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


data = pd.read_csv("data/Crop_recommendation.csv")
data.columns = data.columns.str.strip()
data["label"] = data["label"].str.strip().str.lower()

# 👇 ADD THIS HERE
X = data[["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]]
y = data["label"]

crop_encoder = LabelEncoder()
y_encoded = crop_encoder.fit_transform(y)

X_train, X_test, y_train, y_test = train_test_split(
    X, y_encoded, test_size=0.2, random_state=42, stratify=y_encoded
)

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

print("Crop Model Comparison")
print("-" * 50)
for model_name, model in models.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)
    print(f"{model_name}: {accuracy:.4f}")

print("-" * 50)
if XGBClassifier is None:
    print("XGBoost Classifier: skipped because xgboost is not installed.")


final_model_name = "Naive Bayes (GaussianNB)"
final_model = GaussianNB()
final_model.fit(X_train, y_train)
final_predictions = final_model.predict(X_test)
final_accuracy = accuracy_score(y_test, final_predictions)

with open("crop_model.pkl", "wb") as file:
    pickle.dump(final_model, file)

with open("crop_encoder.pkl", "wb") as file:
    pickle.dump(crop_encoder, file)

print(f"\nFinal Crop Model: {final_model_name}")
print(f"Final Crop Accuracy: {final_accuracy:.4f}")
print("Crop model and encoder saved successfully.")

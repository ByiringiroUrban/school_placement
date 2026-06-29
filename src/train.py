# src/train.py

from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib

from preprocess import load_and_preprocess_data


# Load data
X_train, X_test, y_train, y_test, encoder = load_and_preprocess_data(
    "../data/students_dataset.csv"
)

# Create model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

# Train
model.fit(X_train, y_train)

# Predictions
y_pred = model.predict(X_test)

# Accuracy
accuracy = accuracy_score(y_test, y_pred)

print(f"Model Accuracy: {accuracy * 100:.2f}%")

# Save model
joblib.dump(model, "../model/model.pkl")

# Save encoder
joblib.dump(encoder, "../model/encoder.pkl")

print("Model saved successfully!")
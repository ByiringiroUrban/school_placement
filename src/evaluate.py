# src/evaluate.py

import joblib
from sklearn.metrics import classification_report, confusion_matrix

from preprocess import load_and_preprocess_data


# Load data
X_train, X_test, y_train, y_test, encoder = load_and_preprocess_data(
    "../data/students_dataset.csv"
)

# Load model
model = joblib.load("../model/model.pkl")

# Predict
y_pred = model.predict(X_test)

# Evaluation
print("Confusion Matrix:")
print(confusion_matrix(y_test, y_pred))

print("\nClassification Report:")
print(classification_report(y_test, y_pred))
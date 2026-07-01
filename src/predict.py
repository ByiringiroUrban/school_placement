# src/predict.py

import joblib
import pandas as pd

# Load model and encoder
model = joblib.load("../model/model.pkl")
encoder = joblib.load("../model/encoder.pkl")

# Example new student data
new_data = pd.DataFrame([{
    "study_hours": 8,
    "attendance": 90,
    "sleep_hours": 7,
    "internet_usage": 8,
    "assignments_completed": 9,
    "previous_score": 70,
    "exam_score": 85
}])

# Predict
prediction = model.predict(new_data)

# Convert label back
result = encoder.inverse_transform(prediction)

print("Placement Status:", result[0])
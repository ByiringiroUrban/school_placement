# src/predict.py

import joblib
import pandas as pd

# Load model and encoder
model = joblib.load("../model/model.pkl")
encoder = joblib.load("../model/encoder.pkl")

# Example new student data
new_data = pd.DataFrame([{
    "study_ho": 8,
    "attendance": 90,
    "sleep_ho": 7,
    "internet_t": 8,
    "assignmer": 9,
    "previous_": 70,
    "exam_sco": 85
}])

# Predict
prediction = model.predict(new_data)

# Convert label back
result = encoder.inverse_transform(prediction)

print("Placement Status:", result[0])
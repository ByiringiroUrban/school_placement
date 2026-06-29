from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib

app = Flask(__name__)

# Enable CORS
CORS(app)

# Load model
model = joblib.load("model/model.pkl")
encoder = joblib.load("model/encoder.pkl")


@app.route("/")
def home():
    return "Placement Prediction API Running!"


@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.json

        df = pd.DataFrame([{
            "study_ho": float(data["study_ho"]),
            "attendance": float(data["attendance"]),
            "sleep_ho": float(data["sleep_ho"]),
            "internet_t": float(data["internet_t"]),
            "assignmer": float(data["assignmer"]),
            "previous_": float(data["previous_"]),
            "exam_sco": float(data["exam_sco"])
        }])

        prediction = model.predict(df)

        result = encoder.inverse_transform(prediction)

        return jsonify({
            "placement_status": result[0]
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        })


if __name__ == "__main__":
    app.run(debug=True)
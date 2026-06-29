# Student Placement Prediction System

A Machine Learning project that predicts student placement status using the Random Forest Classifier.

---

# Project Overview

This project uses student academic and behavioral data to predict whether a student will be:

- Placed
- Not Placed

The model is trained using the Random Forest Algorithm from Scikit-learn.

---

# Technologies Used

- Python
- Pandas
- NumPy
- Scikit-learn
- Flask
- Joblib

---

# Project Structure

```bash
MY_TRY/
│
├── data/
│   └── students_dataset.csv
│
├── model/
│   ├── model.pkl
│   └── encoder.pkl
│
├── src/
│   ├── preprocess.py
│   ├── train.py
│   ├── evaluate.py
│   └── predict.py
│
├── app.py
├── requirements.txt
└── README.md
```

---

# Dataset Description

The dataset contains the following features:

| Feature Name      | Description |
|-------------------|-------------|
| study_ho          | Study hours |
| attendance        | Attendance percentage |
| sleep_ho          | Sleep hours |
| internet_t        | Internet usage time |
| assignmer         | Assignment score |
| previous_         | Previous academic score |
| exam_sco          | Exam score |
| placement_status  | Target variable |

---

# Machine Learning Algorithm

The project uses:

## Random Forest Classifier

Why Random Forest?

- High accuracy
- Handles multiple features well
- Reduces overfitting
- Works well for classification problems

---

# Installation

## Step 1: Clone Project

```bash
git clone <your-repository-url>
```

Or download the project manually.

---

## Step 2: Open Project Folder

```bash
cd MY_TRY
```

---

## Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

---

# Train the Model

Go into the `src` folder:

```bash
cd src
```

Run:

```bash
python train.py
```

Expected Output:

```bash
Model Accuracy: 95.00%
Model saved successfully!
```

After training, the following files will be created:

```bash
model/model.pkl
model/encoder.pkl
```

---

# Evaluate the Model

Run:

```bash
python evaluate.py
```

This displays:

- Confusion Matrix
- Classification Report
- Precision
- Recall
- F1-score

---

# Make Predictions

Run:

```bash
python predict.py
```

Example Output:

```bash
Placement Status: Placed
```

---

# Run Flask Application

Go back to project root folder:

```bash
cd ..
```

Run:

```bash
python app.py
```

Server Output:

```bash
* Running on http://127.0.0.1:5000
```

---

# API Usage

## Home Route

Open browser:

```bash
http://127.0.0.1:5000
```

Response:

```bash
Placement Prediction API Running!
```

---

# Prediction API

## Endpoint

```bash
POST /predict
```

## URL

```bash
http://127.0.0.1:5000/predict
```

---

# Sample JSON Input

```json
{
    "study_ho": 8,
    "attendance": 90,
    "sleep_ho": 7,
    "internet_t": 8,
    "assignmer": 9,
    "previous_": 70,
    "exam_sco": 85
}
```

---

# Sample JSON Output

```json
{
    "placement_status": "Placed"
}
```

---

# Requirements

```txt
pandas
numpy
scikit-learn
joblib
flask
```

---

# Common Errors and Solutions

## 1. FileNotFoundError

### Problem

```bash
No such file or directory: '../model/model.pkl'
```

### Solution

Use correct path in `app.py`:

```python
model = joblib.load("model/model.pkl")
encoder = joblib.load("model/encoder.pkl")
```

---

## 2. Model File Missing

### Problem

`model.pkl` does not exist.

### Solution

Train the model first:

```bash
cd src
python train.py
```

---

## 3. ModuleNotFoundError

### Solution

Install requirements:

```bash
pip install -r requirements.txt
```

---

# Future Improvements

- Add HTML frontend
- Deploy using Render or Heroku
- Add more ML algorithms
- Improve dataset quality
- Add visualization dashboard

---

# Author

Developed by Obed Niyokwizerwa

---

# License

This project is open-source and free to use.
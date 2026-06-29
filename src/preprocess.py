# src/preprocess.py

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder


def load_and_preprocess_data(filepath):
    
    # Load dataset
    df = pd.read_csv(filepath)

    # Features and target
    X = df.drop("placement_status", axis=1)
    y = df["placement_status"]

    # Encode target labels
    encoder = LabelEncoder()
    y = encoder.fit_transform(y)

    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42
    )

    return X_train, X_test, y_train, y_test, encoder
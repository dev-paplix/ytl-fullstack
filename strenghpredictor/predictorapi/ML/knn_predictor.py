"""
KNN Model predictor for Cement Quality Control
Predicts the compressive strength EN28D (28-day strength) of cement based on the input features
"""

# Importing libraries

import numpy as np
import pandas as pd
from pathlib import Path
import pickle
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsRegressor
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error

class CementKNNPredictor:

    FEATURES = ['CaO', 'SiO2', 'Al2O3', 'Fe2O3', 'MgO', 'SO3', 'K2O', 'Na2O', 'P2O5', 'TiO2', 'Total', 'LSF', 'SM', 'IM', 'C3A', 'LOI', 'Total Alkali', 'R_wp (%)', 'Alite_M3 (%)', 'Alite_M1 (%)', 'Alite_Sum (%)', 'Fraction_M1 (%)', 'Alite_CS (nm)', 'Belite_alpha (%)', 'Belite_beta (%)', 'Belite_Sum (%)', 'Alum_cubic (%)', 'Alum_ortho (%)', 'Alum_Sum (%)', 'Ferrite (%)', 'Lime (%)', 'Portlandite (%)', 'Periclase (%)', 'Quartz (%)', 'Arcanite (%)', 'Langbeinite (%)', 'Aphthitalite (%)', 'Gypsum (%)', 'Hemi-hydrate (%)', 'Anhydrite (%)', 'Calcite (%)', 'Dolomite(%)', 'SO3_XRD (%)', 'CO2_XRD (%)', 'Syngenite(%)', 'Ettringite(%)', 'Illite(%)', 'SSA', 'Res 45 um']
    TARGET = "EN 28D"

    def __init__(self, model_path=None):

        # Initializing predictor
        self.model = None
        self.scaler = None
        self.model_path = model_path

        if model_path and Path(model_path).exists():
            self.load_model(model_path)
        else:
            # Intialize it with the best parameters
            self.model = KNeighborsRegressor(
                n_neighbors=3,
                weights='uniform',
                p=2
            )
            self.scaler = StandardScaler()

    def train(self, data_path="Cement_QC_data_main.csv", test_size=0.2, random_state=42):
        
        # Training our models with KNN

        # Load data
        df = pd.read_csv(data_path)
        df.columns = df.columns.str.strip()
        # Drop the NAN
        data = df[self.FEATURES + [self.TARGET]].dropna()

        X = data[self.FEATURES]
        y = data[self.TARGET]

        # Split the data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=test_size, random_state=random_state
        )

        # Scale the data
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)

        # Train the model
        self.model.fit(X_train_scaled, y_train)

        # Evalute
        y_pred = self.model.predict(X_test_scaled)

        # Metrics

        metrics = {
            'mse': mean_squared_error(y_test, y_pred),
            'r2': r2_score(y_test, y_pred),
            'mae': mean_absolute_error(y_test, y_pred),
            'n_samples': len(y_test)
        }

        return metrics

    def predict(self, input_data):

        if self.model is None:
            raise ValueError("Model is not trained. Please train the model first.")
        
        # Convert dict to dataframe
        if isinstance(input_data, dict):
            input_df = pd.DataFrame([input_data])
        else:
            input_df = input_data.copy()

        # Ensure all the columns are present
        missing_features = set(self.FEATURES) - set(input_df.columns)
        if missing_features:
            raise ValueError(f"Missing features: {missing_features}")
        
        # Select and order features

        X = input_df[self.FEATURES]

        # Scale the input data
        X_scaled = self.scaler.transform(X)

        # Predict the compressive strength
        predictions = self.model.predict(X_scaled)

        return predictions[0] if len(predictions) == 1 else predictions
    
    def save_model(self, filepath="knn_model.pkl"):
        if self.model is None or self.scaler is None:
            raise ValueError("Model or scaler not fitted. Please train the model first.")
        
        model_data = {
            'model': self.model,
            'scaler': self.scaler,
            'features': self.FEATURES,
            'target': self.TARGET
        }

        # Save using pickle
        with open(filepath, 'wb') as f:
            pickle.dump(model_data, f)

        print(f"Model saved to {filepath}")
        
    def load_model(self, filepath):

        if not Path(filepath).exists():
            raise FileNotFoundError(f"Model file not found at {filepath}")
        
        with open(filepath, 'rb') as f:
            model_data = pickle.load(f)
        
        self.model = model_data['model']
        self.scaler = model_data['scaler']
        self.FEATURES = model_data['features']
        self.TARGET = model_data['target']

        if model_data['features'] != self.FEATURES or model_data['target'] != self.TARGET:
            print("Warning: Model features or target do not match the current configuration.")
        
        print(f"Model loaded from {filepath}")
    
    def get_features_names(self):

        # Return a copy of the features
        
        return self.FEATURES.copy()

# Example usage and testing

# if __name__ == "__main__":
    
#     # Initialize Predictor
#     predictor = CementKNNPredictor()

#     # Train model
#     print("Training KNN model ...")
#     metrics =  predictor.train("Cement_QC_data_main.csv")

#     print("\nTraining Resultes:\n")

#     print(f"MSE: {metrics['mse']:.4f}")
#     print(f"R2: {metrics['r2']:.4f}")
#     print(f"MAE: {metrics['mae']:.4f}")
#     print(f"Number of test samples: {metrics['n_samples']}")

#     # Save Model
#     predictor.save_model("knn_cement_model.pkl")


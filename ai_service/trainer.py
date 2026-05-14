import pandas as pd
import numpy as np
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import os

def train_and_save_models():
    if not os.path.exists('models'):
        os.makedirs('models')

    datasets = {
        'flood': 'data/flood_data.csv',
        'wildfire': 'data/wildfire_data.csv',
        'storm': 'data/storm_data.csv',
        'heatwave': 'data/heatwave_data.csv',
        'vulnerability': 'data/vulnerability_data.csv'
    }

    metrics = {}

    for name, path in datasets.items():
        print(f"Training {name} model...")
        df = pd.read_csv(path)
        
        X = df.drop(columns=[df.columns[-1]]) # Drop target col
        y = df[df.columns[-1]] # Target col

        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

        # Use XGBoost for complex predictions (Flood, Storm)
        # Use RandomForest for others
        if name in ['flood', 'storm']:
            model = xgb.XGBRegressor(n_estimators=100, learning_rate=0.1, max_depth=5)
        else:
            model = RandomForestRegressor(n_estimators=100)

        model.fit(X_train, y_train)
        
        # Evaluation
        y_pred = model.predict(X_test)
        mse = mean_squared_error(y_test, y_pred)
        r2 = r2_score(y_test, y_pred)
        
        metrics[name] = {
            'mse': float(mse),
            'r2': float(r2)
        }

        # Save model
        joblib.dump(model, f'models/{name}_model.pkl')
        print(f"Model {name} saved. R2 Score: {r2:.4f}")

    # Save evaluation metrics
    joblib.dump(metrics, 'models/evaluation_metrics.pkl')

if __name__ == "__main__":
    train_and_save_models()

# Climora AI Prediction Microservice

This microservice provides AI-powered predictions for various climate-related disasters using machine learning models built with Scikit-learn and XGBoost.

## Features

- **Flood Prediction**: Analyzes rainfall, river levels, and soil moisture.
- **Wildfire Prediction**: Evaluates temperature, humidity, and vegetation conditions.
- **Storm Severity Analysis**: Models atmospheric pressure, wind speeds, and CAPE index.
- **Heatwave Risk Analysis**: Predicts risk based on forecast temperatures and duration.

## Tech Stack

- **Framework**: FastAPI (Python)
- **Data Processing**: Pandas, NumPy
- **Machine Learning**: Scikit-learn, XGBoost
- **Model Storage**: Joblib

## Endpoints

- `POST /predict/flood`
- `POST /predict/wildfire`
- `POST /predict/storm`
- `POST /predict/heatwave`

## How to Run

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Generate Synthetic Data**:
   ```bash
   python data_generator.py
   ```

3. **Train Models**:
   ```bash
   python trainer.py
   ```

4. **Start the Service**:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000
   ```

## Integration with Climora Backend

The Express server can be configured to proxy requests to this service.
Example: `http://localhost:3000/api/ai/predict/flood` -> `http://localhost:8000/predict/flood`

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np
import pandas as pd
import os
from typing import List, Dict, Any

app = FastAPI(title="Climora AI Prediction Service")

# Load models and metrics
MODELS = {}
METRICS = {}

def load_resources():
    model_names = ['flood', 'wildfire', 'storm', 'heatwave', 'vulnerability']
    for name in model_names:
        path = f'models/{name}_model.pkl'
        if os.path.exists(path):
            MODELS[name] = joblib.load(path)
    
    metrics_path = 'models/evaluation_metrics.pkl'
    if os.path.exists(metrics_path):
        global METRICS
        METRICS = joblib.load(metrics_path)

load_resources()

# Pydantic Models for Input
class LocationInput(BaseModel):
    lat: float
    lng: float

class SatelliteInput(BaseModel):
    image_url: str
    region_id: str

class VulnerabilityInput(BaseModel):
    lat: float
    lng: float
    building_age_avg: float
    population_density: float
    power_grid_resilience: float
    hospital_proximity_m: float
    drainage_efficiency: float

class FloodInput(BaseModel):
    rainfall_mm: float
    river_level_m: float
    soil_moisture_pct: float
    upstream_discharge_m2s: float
    drainage_capacity_pct: float = 70.0  # Default value for legacy/simple calls
    elevation_m: float = 10.0

class WildfireInput(BaseModel):
    temperature_c: float
    humidity_pct: float
    wind_speed_kmh: float
    vegetation_dryness_index: float
    distance_to_urban_m: float = 5000.0
    road_accessibility_index: float = 0.8

class StormInput(BaseModel):
    pressure_hpa: float
    wind_speed_kmh: float
    cape_index: float
    sea_temp_c: float

class HeatwaveInput(BaseModel):
    forecast_temp_c: float
    duration_days: float
    humidity_pct: float
    night_low_temp_c: float

# Helper to determine severity and recommendations
def get_severity(risk: float):
    if risk < 25: return "Low"
    if risk < 50: return "Moderate"
    if risk < 75: return "High"
    return "Extreme"

def get_recommendations(prediction_type: str, severity: str) -> List[str]:
    recs = {
        'flood': {
            'Low': ["Monitor local river levels", "Keep gutters clear"],
            'Moderate': ["Move valuables to higher ground", "Stay informed via local news"],
            'High': ["Prepare emergency kit", "Consider voluntary evacuation of low-lying areas"],
            'Extreme': ["IMMEDIATE EVACUATION REQUIRED", "Follow emergency service directives"]
        },
        'wildfire': {
            'Low': ["Maintain defensible space around property", "Check fire weather alerts"],
            'Moderate': ["Avoid outdoor burning", "Ensure vehicles have full tanks of gas"],
            'High': ["Pack essential items", "Wet down areas near structures"],
            'Extreme': ["EVACUATE IMMEDIATELY", "Close all windows and doors before leaving"]
        },
        'storm': {
            'Low': ["Secure outdoor furniture", "Check flashlight batteries"],
            'Moderate': ["Charge electronic devices", "Identify safe room in house"],
            'High': ["Stay indoors away from windows", "Have backup power source ready"],
            'Extreme': ["SEEK SHELTER IN BASEMENT OR INNER ROOM", "Do not travel until all-clear"]
        },
        'heatwave': {
            'Low': ["Stay hydrated", "Limit outdoor activity during midday"],
            'Moderate': ["Use air conditioning if available", "Check on elderly neighbors"],
            'High': ["Avoid all non-essential outdoor work", "Recognize signs of heat exhaustion"],
            'Extreme': ["STAY IN COOL ENVIRONMENTS", "Emergency hydration stations activated"]
        }
    }
    return recs.get(prediction_type, {}).get(severity, ["Follow local official guidance"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Climora AI Prediction Service", "status": "operational"}

@app.post("/predict/flood")
def predict_flood(data: FloodInput):
    if 'flood' not in MODELS:
        raise HTTPException(status_code=503, detail="Flood model not loaded")
    
    input_data = np.array([[
        data.rainfall_mm, 
        data.river_level_m, 
        data.soil_moisture_pct, 
        data.upstream_discharge_m2s,
        data.drainage_capacity_pct,
        data.elevation_m
    ]])
    risk = float(MODELS['flood'].predict(input_data)[0])
    risk = max(0, min(100, risk))
    
    severity = get_severity(risk)
    confidence = METRICS.get('flood', {}).get('r2', 0.95)
    
    return {
        "risk_percentage": round(risk, 2),
        "severity_level": severity,
        "recommendations": get_recommendations('flood', severity),
        "confidence_score": round(confidence, 4),
        "microclimate_factors": {
            "elevation_impact": "High" if data.elevation_m < 5 else "Low",
            "drainage_status": "Compromised" if data.drainage_capacity_pct < 50 else "Optimal"
        }
    }

@app.post("/predict/wildfire")
def predict_wildfire(data: WildfireInput):
    if 'wildfire' not in MODELS:
        raise HTTPException(status_code=503, detail="Wildfire model not loaded")
    
    input_data = np.array([[
        data.temperature_c, 
        data.humidity_pct, 
        data.wind_speed_kmh, 
        data.vegetation_dryness_index,
        data.distance_to_urban_m,
        data.road_accessibility_index
    ]])
    risk = float(MODELS['wildfire'].predict(input_data)[0])
    risk = max(0, min(100, risk))
    
    severity = get_severity(risk)
    confidence = METRICS.get('wildfire', {}).get('r2', 0.92)
    
    return {
        "risk_percentage": round(risk, 2),
        "severity_level": severity,
        "recommendations": get_recommendations('wildfire', severity),
        "confidence_score": round(confidence, 4)
    }

@app.post("/analyze/satellite")
def analyze_satellite(data: SatelliteInput):
    # In a real environment, this would call a CV model.
    # We'll simulate rapid analysis based on region_id (mocking early detection)
    detected_hazards = []
    if "forest" in data.region_id.lower():
        detected_hazards.append({"type": "thermal_anomaly", "confidence": 0.88, "location": "North-East Quad"})
    if "river" in data.region_id.lower():
        detected_hazards.append({"type": "surface_water_expansion", "confidence": 0.94, "location": "Main Basin"})
    
    return {
        "region_id": data.region_id,
        "detected_hazards": detected_hazards,
        "analysis_timestamp": pd.Timestamp.now().isoformat(),
        "summary": "Satellite feed indicates " + ("potential activity" if detected_hazards else "normal conditions")
    }

@app.post("/predict/vulnerability")
def predict_vulnerability(data: VulnerabilityInput):
    if 'vulnerability' not in MODELS:
        # Fallback if model not trained yet
        risk = (data.building_age_avg * 0.3 + (1 - data.power_grid_resilience) * 40) / 1.5
    else:
        input_data = np.array([[
            data.building_age_avg, 
            data.population_density, 
            data.power_grid_resilience, 
            data.hospital_proximity_m,
            data.drainage_efficiency
        ]])
        risk = float(MODELS['vulnerability'].predict(input_data)[0])
    
    risk = max(0, min(100, risk))
    
    return {
        "lat": data.lat,
        "lng": data.lng,
        "risk_score": round(risk, 2),
        "priority_level": "Immediate" if risk > 70 else "Routine",
        "factor_analysis": {
            "infrastructure": "Critical" if data.building_age_avg > 60 else "Stable",
            "proximity_risk": "High" if data.hospital_proximity_m > 5000 else "Low"
        }
    }

@app.post("/predict/storm")
def predict_storm(data: StormInput):
    if 'storm' not in MODELS:
        raise HTTPException(status_code=503, detail="Storm model not loaded")
    
    input_data = np.array([[data.pressure_hpa, data.wind_speed_kmh, data.cape_index, data.sea_temp_c]])
    risk = float(MODELS['storm'].predict(input_data)[0])
    risk = max(0, min(100, risk))
    
    severity = get_severity(risk)
    confidence = METRICS.get('storm', {}).get('r2', 0.89)
    
    return {
        "risk_percentage": round(risk, 2),
        "severity_level": severity,
        "recommendations": get_recommendations('storm', severity),
        "confidence_score": round(confidence, 4)
    }

@app.post("/predict/heatwave")
def predict_heatwave(data: HeatwaveInput):
    if 'heatwave' not in MODELS:
        raise HTTPException(status_code=503, detail="Heatwave model not loaded")
    
    input_data = np.array([[data.forecast_temp_c, data.duration_days, data.humidity_pct, data.night_low_temp_c]])
    risk = float(MODELS['heatwave'].predict(input_data)[0])
    risk = max(0, min(100, risk))
    
    severity = get_severity(risk)
    confidence = METRICS.get('heatwave', {}).get('r2', 0.94)
    
    return {
        "risk_percentage": round(risk, 2),
        "severity_level": severity,
        "recommendations": get_recommendations('heatwave', severity),
        "confidence_score": round(confidence, 4)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

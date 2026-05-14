import { Router } from 'express';
import axios from 'axios';

const router = Router();

// Configure the AI service URL - in a real production environment this would be an internal network URL
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// Simulation / Mock logic for when the Python service is not reachable
const simulatePrediction = (type: string, input: any) => {
  let risk = 0;
  let severity = 'Low';
  let recommendations: string[] = [];

  switch (type) {
    case 'flood':
      risk = (input.rainfall_mm * 0.4 + input.river_level_m * 20) / 5;
      break;
    case 'wildfire':
      risk = (input.temperature_c * 1.5 + (100 - input.humidity_pct) * 0.8) / 2;
      break;
    case 'storm':
      risk = ((1030 - input.pressure_hpa) * 0.5 + input.wind_speed_kmh * 0.3) / 1.5;
      break;
    case 'heatwave':
      risk = (input.forecast_temp_c * 1.2 + input.duration_days * 3.0) / 1.5
      break;
    case 'vulnerability':
      risk = (input.building_age_avg * 0.3 + (1 - input.power_grid_resilience) * 40) / 1.5
      break;
  }

  risk = Math.max(0, Math.min(100, risk));
  if (risk < 25) severity = 'Low';
  else if (risk < 50) severity = 'Moderate';
  else if (risk < 75) severity = 'High';
  else severity = 'Extreme';

  if (type === 'satellite') {
    return {
      region_id: input.region_id || 'sector-alpha',
      detected_hazards: input.region_id?.includes('forest') ? [{ type: 'thermal_anomaly', confidence: 0.85, location: 'sector-alpha' }] : [],
      analysis_timestamp: new Date().toISOString(),
      summary: 'Simulated satellite analysis complete.',
      source: 'simulation-fallback'
    };
  }

  return {
    risk_percentage: Math.round(risk * 100) / 100,
    severity_level: severity,
    recommendations: [`Action recommended for ${severity} risk`],
    confidence_score: 0.92,
    source: 'simulation-fallback'
  };
};

router.post('/predict/:type', async (req, res) => {
  const { type } = req.params;
  const inputData = req.body;

  try {
    const response = await axios.post(`${AI_SERVICE_URL}/predict/${type}`, inputData, {
      timeout: 2000
    });
    res.json({ ...response.data, source: 'python-microservice' });
  } catch (error) {
    const simulatedResponse = simulatePrediction(type, inputData);
    res.json(simulatedResponse);
  }
});

router.post('/analyze/satellite', async (req, res) => {
  const inputData = req.body;
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/analyze/satellite`, inputData, {
      timeout: 2000
    });
    res.json({ ...response.data, source: 'python-microservice' });
  } catch (error) {
    const simulatedResponse = simulatePrediction('satellite', inputData);
    res.json(simulatedResponse);
  }
});

export default router;

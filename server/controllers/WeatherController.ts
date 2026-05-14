import { Request, Response } from 'express';
import axios from 'axios';
import NodeCache from 'node-cache';

// Cache weather data for 30 minutes
const weatherCache = new NodeCache({ stdTTL: 1800 });

export const getWeatherData = async (req: Request, res: Response) => {
  try {
    const { lat, lng } = req.query;
    
    if (!lat || !lng) {
      return res.status(400).json({ error: 'Latitude and Longitude are required' });
    }

    const cacheKey = `weather_${lat}_${lng}`;
    const cachedData = weatherCache.get(cacheKey);
    
    if (cachedData) {
      return res.json(cachedData);
    }

    // In a real app, use OpenWeatherMap or similar
    // For this demo, let's return some realistic-looking data
    const mockWeather = {
      temp: 24 + Math.random() * 5,
      humidity: 60 + Math.random() * 20,
      condition: "Partly Cloudy",
      windSpeed: 12 + Math.random() * 10,
      uvIndex: 6,
      forecast: [
        { day: "Today", temp: 28, condition: "Sunny" },
        { day: "Tomorrow", temp: 26, condition: "Cloudy" },
        { day: "Thursday", temp: 22, condition: "Thunderstorm" }
      ],
      timestamp: new Date().toISOString()
    };

    weatherCache.set(cacheKey, mockWeather);
    res.json(mockWeather);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
};

export const getAIPredictions = async (req: Request, res: Response) => {
  try {
    // This would ideally call a Gemini service
    // For now, returning structured risk assessment
    const risks = [
      { type: "Flood", risk: "Low", probability: 0.15, trend: "Rising" },
      { type: "Heatwave", risk: "High", probability: 0.82, trend: "Stable" },
      { type: "Wildfire", risk: "Medium", probability: 0.45, trend: "Rising" }
    ];
    
    res.json({
      summary: "AI analysis suggests a high risk of heatwaves in the next 72 hours due to an approaching atmospheric pressure pulse.",
      risks,
      confidence: 0.92,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'AI Prediction service unavailable' });
  }
};

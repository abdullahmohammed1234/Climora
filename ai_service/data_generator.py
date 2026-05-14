import pandas as pd
import numpy as np
import os

def generate_synthetic_data():
    if not os.path.exists('data'):
        os.makedirs('data')
    
    # 1. Flood Data
    # Features: rainfall_mm, river_level_m, soil_moisture_pct, upstream_discharge_m3s, drainage_capacity_pct, elevation_m
    flood_data = pd.DataFrame({
        'rainfall_mm': np.random.uniform(0, 500, 1000),
        'river_level_m': np.random.uniform(0, 15, 1000),
        'soil_moisture_pct': np.random.uniform(0, 100, 1000),
        'upstream_discharge_m2s': np.random.uniform(0, 1000, 1000),
        'drainage_capacity_pct': np.random.uniform(20, 100, 1000),
        'elevation_m': np.random.uniform(-5, 200, 1000)
    })
    flood_data['risk_percentage'] = (
        flood_data['rainfall_mm'] * 0.3 + 
        flood_data['river_level_m'] * 15 + 
        flood_data['soil_moisture_pct'] * 0.15 +
        flood_data['upstream_discharge_m2s'] * 0.04 +
        (100 - flood_data['drainage_capacity_pct']) * 0.5 +
        (200 - flood_data['elevation_m']) * 0.1
    ) / 6
    flood_data['risk_percentage'] = flood_data['risk_percentage'].clip(0, 100)
    flood_data.to_csv('data/flood_data.csv', index=False)

    # 2. Wildfire Data
    # Features: temperature_c, humidity_pct, wind_speed_kmh, vegetation_dryness_index, distance_to_urban_m, road_accessibility_index
    wildfire_data = pd.DataFrame({
        'temperature_c': np.random.uniform(10, 50, 1000),
        'humidity_pct': np.random.uniform(5, 100, 1000),
        'wind_speed_kmh': np.random.uniform(0, 100, 1000),
        'vegetation_dryness_index': np.random.uniform(0, 10, 1000),
        'distance_to_urban_m': np.random.uniform(100, 10000, 1000),
        'road_accessibility_index': np.random.uniform(0, 1, 1000)
    })
    wildfire_data['risk_percentage'] = (
        wildfire_data['temperature_c'] * 1.2 + 
        (100 - wildfire_data['humidity_pct']) * 0.6 + 
        wildfire_data['wind_speed_kmh'] * 0.4 +
        wildfire_data['vegetation_dryness_index'] * 8 +
        (10000 - wildfire_data['distance_to_urban_m']) * 0.001
    ) / 3
    wildfire_data['risk_percentage'] = wildfire_data['risk_percentage'].clip(0, 100)
    wildfire_data.to_csv('data/wildfire_data.csv', index=False)

    # 3. Storm Data
    # Features: pressure_hpa, wind_speed_kmh, cape_index, sea_temp_c, coastal_proximity_km
    storm_data = pd.DataFrame({
        'pressure_hpa': np.random.uniform(940, 1030, 1000),
        'wind_speed_kmh': np.random.uniform(0, 250, 1000),
        'cape_index': np.random.uniform(0, 4000, 1000),
        'sea_temp_c': np.random.uniform(15, 35, 1000),
        'coastal_proximity_km': np.random.uniform(0, 500, 1000)
    })
    storm_data['severity_score'] = (
        (1030 - storm_data['pressure_hpa']) * 0.4 + 
        storm_data['wind_speed_kmh'] * 0.25 + 
        storm_data['cape_index'] * 0.008 +
        storm_data['sea_temp_c'] * 0.8 +
        (500 - storm_data['coastal_proximity_km']) * 0.05
    ) / 2
    storm_data['severity_score'] = storm_data['severity_score'].clip(0, 100)
    storm_data.to_csv('data/storm_data.csv', index=False)

    # 4. Heatwave Data
    # Features: forecast_temp_c, duration_days, humidity_pct, night_low_temp_c, albedo_index, green_space_pct
    heatwave_data = pd.DataFrame({
        'forecast_temp_c': np.random.uniform(25, 55, 1000),
        'duration_days': np.random.uniform(1, 14, 1000),
        'humidity_pct': np.random.uniform(0, 100, 1000),
        'night_low_temp_c': np.random.uniform(15, 35, 1000),
        'albedo_index': np.random.uniform(0.1, 0.9, 1000),
        'green_space_pct': np.random.uniform(0, 60, 1000)
    })
    heatwave_data['risk_percentage'] = (
        heatwave_data['forecast_temp_c'] * 1.0 + 
        heatwave_data['duration_days'] * 2.5 + 
        heatwave_data['humidity_pct'] * 0.15 +
        heatwave_data['night_low_temp_c'] * 0.7 +
        (1 - heatwave_data['albedo_index']) * 10 +
        (60 - heatwave_data['green_space_pct']) * 0.2
    ) / 1.5
    heatwave_data['risk_percentage'] = heatwave_data['risk_percentage'].clip(0, 100)
    heatwave_data.to_csv('data/heatwave_data.csv', index=False)

    # 5. Infrastructure Vulnerability Data
    # Features: building_age_avg, population_density, power_grid_resilience, hospital_proximity_m, drainage_efficiency
    vuln_data = pd.DataFrame({
        'building_age_avg': np.random.uniform(0, 100, 1000),
        'population_density': np.random.uniform(100, 50000, 1000),
        'power_grid_resilience': np.random.uniform(0, 1, 1000),
        'hospital_proximity_m': np.random.uniform(100, 20000, 1000),
        'drainage_efficiency': np.random.uniform(0, 1, 1000)
    })
    vuln_data['risk_score'] = (
        vuln_data['building_age_avg'] * 0.3 + 
        vuln_data['population_density'] * 0.001 + 
        (1 - vuln_data['power_grid_resilience']) * 40 +
        vuln_data['hospital_proximity_m'] * 0.002 +
        (1 - vuln_data['drainage_efficiency']) * 30
    ) / 2
    vuln_data['risk_score'] = vuln_data['risk_score'].clip(0, 100)
    vuln_data.to_csv('data/vulnerability_data.csv', index=False)

    print("Synthetic data generated in /data directory.")

if __name__ == "__main__":
    generate_synthetic_data()

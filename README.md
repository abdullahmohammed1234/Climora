# 🌪️ Climora: Advanced Climate Intelligence Platform

![Climora Logo](./public/climora-logo.svg)

> **Climora** is an advanced AI-powered climate intelligence platform featuring hyper-local microclimate modeling, satellite imagery analysis, and vulnerability heatmaps for proactive disaster response.

---

## 🗺️ Overview

Climora is designed to be the "Mission Control" for climate resilience. It bridges the gap between massive climate datasets and actionable local insights. By combining satellite data, ground-level sensors (simulated), and predictive AI models, Climora provides individuals, communities, and first responders with the tools needed to navigate an increasingly volatile environment.

- **For Individuals**: Personalized weather insights, carbon tracking, and educational drills.
- **For Communities**: Incident reporting and vulnerability heatmaps.
- **For Responders**: SOS monitoring, resource allocation, and a dedicated responder dashboard.

---

## 🌎 Why Climora Matters

Climate disasters are increasing in frequency and intensity worldwide.
Millions of people still lack access to intelligent, localized, and reliable emergency systems.

Climora was built to bridge that gap using AI-powered forecasting, offline-first emergency infrastructure, and real-time community coordination.

---

## 🏗️ Architecture

Climora uses a modern, multi-layered architecture designed for high availability and offline resilience:

1.  **Frontend (React SPA)**: A high-performance dashboard styled with Tailwind CSS and animated with Framer Motion. Uses Vite for lightning-fast builds.
2.  **Mission Control Backend (Node.js/Express)**: Orchestrates data flow, manages authentication (JWT), and handles PWA functionality (Web Push).
3.  **AI Microservice (Python/FastAPI)**: Specialized service for machine learning models (XGBoost/Scikit-learn) predicting floods, wildfires, and storms.
4.  **Data Layer**: MongoDB for flexible climate data storage and user management.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **State & Routing**: React Router 7, Context API
- **Styling**: Tailwind CSS
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Visualizations**: [Three.js](https://threejs.org/) (Globe), [Leaflet](https://leafletjs.com/) (Maps), [Recharts](https://recharts.org/) (Data)
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **Framework**: Express
- **Database**: MongoDB (via Mongoose)
- **Auth**: JWT, Bcryptjs
- **Real-time**: Web Push Notifications

### AI Prediction Service
- **Language**: Python 3.x
- **API**: FastAPI
- **ML Libraries**: Scikit-learn, XGBoost, Pandas, NumPy

---

## ✨ Key Features

- **Hyper-Local Dashboard**: Real-time microclimate monitoring and satellite-based radar maps.
- **AI Predictions**: Predictive risk analysis for floods, wildfires, storms, and heatwaves.
- **Emergency Mission Control (SOS)**: One-tap SOS signaling with terminal state locking for emergency events.
- **First Responder Portal**: Real-time incident tracking and resource management.
- **Augmented Reality (AR) Shelter Finder**: Use your device's camera to find the nearest safe zones.
- **Offline Resilience**: PWA with advanced caching and satellite mesh simulation for connectivity-scarce environments.
- **Carbon Tracker**: Monitor individual and community footprint with D3-powered visualizations.
- **Education & Drills**: Interactive climate education library and emergency preparedness drills.

---

## 🚀 Installation & Setup

### 1. Prerequisites
- **Node.js** (v18+)
- **Python** (3.9+)
- **MongoDB** (Local or Atlas URI)
- **Environment Variables**: Create a `.env` file based on `.env.example`.

### 2. Backend & Frontend (Root)
```bash
# Install dependencies
npm install

# Run development server (Vite + Express)
npm run dev
```

### 3. AI Service (Python)
```bash
cd ai_service
pip install -r requirements.txt

# Generate initial training data & train models
python data_generator.py
python trainer.py

# Start the AI service
python main.py
```

### 4. Environment Configuration
Required variables in `.env`:
- `MONGODB_URI`: Your MongoDB connection string.
- `GEMINI_API_KEY`: For AI Chat and Insights features.
- `JWT_SECRET`: For secure authentication.

---

## 🔮 Future of Climora

1.  **Sovereign Satellite Mesh**: Fully integrated satellite communication simulation for total connectivity.
2.  **IoT Integration**: Direct API connectors for consumer and industrial weather sensors.
3.  **Global Vulnerability Index**: A blockchain-verified ledger of global climate risks.
4.  **Digital Twin Simulations**: Use Gemini AI to run "what-if" disaster scenarios on city-scale digital twins.

---

## 📄 License
This project is licensed under the Apache-2.0 License - see the `LICENSE` file (if available) for details.

---
*Built with ❤️ for a more resilient future.*

# Climora Backend Architecture

This directory contains the professional REST API architecture for Climora Mission Control.

## Folder Structure

- **controllers/**: Business logic for each domain (Auth, Alerts, SOS, Weather, etc.)
- **middleware/**: Custom Express middleware
  - `auth.ts`: JWT authentication and user injection
  - `isAdmin.ts`: Authorization for administrative routes
  - `rateLimiter.ts`: API protection and DDoS prevention
- **models/**: Mongoose schemas and TypeScript interfaces for MongoDB
- **routes/**: Domain-specific route definitions
- **services/**: (Optional) External integration logic (e.g., Gemini, Weather APIs)
- **utils/**: Shared utility functions

## API Endpoints

### Authentication
- `POST /api/auth/register`: Create a new account
- `POST /api/auth/login`: Authenticate and receive JWT
- `GET /api/auth/me`: Verifies token and returns user profile

### Alerts & Community Reports
- `GET /api/alerts`: List disaster alerts (filtered by type/severity)
- `POST /api/alerts`: Report a new emergency (Community Reporting)
- `PATCH /api/alerts/:id/verify`: Admin verification of community reports

### Emergency & SOS
- `POST /api/sos`: Submit a critical SOS request
- `GET /api/sos`: View SOS history (Admin/Responder only see all)
- `PATCH /api/sos/:id/status`: Update rescue status

### Tactical Intelligence
- `GET /api/weather/current`: Real-time weather data (Cache-enabled)
- `GET /api/weather/predictions`: AI-driven risk assessment

### Logistics
- `GET /api/shelters`: List nearby relief centers
- `PATCH /api/shelters/:id/capacity`: Update live occupancy data

## Design Features
- **JWT Authentication**: Secure stateless sessions.
- **Rate Limiting**: Throttling on sensitive endpoints.
- **RESTful Design**: Standard HTTP methods and status codes.
- **Type Safety**: Full TypeScript support for models and requests.
- **Caching**: 30-minute TTL for weather data to optimize performance.

# Climora Database Design (MongoDB)

This document outlines the MongoDB schema design for **Climora**, a climate resilience and disaster response platform.

## 1. Core Principles
- **Geospatial First**: All location data uses GeoJSON `Point` format (`[longitude, latitude]`) with `2dsphere` indexes for high-performance proximity queries.
- **Scalability**: Designed with sharding in mind. Large collections (WeatherData, Alerts) use location and time-based compound indexes.
- **Relational Integrity**: Uses Mongoose `ref` for logical relationships while maintaining high performance through strategic indexing.

---

## 2. Collections & Schema Details

### Users
Stores user profiles, roles, and preferences.
- **Relationships**: 
  - `one-to-many` with `CommunityReport`
  - `one-to-many` with `Notification`
- **Indexing**: 
  - Unique index on `email`.
  - `2dsphere` on `lastKnownLocation` for location-based alert targeting.
- **Scalability**: Can be sharded by `role` or `region`.

### Alerts
Official disaster alerts (Flood, Storm, etc.).
- **Relationships**:
  - `reportedBy` (User) - if community-sourced.
  - `verifiedBy` (User/Admin).
- **Indexing**:
  - `2dsphere` on `location`.
  - TTL index or `expiresAt` index for cleaning up old alerts.
  - Compound index `{ severity: 1, expiresAt: 1 }`.

### WeatherData
Historical and real-time weather metrics.
- **Indexing**:
  - `2dsphere` on `location`.
  - `timestamp: -1` for latest data retrieval.
- **Scalability**: High-write collection. Sharding key: `{ location: "hashed", timestamp: 1 }`.

### CommunityReports
User-submitted reports (crowdsourced intel).
- **Relationships**:
  - `reporter` (User).
  - `voters` (Users) for credibility scoring.
- **Indexing**:
  - `2dsphere` on `location`.
  - `status` for filtering (pending vs verified).

### SOSRequests
Critical emergency requests.
- **Relationships**:
  - `user` (User/Victim).
  - `assignedResponder` (User/Responder).
- **Indexing**:
  - `2dsphere` on `location` (allowing responders to find nearest victims).
  - `status` and `priority` for triage queues.

### Shelters
Database of safe havens.
- **Indexing**:
  - `2dsphere` on `location`.
  - `isOpen` for availability filtering.

### Predictions
AI-driven climate risk forecasts.
- **Indexing**:
  - `predictedTime` for future-dated filtering.
  - `2dsphere` on `location`.

### Notifications
User inbox for alerts and updates.
- **Indexing**:
  - Compound index `{ user: 1, isRead: 1, timestamp: -1 }` for efficient inbox rendering.

---

## 3. Geospatial Queries
Climora leverages MongoDB's `$near`, `$geoWithin`, and `$geoIntersects` operators.

**Example: Find alerts within 50km of a user**
```javascript
db.alerts.find({
  location: {
    $near: {
      $geometry: { type: "Point", coordinates: [lng, lat] },
      $maxDistance: 50000 // meters
    }
  }
})
```

---

## 4. Scalability & Sharding Strategy
For a global climate app, we recommend the following sharding strategy:

1. **WeatherData**: Shard by `location` (hashed) or a combination of `country` and `timestamp`. This collection grows the fastest.
2. **Alerts & Predictions**: Shard by `region` or `location`.
3. **Users**: Shard by `userId` or `region` to ensure data locality.

## 5. Performance Optimization
- **Lean Queries**: Use `.lean()` in Mongoose for read-heavy operations to avoid full document overhead.
- **Capped Collections**: Consider for transient system logs if needed (current design uses standard collections for durability).
- **Projections**: Always project only necessary fields (e.g., in map views, only fetch `location` and `type`).

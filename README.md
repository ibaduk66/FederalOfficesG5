# Islamabad Federal Ministries Web GIS

Dynamic Web GIS for assignment No. 23: Federal government ministries and departments in G-5, Islamabad.

## Technologies

- Leaflet and OpenStreetMap
- HTML, CSS and JavaScript
- Node.js and Express
- PostgreSQL and PostGIS

## Run locally

```bash
npm install
copy .env.example .env
npm start
```

Open `http://localhost:3000`.

## PostgreSQL/PostGIS setup

Create a database, update `.env`, then run:

```bash
psql -d webgis_assignment -f database/schema.sql
psql -d webgis_assignment -f database/seed.sql
```

If PostgreSQL is not available, the application automatically serves the included seed data as a fallback.

## Dataset verification

See `dataset-verification.csv` for coordinate-source status. The dataset was cross-checked
against OpenStreetMap/Nominatim and official government domains. Several exact building
coordinates are confirmed; records that could not be resolved to exact named map features
are clearly marked as address-level assignments rather than presented as verified POIs.

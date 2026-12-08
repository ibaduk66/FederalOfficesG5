CREATE EXTENSION IF NOT EXISTS postgis;

DROP TABLE IF EXISTS federal_departments;

CREATE TABLE federal_departments (
  id SERIAL PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  category VARCHAR(100) NOT NULL,
  address VARCHAR(255) NOT NULL,
  sector VARCHAR(20) NOT NULL DEFAULT 'G-5',
  phone VARCHAR(50),
  website VARCHAR(255),
  description TEXT,
  geom geography(Point, 4326) NOT NULL
);

CREATE INDEX federal_departments_geom_idx
  ON federal_departments USING GIST (geom);

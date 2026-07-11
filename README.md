# Buildable Land Analysis

## Overview

This project is a full-stack web application that analyzes land parcels and determines buildable land based on wetland exclusions.

The application consists of:

- FastAPI Backend
- React + TypeScript Frontend
- GeoPandas for GIS processing
- Leaflet for interactive mapping

---

## Features

- Display land parcel on an interactive map
- Display wetlands on the map
- Calculate parcel area
- Calculate excluded wetland area
- Calculate buildable area
- Display buildable percentage
- REST API endpoints for parcel and analysis data

---

## Backend

FastAPI provides the following endpoints:

GET /

GET /parcel/{id}

GET /parcels

GET /wetlands

GET /wetlands/geojson

GET /analyze/{id}

---

## Frontend

React + Leaflet provides:

- Interactive OpenStreetMap
- Parcel visualization
- Wetland visualization
- Analysis summary panel

---

## Technologies

Backend

- FastAPI
- GeoPandas
- Shapely
- Pyogrio

Frontend

- React
- TypeScript
- React Leaflet
- Axios

---

## Installation

Backend

```bash
pip install -r requirements.txt

uvicorn backend.app.main:app
```

Frontend

```bash
cd frontend

npm install

npm run dev
```

---
Place the Texas wetlands geodatabase (TX_geodatabase_wetlands.gdb) in this folder before running the application.
## Author

Tinu James
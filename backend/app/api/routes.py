from fastapi import APIRouter
from fastapi.responses import JSONResponse
from backend.app.services.wetland_service import load_wetlands
from backend.app.services.land_service import (
    load_parcels,
    analyze_parcel,
)
import json
router = APIRouter()


@router.get("/parcels")
def get_parcels():

    gdf = load_parcels()

    return {
        "total_parcels": len(gdf),
        "columns": list(gdf.columns),
        "crs": str(gdf.crs)
    }


@router.get("/analyze/{parcel_id}")
def analyze(parcel_id: int):

    return analyze_parcel(parcel_id)

@router.get("/wetlands")
def wetlands():

    gdf = load_wetlands()

    if gdf is None:
        return {"status": "Wetlands not downloaded"}

    return {
        "total_features": len(gdf),
        "columns": list(gdf.columns),
        "crs": str(gdf.crs)
    }    


@router.get("/parcel/{parcel_id}")
def get_parcel(parcel_id: int = 0):

    gdf = load_parcels()

    if parcel_id >= len(gdf):
        parcel_id = 0

    parcel = gdf.iloc[[parcel_id]]

    return JSONResponse(
        content=json.loads(parcel.to_json())
    )

@router.get("/wetlands/geojson")
def wetlands_geojson():

    gdf = load_wetlands()

    return JSONResponse(
        content=json.loads(gdf.to_json())
    )
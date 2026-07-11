import geopandas as gpd
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[3]

WETLAND_GDB = (
    BASE_DIR
    / "data"
    / "wetlands"
    / "TX_geodatabase_wetlands.gdb"
)

def load_wetlands():
    print("Reading wetlands...")

    gdf = gpd.read_file(
        WETLAND_GDB,
        layer="TX_Wetlands",
        rows=50
    )

    print("Finished reading!")

    gdf = gdf.to_crs(epsg=4326)

    print("Converted CRS!")

    return gdf
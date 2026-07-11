import { useEffect, useState } from "react";
import axios from "axios";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./App.css";

function ZoomToParcel({ data }: { data: any }) {
  const map = useMap();

  useEffect(() => {
    if (!data) return;

    const layer = L.geoJSON(data);

    if (layer.getBounds().isValid()) {
      map.fitBounds(layer.getBounds(), {
        padding: [30, 30],
      });
    }
  }, [data, map]);

  return null;
}

function App() {
  const [parcel, setParcel] = useState<any>(null);
  const [wetlands, setWetlands] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/parcel/0")
      .then((response) => {
        setParcel(response.data);
      })
      .catch((error) => console.error(error));

    axios
      .get("http://127.0.0.1:8000/wetlands/geojson")
      .then((response) => {
        setWetlands(response.data);
      })
      .catch((error) => console.error(error));

    axios
      .get("http://127.0.0.1:8000/analyze/0")
      .then((response) => {
        setAnalysis(response.data);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="App">
      <h1>Buildable Land Analysis</h1>

      {analysis && (
        <div
          style={{
            background: "#f4f4f4",
            padding: "15px",
            margin: "10px auto",
            borderRadius: "8px",
            width: "350px",
            textAlign: "left",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}
        >
          <p>
            <strong>Parcel ID:</strong> {analysis.parcel_id}
          </p>
          <p>
            <strong>Parcel Area:</strong> {analysis.parcel_area_acres} acres
          </p>
          <p>
            <strong>Excluded Area:</strong> {analysis.excluded_area_acres} acres
          </p>
          <p>
            <strong>Buildable Area:</strong> {analysis.buildable_area_acres} acres
          </p>
          <p>
            <strong>Buildable Percentage:</strong> {analysis.buildable_percent}%
          </p>
        </div>
      )}

      <MapContainer
        center={[30.097, -98.418]}
        zoom={14}
        style={{ height: "80vh", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {wetlands && (
          <GeoJSON
            data={wetlands}
            style={{
              color: "purple",
              weight: 2,
              fillColor: "magenta",
              fillOpacity: 0.3,
            }}
          />
        )}

        {parcel && (
          <>
            <GeoJSON
              data={parcel}
              style={{
                color: "red",
                weight: 5,
                opacity: 1,
                fillColor: "yellow",
                fillOpacity: 0.6,
              }}
            />

            <ZoomToParcel data={parcel} />
          </>
        )}
      </MapContainer>
    </div>
  );
}

export default App;
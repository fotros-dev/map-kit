import { Map } from "../../src";
import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { useRef } from "react";

setWorkerUrl(workerUrl);

export function App() {
  const mapRef = useRef(null);

  return (
    <Map
      styleUrl="https://tiles.openfreemap.org/styles/liberty"
      cordinate={[0, 0]}
      zoom={1}
      ref={mapRef}
    />
  );
}

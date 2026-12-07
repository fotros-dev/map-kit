import { Map, MapType, Marker, useMarker } from "../../src";
import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { useRef } from "react";

setWorkerUrl(workerUrl);

export function App() {
  const mapRefOne = useRef<MapType>(null);

  return (
    <div className="relative h-screen w-screen">
      <Map
        styleUrl="https://tiles.openfreemap.org/styles/liberty"
        cordinate={[0, 0]}
        zoom={0}
        ref={mapRefOne}
        style={{
          height: "100%",
          width: "100%",
          position: "absolute",
          inset: 0,
        }}
      ></Map>
    </div>
  );
}

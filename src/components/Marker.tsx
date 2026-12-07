import { useEffect } from "react";
import { useMap } from "../hooks/useMap";
import { Marker as MaplibreMarker } from "maplibre-gl";

interface MarkerProps {
  cordinate: [number, number];
  color?: string;
  icon?: string;
}

const Marker = ({ cordinate, color = "red" }: MarkerProps) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    const marker = new MaplibreMarker({
      color,
    })
      .setLngLat(cordinate)
      .addTo(map);
    return () => {
      marker.remove();
    };
  }, [map, cordinate, color]);
  return null;
};

export default Marker;

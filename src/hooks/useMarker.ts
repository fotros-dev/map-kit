import { Marker } from "maplibre-gl";
import { useMap } from "./useMap";
import { useEffect, useRef } from "react";

interface MarkerOptions {
  cordinate: [number, number];
}

export const useMarker = <T extends HTMLElement>({
  cordinate,
}: MarkerOptions) => {
  const map = useMap();
  const containerRef = useRef<T>(null);
  useEffect(() => {
    if (!map || !containerRef.current) return;
    const marker = new Marker({ element: containerRef.current })
      .setLngLat(cordinate)
      .addTo(map);
    return () => {
      marker.remove();
    };
  }, [map, cordinate]);

  return { elementRef: containerRef };
};

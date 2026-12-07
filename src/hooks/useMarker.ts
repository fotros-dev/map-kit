import { Marker } from "maplibre-gl";
import { useMap } from "./useMap";
import { useEffect, useRef } from "react";
import type { Cordinate } from "../types/map";

interface MarkerOptions {
  cordinate: Cordinate;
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

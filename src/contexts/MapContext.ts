import type { MapLibreMap } from "maplibre-gl";
import { createContext } from "react";

export interface MapContextType {
    map: MapLibreMap | null;
  }
  
export const MapContext = createContext<MapContextType>({ map: null });
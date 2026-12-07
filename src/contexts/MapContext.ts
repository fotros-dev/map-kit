import type { MapLibreMap } from "maplibre-gl";
import { createContext } from "react";

export type MapContextType = MapLibreMap | null | undefined;

export const MapContext = createContext<MapContextType>(undefined);

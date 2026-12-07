import { MapLibreEvent, Map as MaplibreMap } from "maplibre-gl";
import { useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { MapContext } from "../contexts/MapContext";
import type { Cordinate } from "../types/map";

interface MapProps {
  children?: React.ReactNode;
  styleUrl: string;
  cordinate: Cordinate;
  zoom: number;
  ref?: React.Ref<MaplibreMap | null>;
  style?: React.CSSProperties;
  renderWorldCopies?: boolean;
  className?: string;
  onLoad?: (MapEvent: MapLibreEvent) => void;
}

export const Map: React.FC<MapProps> = ({
  cordinate,
  styleUrl,
  zoom,
  children,
  ref,
  style,
  onLoad,
  className,
  renderWorldCopies = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MaplibreMap>(null);
  const [map, setMap] = useState<MaplibreMap | null>(null);

  useLayoutEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const mapInstance = new MaplibreMap({
      container: containerRef.current,
      style: styleUrl,
      center: cordinate,
      zoom,
      renderWorldCopies,
    });

    mapRef.current = mapInstance;
    setMap(mapInstance);
    mapInstance.on("load", (mapEvent) => onLoad?.(mapEvent));
    return () => {
      mapInstance.remove();
      mapRef.current = null;
      setMap(null);
    };
  }, [styleUrl, cordinate, zoom]);

  useImperativeHandle<MaplibreMap | null, MaplibreMap | null>(
    ref,
    () => mapRef.current,
    [styleUrl, cordinate, zoom],
  );

  return (
    <MapContext.Provider value={map}>
      <div
        ref={containerRef}
        style={
          style ?? {
            height: "100%",
            width: "100%",
            position: "absolute",
            inset: 0,
          }
        }
        className={className}
      />
      {children}
    </MapContext.Provider>
  );
};

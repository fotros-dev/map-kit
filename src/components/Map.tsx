import { Map as MaplibreMap } from "maplibre-gl";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { MapContext } from "../contexts/MapContext";

type Latitude = number;
type Longitude = number;

interface MapProps {
  children?: React.ReactNode;
  styleUrl: string;
  cordinate: [latitude: Latitude, longitude: Longitude];
  zoom: number;
  ref?: React.RefObject<MaplibreMap | null>;
}

export const Map: React.FC<MapProps> = ({
  cordinate,
  styleUrl,
  zoom,
  children,
  ref,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MaplibreMap>(null);
  const [map, setMap] = useState<MaplibreMap | null>(null);

  useImperativeHandle<MaplibreMap | null, MaplibreMap | null>(
    ref,
    () => mapRef.current,
  );

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const mapInstance = new MaplibreMap({
      container: containerRef.current,
      style: styleUrl,
      center: cordinate,
      zoom,
      attributionControl: false,
    });

    mapRef.current = mapInstance;
    setMap(mapInstance);

    return () => {
      mapInstance.remove();
      mapRef.current = null;
      setMap(null);
    };
  }, [styleUrl, cordinate, zoom]);

  return (
    <MapContext.Provider value={{ map }}>
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          inset: 0,
        }}
      />
      {children}
    </MapContext.Provider>
  );
};

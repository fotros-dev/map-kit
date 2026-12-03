import { Map as MaplibreMap } from "maplibre-gl";
import { createContext, useContext, useEffect, useRef, useState } from "react";

interface MapContextType {
  map: MaplibreMap | null;
}

const MapContext = createContext<MapContextType>({ map: null });

type Latetude = number;
type Longitude = number;

interface MapProps {
  children?: React.ReactNode;
  styleUrl: string;
  cordinate: [latitude: Latetude, longitude: Longitude];
  zoom: number;
}

export const Map: React.FC<MapProps> = ({
  cordinate,
  styleUrl,
  zoom,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MaplibreMap>(null);
  const [map, setMap] = useState<MaplibreMap | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const mapInstance = new MaplibreMap({
      container: containerRef.current,
      style: styleUrl,
      center: cordinate,
      zoom,
    });

    mapRef.current = mapInstance;
    setMap(mapInstance);

    return () => {
      mapInstance.remove();
      mapRef.current = null;
      setMap(null);
    };
  }, []);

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

export const useMap = () => useContext(MapContext);

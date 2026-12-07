import { useContext } from "react";
import { MapContext } from "../contexts/MapContext";

export const useMap = () => {
  const map = useContext(MapContext);
  if (map === undefined) {
    throw new Error("Map is not initialized");
  }
  return map;
};

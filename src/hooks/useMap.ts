import { useContext } from "react";
import { MapContext } from "../contexts/MapContext";

export const useMap = () => {
    const { map } = useContext(MapContext);
    if (!map) {
        throw new Error("Map not found");
    }
    return map;
}

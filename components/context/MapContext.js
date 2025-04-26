"use client";
import { createContext, useContext } from "react";

const MapContext = createContext();

export function MapProvider({ children, agents, mapName, mapLineups }) {
    return (
        <MapContext.Provider value={{ agents, mapName, mapLineups }}>
            {children}
        </MapContext.Provider>
    );
}

export const useMap = () => useContext(MapContext);

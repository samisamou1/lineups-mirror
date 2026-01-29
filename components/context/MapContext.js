"use client";
import {createContext, useContext, useMemo, useState} from "react";

const MapContext = createContext(null);

export function MapProvider({ children, agents, map, mapLineups }) {

    const [selectedAgent, setSelectedAgent] = useState(null);

    const value = useMemo(
        () => ({ agents, map, mapLineups, selectedAgent, setSelectedAgent }),
        [agents, map, mapLineups, selectedAgent]
    );

    return (
        <MapContext.Provider value={value}>
            {children}
        </MapContext.Provider>
    );
}

export const useMap = () => useContext(MapContext);

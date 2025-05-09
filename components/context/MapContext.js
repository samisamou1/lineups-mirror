"use client";
import {createContext, useContext, useMemo, useState} from "react";

const MapContext = createContext(null);

export function MapProvider({ children, agents, map, mapLineups, mapSetups }) {

    const [selectedAgent, setSelectedAgent] = useState(null);

    const value = useMemo(
        () => ({ agents, map, mapLineups, mapSetups, selectedAgent, setSelectedAgent }),
        [agents, map, mapLineups, mapSetups, selectedAgent]
    );

    return (
        <MapContext.Provider value={value}>
            {children}
        </MapContext.Provider>
    );
}

export const useMap = () => useContext(MapContext);

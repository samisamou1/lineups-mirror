"use client";
import {createContext, useContext, useMemo, useState} from "react";

const AgentContext = createContext(null);

export function AgentProvider({ children, agent, maps, agentLineups, agentSetups, Lineups }) {

    const [selectedMap, setSelectedMap] = useState(null);

    const value = useMemo(
        () => ({ agent, maps, agentLineups, agentSetups, Lineups, selectedMap, setSelectedMap }),
        [agent, maps, agentLineups, agentSetups, Lineups, selectedMap]
    );

    return (
        <AgentContext.Provider value={value}>
            {children}
        </AgentContext.Provider>
    );
}

export const useAgent = () => useContext(AgentContext);

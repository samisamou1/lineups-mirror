"use client";

import { useState } from "react";
import AgentFilter from "./AgentFilter";
import Lineups from "@/components/Lineups";

export default function AgentPicker({ agents, mapName, mapLineups }) {
    const [selectedAgent, setSelectedAgent] = useState(null);

    return (
        <div className="space-y-4">
            <AgentFilter key={mapName} agents={agents} onSelect={setSelectedAgent} />

            {selectedAgent && (
                <Lineups key={selectedAgent.uuid} agent={selectedAgent} mapName={mapName} mapLineups={mapLineups} />
            )}

        </div>
    );
}

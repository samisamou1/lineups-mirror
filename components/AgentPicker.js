"use client";

import { useState } from "react";
import AgentFilter from "./AgentFilter";
import Lineups from "@/components/Lineups";

export default function AgentPicker({ agents, mapName }) {
    const [selectedAgent, setSelectedAgent] = useState(null);

    return (
        <div className="space-y-4">
            <AgentFilter agents={agents} onSelect={setSelectedAgent} />

            {selectedAgent && (
                <Lineups agent={selectedAgent} mapName={mapName} />
            )}

        </div>
    );
}

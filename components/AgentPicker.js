"use client";

import {Fragment, useState} from "react";
import AgentFilter from "./AgentFilter";
import Lineups from "@/components/Lineups";
import { useMap } from "@/components/context/MapContext";

export default function AgentPicker() {
    const { mapName } = useMap();
    const [selectedAgent, setSelectedAgent] = useState(null);

    return (
        <Fragment>
            <AgentFilter key={mapName} onSelect={setSelectedAgent} />

            {selectedAgent && (
                <Lineups key={selectedAgent.uuid} agent={selectedAgent} />
            )}
        </Fragment>
    );
}

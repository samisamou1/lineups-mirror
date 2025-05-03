"use client";

import React, { Fragment } from "react";
import Hero from "@/components/ui/Hero";
import Notice from "@/components/ui/Notice";
import AgentPicker from "@/components/AgentPicker";
import { MapProvider, useMap } from "@/components/context/MapContext";
import Lineups from "@/components/Lineups";

export default function MapDetail({ map, agents, mapLineups }) {
    if (agents.length === 0) {
        return (
            <Notice type="error">
                Aucune lineup trouvée pour cette map.
            </Notice>
        );
    }

    return (
        <MapProvider
            agents={agents}
            map={map}
            mapLineups={mapLineups}
        >
            <InnerMapDetail />
        </MapProvider>
    );
}
function InnerMapDetail() {
    const { map, selectedAgent } = useMap();

    const title = selectedAgent
        ? `${map.displayName} – ${selectedAgent.displayName}`
        : map.displayName;

    return (
        <Fragment>
            <Hero image={map.premierBackgroundImage} alt={map.displayName}>
                <h1 className="text-white text-5xl font-bold text-center drop-shadow-lg">
                    {title}
                </h1>
            </Hero>

            <main className="px-3 md:px-6 py-6 md:py-8
        min-h-[calc(100vh-60px-56px-144px-32px)]
        sm:min-h-[calc(100vh-60px-56px-192px-32px)]
        md:min-h-[calc(100vh-60px-56px-248px-32px)]"
            >
                <AgentPicker />
                <SelectedAgentLineups />
            </main>
        </Fragment>
    );
}

function SelectedAgentLineups() {
    const { selectedAgent } = useMap();
    if (!selectedAgent) return null;

    // La key garantit le remontage de Lineups à chaque nouvel agent
    return <Lineups key={selectedAgent.uuid} />;
}

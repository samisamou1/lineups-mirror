"use client";

import React, { Fragment } from "react";
import Hero from "@/components/ui/Hero";
import Notice from "@/components/ui/Notice";
import AgentPicker from "@/components/AgentPicker";
import { MapProvider } from "@/components/context/MapContext";

export default function MapDetail({ map, agents, mapLineups }) {
    return (
        <Fragment>
            <Hero image={map.premierBackgroundImage} alt={map.displayName}>
                <h1 className="text-white text-5xl font-bold text-center drop-shadow-lg">
                    {map.displayName}
                </h1>
            </Hero>

            {agents.length !== 0 ? (
                <MapProvider agents={agents} mapName={map.displayName} mapLineups={mapLineups}>
                    <AgentPicker />
                </MapProvider>
            ) : (
                <Notice type="error">
                    Aucune lineup trouvée pour cette map.
                </Notice>
            )}

        </Fragment>
    );
}

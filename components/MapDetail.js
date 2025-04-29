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

            <main className="px-3 md:px-6 py-6 md:py-8 min-h-[calc(100vh-60px-56px-144px-32px)] sm:min-h-[calc(100vh-60px-56px-192px-32px)] md:min-h-[calc(100vh-60px-56px-248px-32px)]">
                {agents.length !== 0 ? (
                    <MapProvider agents={agents} mapName={map.displayName} mapLineups={mapLineups}>
                        <AgentPicker />
                    </MapProvider>
                ) : (
                    <Notice type="error">
                        Aucune lineup trouvée pour cette map.
                    </Notice>
                )}
            </main>

        </Fragment>
    );
}

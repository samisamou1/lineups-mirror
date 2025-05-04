"use client";

import React, { Fragment } from "react";
import Hero from "@/components/ui/Hero";
import Notice from "@/components/ui/Notice";
import AgentPicker from "@/components/AgentPicker";
import { MapProvider, useMap } from "@/components/context/MapContext";
import Lineups from "@/components/Lineups";

import { Tabs, TabList, Tab, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";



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

    const image = selectedAgent
        ? selectedAgent.background
        : map.premierBackgroundImage;
    const alt = selectedAgent
        ? selectedAgent.displayName
        : map.displayName;

    const className = selectedAgent
        ? "relative z-10 inline-block px-4 py-2 bg-black bg-opacity-50 text-white text-5xl font-bold text-center rounded shadow-lg"
        : "text-white text-5xl font-bold text-center drop-shadow-lg";

    const style = selectedAgent
        ? "h-36 sm:h-48 md:h-62 bg-black"
        : "h-36 sm:h-48 md:h-62";

    return (
        <Fragment>
            <Hero
                image={image}
                alt={alt}
                styles={style}
            >
                <h1 className={className}>
                    {map.displayName}
                </h1>
            </Hero>

            <main className="px-3 md:px-6 py-6 md:py-8
                min-h-[calc(100vh-60px-144px-52px)]
                sm:min-h-[calc(100vh-60px-192px-52px)]
                md:min-h-[calc(100vh-60px-248px-52px)]"
            >

                <AgentPicker />
                {selectedAgent && (
                    <Tabs>
                        <TabList className="flex justify-center bg-gradient-to-r from-gray-50 to-gray-100 p-1 rounded-full mb-6 gap-6">
                            {["Lineups", "Setups"].map((label) => (
                                <Tab key={label}
                                     className="px-6 py-2 text-sm font-semibold text-gray-600 rounded-full hover:text-gray-800 transition-colors cursor-pointer"
                                     selectedClassName="bg-white text-blue-600 shadow-md"
                                >
                                    {label}
                                </Tab>
                            ))}
                        </TabList>

                        <TabPanel>
                            <SelectedAgentLineups />
                        </TabPanel>
                        <TabPanel>
                            <SelectedAgentSetups />
                        </TabPanel>
                    </Tabs>

                )}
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

function SelectedAgentSetups() {
    const { selectedAgent, map } = useMap();
    if (!selectedAgent) return null;

    return (
        <div className="space-y-6 mt-10">
            <Notice type="info">
                <span className="font-medium">

            A venir...
                </span>
            </Notice>


        </div>
    );
}
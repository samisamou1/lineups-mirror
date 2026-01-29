"use client";

import React, {Fragment, Suspense} from "react";
import Loader from "@/components/ui/Loader";
import Notice from "@/components/ui/Notice";
import AgentPicker from "@/components/AgentPicker";
import { MapProvider, useMap } from "@/components/context/MapContext";
import Lineups from "@/components/Lineups";

import { Tabs, TabList, Tab, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import PageHeader from "@/components/common/PageHeader";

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
    const { map, mapLineups, selectedAgent, setSelectedAgent } = useMap();

    const {image, alt, title, stylesH1, style} = extracted(selectedAgent, map);

    return (
        <Fragment>
            <PageHeader title={title} image={image} alt={alt} styles={style} stylesH1={stylesH1} />

            <main className="px-3 md:px-6 py-6 md:py-8
                min-h-[calc(100vh-60px-144px-52px)]
                sm:min-h-[calc(100vh-60px-192px-52px)]
                md:min-h-[calc(100vh-60px-248px-52px)]"
            >
                    <AgentPicker type="lineups" />
                    <SelectedAgentLineups />

            </main>
        </Fragment>
    );
}

function SelectedAgentLineups() {
    const { selectedAgent } = useMap();
    if (!selectedAgent) return null;

    // La key garantit le remontage de Lineups à chaque nouvel agent
    return (
        <Suspense fallback={<Loader text="Chargement des lineups..." />}>
            <Lineups key={selectedAgent.uuid} />
        </Suspense>
    );
}

const extracted = (selectedAgent, map) => {
    const image = selectedAgent
        ? selectedAgent.background
        : map.premierBackgroundImage;

    const alt = selectedAgent
        ? selectedAgent.displayName
        : map.displayName;

    const title = selectedAgent
        ? `${selectedAgent.displayName} - ${map.displayName}`
        : map.displayName;

    const stylesH1 = selectedAgent
        ? "relative z-10 inline-block px-4 py-2 bg-black bg-opacity-50 text-white text-5xl font-bold text-center rounded shadow-lg"
        : "text-white text-5xl font-bold text-center drop-shadow-lg";

    const style = selectedAgent
        ? "h-36 sm:h-48 md:h-62 bg-black"
        : "h-36 sm:h-48 md:h-62";
    return {image, alt, title, stylesH1, style};
}
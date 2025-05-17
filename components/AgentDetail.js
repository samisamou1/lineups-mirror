"use client";

import React, {Fragment, Suspense} from "react";
import Loader from "@/components/ui/Loader";
import Notice from "@/components/ui/Notice";
import AgentPicker from "@/components/AgentPicker";
import { MapProvider, useMap } from "@/components/context/MapContext";
import Lineups from "@/components/Lineups";

import { Tabs, TabList, Tab, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Setups from "@/components/Setups";
import PageHeader from "@/components/common/PageHeader";
import {AgentProvider, useAgent} from "@/components/context/AgentContext";
import MapPicker from "@/components/MapPicker";
import Lineups2 from "@/components/Lineups2";
import Setups2 from "@/components/Setups2";

export default function AgentDetail({ agent, maps, agentLineups, agentSetups, Lineups, Setups }) {
    if (maps.length === 0) {
        return (
            <Notice type="error">
                Aucune lineup trouvée pour cet agent.
            </Notice>
        );
    }

    return (
        <AgentProvider
            agent={agent}
            maps={maps}
            agentLineups={agentLineups}
            agentSetups={agentSetups}
            Lineups={Lineups}
            Setups={Setups}
        >
            <InnerAgentDetail />

        </AgentProvider>
    );
}

function InnerAgentDetail() {
    const { agent, agentLineups, agentSetups, selectedMap, setSelectedMap } = useAgent();

    const defaultTabIndex =
        Object.keys(agentLineups).length === 0 && Object.keys(agentSetups).length > 0 ? 1 : 0;

    const {image, alt, title, stylesH1, style} = extracted(selectedMap, agent);

    return (
        <Fragment>
            <PageHeader title={title} image={image} alt={alt} styles={style} stylesH1={stylesH1} />

            <main className="px-3 md:px-6 py-6 md:py-8
                min-h-[calc(100vh-60px-144px-52px)]
                sm:min-h-[calc(100vh-60px-192px-52px)]
                md:min-h-[calc(100vh-60px-248px-52px)]"
            >
                    <Tabs
                        defaultIndex={defaultTabIndex}
                        onSelect={() => {
                            setSelectedMap(null);
                        }}
                    >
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
                            <MapPicker type="lineups" />
                            <SelectedMapLineups />
                        </TabPanel>
                        <TabPanel>
                            <MapPicker type="setups" />
                            <SelectedMapSetups />
                        </TabPanel>
                    </Tabs>

            </main>
        </Fragment>
    );
}

function SelectedMapLineups() {
    const { selectedMap } = useAgent();
    if (!selectedMap) return null;

    return (
        <Suspense fallback={<Loader text="Chargement des lineups..." />}>
            <Lineups2 key={selectedMap.uuid} />
        </Suspense>
    );
}

function SelectedMapSetups() {
    const { selectedMap } = useAgent();
    if (!selectedMap) return null;

    return (
        <Suspense fallback={<Loader text="Chargement des setups..." />}>
            <Setups2 key={selectedMap.uuid} />
        </Suspense>
    );
}

const extracted = (selectedMap, agent) => {
    const image = selectedMap
        ? selectedMap.premierBackgroundImage
        : agent.background;

    const alt = selectedMap
        ? selectedMap.displayName
        : agent.displayName;

    const title = selectedMap
        ? `${selectedMap.displayName} - ${agent.displayName}`
        : agent.displayName;

    const stylesH1 = selectedMap
        ? "text-white text-5xl font-bold text-center drop-shadow-lg"
        : "relative z-10 inline-block px-4 py-2 bg-black bg-opacity-50 text-white text-5xl font-bold text-center rounded shadow-lg";

    const style = selectedMap
        ? "h-36 sm:h-48 md:h-62"
        : "h-36 sm:h-48 md:h-62 bg-black";
    return {image, alt, title, stylesH1, style};
}
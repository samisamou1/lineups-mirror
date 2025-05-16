"use client";

import React, {Fragment, useMemo, useState} from "react";
import AgentFilter from "./AgentFilter";
import {useMap} from "@/components/context/MapContext";
import AgentList from "@/components/list/AgentList";
import slugify from "slugify";
import Button from "@/components/ui/Button";
import {useAgent} from "@/components/context/AgentContext";
import MapList from "@/components/list/MapList";
import {forEach} from "lodash";

export default function MapPicker({type}) {
    const { agent, maps, agentLineups, agentSetups, selectedMap, setSelectedMap } = useAgent();

    const filtered = useMemo(() => {

        const sorted = maps.sort((a, b) =>
            a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" })
        );

        if (type === "lineups" && agent) {
            const agentName = agent.displayName.toLowerCase();
            const mapsWithLineups = agentLineups
                .filter((entry) => entry.agentName.toLowerCase() === agentName)
                .map((entry) => entry.map.toLowerCase());
            return sorted.filter((map) =>
                mapsWithLineups.includes(map.displayName.toLowerCase())
            );
        }

        if (type === "setups" && agent) {
            const agentName = agent.displayName.toLowerCase();
            const mapsWithSetups = agentSetups
                .filter((entry) => entry.agentName.toLowerCase() === agentName)
                .map((entry) => entry.map.toLowerCase());
            return sorted.filter((map) =>
                mapsWithSetups.includes(map.displayName.toLowerCase())
            );
        }

        return sorted;

    }, [maps, type, agent, agentLineups, agentSetups]);



    return (
        <Fragment>
            {selectedMap ? (

                <div>
                    <div className="flex justify-center mb-10">

                        <Button
                            onClick={() => setSelectedMap(null)}
                            className="inline-flex"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 mr-2"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 4v6h6M20 20v-6h-6M4 20l6-6M20 4l-6 6"
                                />
                            </svg>
                            Changer de map
                        </Button>

                    </div>
                </div>

            ) : (

                <div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4">

                        {filtered && filtered.length === 0 && (
                            <div className="col-span-full text-center">
                                <p className="text-lg font-semibold text-gray-700">
                                    {type === "lineups" ? "Aucun lineup trouvé" : "Aucun setup trouvé"}
                                </p>
                            </div>
                        )}

                        {filtered && filtered.length !== 0 && filtered.map((map) => (
                            <MapList key={map.uuid} map={map} onSelect={setSelectedMap} />
                        ))}

                    </ul>
                </div>
            )}
        </Fragment>

    );
}

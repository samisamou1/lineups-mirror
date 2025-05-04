"use client";

import React, {Fragment, useMemo, useState} from "react";
import AgentFilter from "./AgentFilter";
import {useMap} from "@/components/context/MapContext";
import AgentList from "@/components/list/AgentList";
import slugify from "slugify";
import Button from "@/components/ui/Button";

export default function AgentPicker({type}) {
    const { map, agents,selectedAgent, setSelectedAgent, mapLineups, mapSetups } = useMap();

    const [selectedRole, setSelectedRole] = useState("All");

    const filtered = useMemo(() => {
        const subset =
            selectedRole === "All"
                ? [...agents]
                : agents.filter((a) => a.role?.displayName === selectedRole);

        const sorted = subset.sort((a, b) =>
            a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" })
        );


        if (type === "lineups") {
            return sorted.filter((agent) => {
                const key = agent.displayName.toLowerCase();
                const list = mapLineups[key];
                return Array.isArray(list) && list.length > 0;
            });
        }

        if (type === "setups") {
            return sorted.filter((agent) => {
                const key = agent.displayName.toLowerCase();
                const list = mapSetups[key];
                return Array.isArray(list) && list.length > 0;
            });
        }

        return sorted;

    }, [agents, mapLineups, mapSetups, selectedRole, type]);

    const showFilteredAgents = () => {
        {filtered.map((agent) => (
            <AgentList key={agent.uuid} agent={agent} onHandleSelectedAgent={setSelectedAgent} />
        ))}
    }


    return (
        <Fragment>
            {selectedAgent ? (

                <div>
                    <div className="flex justify-center mb-10">

                        <Button
                            onClick={() => setSelectedAgent(null)}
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
                            Changer d’agent
                        </Button>

                    </div>
                </div>

            ) : (

                <div>
                    <AgentFilter key={map.displayName} selectedRole={selectedRole} onSelectedRole={setSelectedRole} />

                    <ul className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12 gap-4">

                        {filtered && filtered.length === 0 && (
                            <div className="col-span-full text-center">
                                <p className="text-lg font-semibold text-gray-700">
                                    {type === "lineups" ? "Aucun lineup trouvé" : "Aucun setup trouvé"}
                                </p>
                            </div>
                        )}

                        {filtered && filtered.length !== 0 && filtered.map((agent) => (
                            <AgentList key={agent.uuid} agent={agent} onHandleSelectedAgent={setSelectedAgent} />
                        ))}


                    </ul>
                </div>
            )}
        </Fragment>

    );
}

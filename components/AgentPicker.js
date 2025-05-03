"use client";

import React, {Fragment, useMemo, useState} from "react";
import AgentFilter from "./AgentFilter";
import {useMap} from "@/components/context/MapContext";
import AgentList from "@/components/list/AgentList";
import Image from "next/image";

export default function AgentPicker() {
    const { map, agents,selectedAgent, setSelectedAgent } = useMap();

    const [selectedRole, setSelectedRole] = useState("All");

    const filtered = useMemo(() => {
        const subset =
            selectedRole === "All"
                ? [...agents]
                : agents.filter((a) => a.role?.displayName === selectedRole);

        return subset.sort((a, b) =>
            a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" })
        );
    }, [agents, selectedRole]);

    const resetSelectedAgent = () => {
        setSelectedAgent(null);
    }

    return (
        <Fragment>
            {selectedAgent ? (

                <div>
                    <div className="text-center mb-4">
                        <div className="relative aspect-square w-full max-w-xs mx-auto rounded-xl overflow-hidden shadow-lg">
                            <Image
                                src={selectedAgent.fullPortrait || selectedAgent.displayIcon}
                                alt={selectedAgent.displayName}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="flex justify-center mb-6">

                        <button
                            onClick={resetSelectedAgent}
                            className="
              inline-flex items-center
              px-5 py-2
              bg-gradient-to-r from-blue-500 to-cyan-400
              text-white font-semibold text-sm
              rounded-full shadow-lg
              hover:from-blue-600 hover:to-cyan-500
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-300
              transition-colors
            "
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
                        </button>

                    </div>
                </div>

            ) : (

                <div>
                    <AgentFilter key={map.displayName} selectedRole={selectedRole} onSelectedRole={setSelectedRole} />

                    <div className="w-full lg:w-3/4">
                        <ul className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-8 2xl:grid-cols-12 gap-4">
                            {filtered.map((agent) => (
                                <AgentList key={agent.uuid} agent={agent} onHandleSelectedAgent={setSelectedAgent} />
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </Fragment>

    );
}

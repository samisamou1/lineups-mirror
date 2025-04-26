"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import AgentList from "@/components/list/AgentList";
import {useMap} from "@/components/context/MapContext";

export default function AgentFilter({ onSelect }) {

    const { agents } = useMap();

    const roles = useMemo(() => {
        const all = agents.map((a) => a.role?.displayName).filter(Boolean);
        return ["All", ...Array.from(new Set(all))];
    }, [agents]);

    const [selectedRole, setSelectedRole] = useState("All");
    const [selectedAgent, setSelectedAgent] = useState(null);

    const filtered = useMemo(() => {
        const subset =
            selectedRole === "All"
                ? [...agents]
                : agents.filter((a) => a.role?.displayName === selectedRole);

        return subset.sort((a, b) =>
            a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" })
        );
    }, [agents, selectedRole]);

    const handleSelect = (agent) => {
        setSelectedAgent(agent);
        onSelect(agent);
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-1/4 space-y-6">
                <div>
                    <label className="block font-medium mb-2">Filtrer par rôle :</label>
                    <Select
                        value={selectedRole}
                        onValueChange={(value) => setSelectedRole(value)}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Choisir un rôle" />
                        </SelectTrigger>

                        <SelectContent>
                            {roles.map((role) => (
                                <SelectItem key={role} value={role}>
                                    {role}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {selectedAgent && (
                    <div className="text-center">
                        <h3 className="font-semibold mb-2">{selectedAgent.displayName}</h3>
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
                )}
            </div>

            <div className="w-full lg:w-3/4">
                <ul className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-8 2xl:grid-cols-12 gap-4">
                    {filtered.map((agent) => (
                        <AgentList key={agent.uuid} agent={agent} onHandleSelectedAgent={handleSelect} />
                    ))}
                </ul>
            </div>
        </div>
    );
}

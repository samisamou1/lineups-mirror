"use client";

import { useMemo } from "react";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {useMap} from "@/components/context/MapContext";

export default function AgentFilter({ selectedRole, onSelectedRole }) {

    const { agents } = useMap();

    const roles = useMemo(() => {
        const all = agents.map((a) => a.role?.displayName).filter(Boolean);
        return ["All", ...Array.from(new Set(all))];
    }, [agents]);


    return (
        <div className="flex flex-col lg:flex-row gap-8 mb-6">
            <div className="w-full lg:w-1/4 space-y-6">
                <div>
                    <label className="block font-medium mb-2">Filtrer par rôle :</label>
                    <Select value={selectedRole} onValueChange={onSelectedRole}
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
            </div>
        </div>
    );
}

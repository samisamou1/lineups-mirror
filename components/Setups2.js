"use client";

import {useSetupFilters} from "@/components/hook/useSetupFilters";
import SetupsFilter from "@/components/SetupsFilter";
import SetupList from "@/components/list/SetupList";
import {useAgent} from "@/components/context/AgentContext";
import slugify from "slugify";

export default function Setups2() {
    const { Setups, selectedMap, agent, selectedAgent  } = useAgent();
    const ALL = "Tout";

    const mapSetups = Setups[slugify(selectedMap.displayName, { lower: true, strict: true })];

    const {
        sides, sites, filteredSetups,
        selectedSide, setSelectedSide,
        selectedSite, setSelectedSite,
    } = useSetupFilters(agent, mapSetups);

    const resetFilters = () => {
        setSelectedSide(ALL);
        setSelectedSite(ALL);
    };

    return (
        <div className="space-y-6 mt-10">

            <SetupsFilter
                sides={sides}
                selectedSide={selectedSide}
                onSideChange={setSelectedSide}
                sites={sites}
                selectedSite={selectedSite}
                onSiteChange={setSelectedSite}
                onReset={resetFilters}
                ALL={ALL}
            />

            <div className="space-y-10">
                {filteredSetups.map((setup) => (
                    <SetupList key={`${selectedAgent}-${setup.side}-${setup.id}`} setup={setup} />
                ))}
            </div>
        </div>
    );
}

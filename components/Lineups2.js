"use client";

import LineupList from "@/components/list/LineupList";
import {useMap} from "@/components/context/MapContext";
import {useLineupFilters} from "@/components/hook/useLineupFilters";
import LineupsFilter from "@/components/LineupsFilter";
import {useAgent} from "@/components/context/AgentContext";

export default function Lineups2() {
    const { Lineups, selectedMap, agent } = useAgent();
    const ALL = "Tout";

    const agentName = agent.displayName.toLowerCase();

    console.log(selectedMap)
    console.log(agentName)

    const mapLineups = Lineups[selectedMap.displayName.toLowerCase()];




    console.log(mapLineups)

    const {
        sides, abilities, sites, filteredLineups,
        selectedSide, setSelectedSide,
        selectedAbility, setSelectedAbility,
        selectedSite, setSelectedSite,
    } = useLineupFilters(agent, mapLineups);

    const resetFilters = () => {
        setSelectedSide(ALL);
        setSelectedAbility(ALL);
        setSelectedSite(ALL);
    };

    console.log("sides", sides)

    return (
        <div className="space-y-6 mt-10">

            <LineupsFilter
                sides={sides}
                selectedSide={selectedSide}
                onSideChange={setSelectedSide}
                abilities={abilities}
                selectedAbility={selectedAbility}
                onAbilityChange={setSelectedAbility}
                sites={sites}
                selectedSite={selectedSite}
                onSiteChange={setSelectedSite}
                onReset={resetFilters}
                ALL={ALL}
            />

            <div className="space-y-10">
                {filteredLineups.map((lineup) => (
                    <LineupList key={`${selectedMap}-${lineup.ability}-${lineup.side}-${lineup.id}`} lineup={lineup} />
                ))}
            </div>
        </div>
    );
}

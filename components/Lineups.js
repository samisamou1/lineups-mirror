"use client";

import LineupList from "@/components/list/LineupList";
import {useMap} from "@/components/context/MapContext";
import {useLineupFilters} from "@/components/hook/useLineupFilters";
import LineupsFilter from "@/components/LineupsFilter";

export default function Lineups() {
    const { mapLineups, selectedAgent } = useMap();
    const ALL = "Tout";

    const {
        sides, abilities, sites, filteredLineups,
        selectedSide, setSelectedSide,
        selectedAbility, setSelectedAbility,
        selectedSite, setSelectedSite,
    } = useLineupFilters(selectedAgent, mapLineups);

    const resetFilters = () => {
        setSelectedSide(ALL);
        setSelectedAbility(ALL);
        setSelectedSite(ALL);
    };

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
                    <LineupList key={`${selectedAgent}-${lineup.ability}-${lineup.side}-${lineup.id}`} lineup={lineup} />
                ))}
            </div>
        </div>
    );
}

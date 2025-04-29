"use client";

import Notice from "@/components/ui/Notice";
import LineupList from "@/components/list/LineupList";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";
import {useMap} from "@/components/context/MapContext";
import {useLineupFilters} from "@/components/hook/useLineupFilters";

export default function Lineups({ agent }) {
    const { mapName, mapLineups } = useMap();
    const ALL = "Tout";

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

    return (
        <div className="space-y-6 mt-10">
            <Notice type="info">
                <span className="font-medium">
                  Lineups de {agent.displayName} sur {mapName}
                </span>
            </Notice>

            {/* --- FILTRES --- */}
            <div className="flex flex-wrap justify-center gap-6">
                {/* Filtre Côté */}
                <div className="flex flex-col">
                    <label htmlFor="filter-side" className="text-sm font-medium mb-1">Côté</label>
                    <Select
                        id="filter-side"
                        value={selectedSide}
                        onValueChange={(v) => setSelectedSide(v)}
                    >
                        <SelectTrigger className="w-32">
                            <SelectValue placeholder="Tout" />
                        </SelectTrigger>
                        <SelectContent>
                            {sides.map((side) => (
                                <SelectItem key={side} value={side}>
                                    {side === ALL
                                        ? ALL
                                        : side.charAt(0).toUpperCase() + side.slice(1)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Filtre Ability */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium mb-1">Abilité</label>
                    <Select
                        value={selectedAbility}
                        onValueChange={(v) => setSelectedAbility(v)}
                    >
                        <SelectTrigger className="w-32">
                            <SelectValue placeholder="Tout" />
                        </SelectTrigger>
                        <SelectContent>
                            {abilities.map((ab) => (
                                <SelectItem key={ab} value={ab}>
                                    {ab === ALL ? ALL : ab}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Filtre Side */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium mb-1">Site</label>
                    <Select
                        value={selectedSite}
                        onValueChange={(v) => setSelectedSite(v)}
                    >
                        <SelectTrigger className="w-32">
                            <SelectValue placeholder="Tout" />
                        </SelectTrigger>
                        <SelectContent>
                            {sites.map((ab) => (
                                <SelectItem key={ab} value={ab}>
                                    {ab === ALL ? ALL : ab}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Bouton Réinitialiser */}
                <div className="flex flex-col justify-end">
                    <button
                        onClick={resetFilters}
                        className="ml-auto px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    >
                        Réinitialiser
                    </button>
                </div>
            </div>
            {/* -------------- */}

            {/* --- Résultat --- */}
            <div className="space-y-10">
                {filteredLineups.map((lineup) => (
                    <LineupList key={`${agent}-${lineup.ability}-${lineup.side}-${lineup.id}`} lineup={lineup} />
                ))}
            </div>
            {/* -------------- */}
        </div>
    );
}

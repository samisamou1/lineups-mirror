"use client";

import Notice from "@/components/ui/Notice";
import LineupList from "@/components/list/LineupList";
import useLineups from "@/components/hooks/useLineups";
import { useMemo, useState } from "react";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

export default function Lineups({ agent, mapName }) {
    const { allLineups, loading, error } = useLineups(
        agent.displayName,
        mapName
    );

    // États de filtre
    const [selectedSide, setSelectedSide]       = useState("Tout");
    const [selectedAbility, setSelectedAbility] = useState("Tout");

    // Calcul des options dynamiques
    const sides = useMemo(() => {
        const base = selectedAbility === "Tout"
            ? allLineups
            : allLineups.filter((l) => l.ability === selectedAbility);
        return ["Tout", ...new Set(base.map((l) => l.side))];
    }, [allLineups, selectedAbility]);

    const abilities = useMemo(() => {
        const base = selectedSide === "Tout"
            ? allLineups
            : allLineups.filter((l) => l.side === selectedSide);
        return ["Tout", ...new Set(base.map((l) => l.ability))];
    }, [allLineups, selectedSide]);

    // États de chargement / erreur / vide
    if (loading) {
        return (
            <Notice type="info">
                <span>Chargement des lineups…</span>
            </Notice>
        );
    }
    if (error) {
        return (
            <Notice type="error">
                <span>Erreur de chargement des lineups : {error.message}</span>
            </Notice>
        );
    }
    if (allLineups.length === 0) {
        return (
            <Notice type="warning">
        <span>
          Aucune lineup trouvée pour {agent.displayName} sur {mapName}
        </span>
            </Notice>
        );
    }

    // Filtrage combiné
    const filtered = allLineups
        .filter((l) => selectedSide === "Tout" || l.side === selectedSide)
        .filter((l) => selectedAbility === "Tout" || l.ability === selectedAbility);

    return (
        <div className="space-y-6">
            <Notice type="info">
        <span className="font-medium">
          Lineups de {agent.displayName} sur {mapName}
        </span>
            </Notice>

            {/* --- FILTRES --- */}
            <div className="flex flex-wrap justify-center gap-6">
                {/* Filtre Côté */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium mb-1">Côté</label>
                    <Select
                        value={selectedSide}
                        onValueChange={(v) => setSelectedSide(v)}
                    >
                        <SelectTrigger className="w-32">
                            <SelectValue placeholder="Tout" />
                        </SelectTrigger>
                        <SelectContent>
                            {sides.map((side) => (
                                <SelectItem key={side} value={side}>
                                    {side === "Tout"
                                        ? "Tout"
                                        : side.charAt(0).toUpperCase() + side.slice(1)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Filtre Ability */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium mb-1">Ability</label>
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
                                    {ab === "Tout" ? "Tout" : ab}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            {/* -------------- */}

            {/* --- Résultat --- */}
            <div className="space-y-10">
                {filtered.map((lineup, i) => (
                    <LineupList key={i} lineup={lineup} />
                ))}
                {filtered.length === 0 && (
                    <Notice type="warning">
                        <span>Aucun lineup ne correspond à ces filtres.</span>
                    </Notice>
                )}
            </div>
            {/* -------------- */}
        </div>
    );
}

// hooks/useLineupFilters.js
import { useState, useMemo } from "react";
import slugify from "slugify";

const ALL = "Tout";

export function useLineupFilters(agent, mapLineups) {
    // 1) Génération du slug une seule fois
    const agentSlug = useMemo(
        () => slugify(agent.displayName, { lower: true, strict: true }),
        [agent.displayName]
    );

    // 2) Récupération des lineups pour cet agent (ou tableau vide)
    const allLineups = useMemo(
        () => mapLineups[agentSlug] ?? [],
        [mapLineups, agentSlug]
    );

    // 3) États de filtre
    const [selectedSide, setSelectedSide] = useState(ALL);
    const [selectedAbility, setSelectedAbility] = useState(ALL);

    // 4) Options dynamiques pour les côtés
    const sides = useMemo(() => {
        const base = selectedAbility === ALL
            ? allLineups
            : allLineups.filter((l) => l.ability === selectedAbility);

        return [ALL, ...Array.from(new Set(base.map((l) => l.side)))];
    }, [allLineups, selectedAbility]);

    // 5) Options dynamiques pour les abilities
    const abilities = useMemo(() => {
        const base = selectedSide === ALL
            ? allLineups
            : allLineups.filter((l) => l.side === selectedSide);

        return [ALL, ...Array.from(new Set(base.map((l) => l.ability)))];
    }, [allLineups, selectedSide]);

    // 6) Lineups filtrées selon les deux critères
    const filteredLineups = useMemo(() => {
        return allLineups.filter(
            (l) =>
                (selectedSide === ALL || l.side === selectedSide) &&
                (selectedAbility === ALL || l.ability === selectedAbility)
        );
    }, [allLineups, selectedSide, selectedAbility]);

    return {
        allLineups,
        sides,
        abilities,
        filteredLineups,
        selectedSide,
        setSelectedSide,
        selectedAbility,
        setSelectedAbility,
    };
}

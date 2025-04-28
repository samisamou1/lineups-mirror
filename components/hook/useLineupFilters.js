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
    const [selectedSite, setSelectedSite] = useState(ALL);

    // 4) Options dynamiques pour "Côté"
    const sides = useMemo(() => {
        let base = allLineups;
        if (selectedAbility !== ALL) base = base.filter(l => l.ability === selectedAbility);
        if (selectedSite    !== ALL) base = base.filter(l => l.site    === selectedSite);
        return [ALL, ...new Set(base.map(l => l.side))];
    }, [allLineups, selectedAbility, selectedSite]);

    // 5) Options dynamiques pour "Abilité"
    const abilities = useMemo(() => {
        let base = allLineups;
        if (selectedSide !== ALL)    base = base.filter(l => l.side    === selectedSide);
        if (selectedSite !== ALL)    base = base.filter(l => l.site    === selectedSite);
        return [ALL, ...new Set(base.map(l => l.ability))];
    }, [allLineups, selectedSide, selectedSite]);

    // 6) Options dynamiques pour "Site"
    const sites = useMemo(() => {
        let base = allLineups;
        if (selectedSide    !== ALL) base = base.filter(l => l.side    === selectedSide);
        if (selectedAbility !== ALL) base = base.filter(l => l.ability === selectedAbility);
        return [ALL, ...new Set(base.map(l => l.site))];
    }, [allLineups, selectedSide, selectedAbility]);

    // 7) Ligne up filtrées
    const filteredLineups = useMemo(() => {
        return allLineups.filter(l =>
            (selectedSide    === ALL || l.side    === selectedSide)    &&
            (selectedAbility === ALL || l.ability === selectedAbility) &&
            (selectedSite    === ALL || l.site    === selectedSite)
        );
    }, [allLineups, selectedSide, selectedAbility, selectedSite]);

    return {
        allLineups,
        sides,
        abilities,
        sites,
        filteredLineups,
        selectedSide,
        setSelectedSide,
        selectedAbility,
        setSelectedAbility,
        selectedSite,
        setSelectedSite,
    };
}

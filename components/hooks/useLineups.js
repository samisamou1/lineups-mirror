"use client";

import { useState, useEffect } from "react";
import slugify from "slugify";

export default function useLineups(agentName, mapName) {
    const [allLineups, setAllLineups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const agentSlug = slugify(agentName, { lower: true });
        const mapSlug   = slugify(mapName, { lower: true });

        fetch("/api/lineups")
            .then((res) => {
                if (!res.ok) throw new Error("Impossible de charger les lineups");
                return res.json();
            })
            .then((data) => {
                const list = data[mapSlug]?.[agentSlug] || [];
                setAllLineups(list);
            })
            .catch((err) => setError(err))
            .finally(() => setLoading(false));
    }, [agentName, mapName]);

    return { allLineups, loading, error };
}

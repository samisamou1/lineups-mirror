"use client";

import slugify from "slugify";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect } from "react";
import Notice from "@/components/ui/Notice";
import LineupList from "@/components/list/LineupList";

export default function Lineups({ agent, mapName }) {

    const [lineupsData, setLineupsData] = useState(null);
    const [error, setError] = useState(null);


    const agentSlug  = slugify(agent.displayName, { lower: true });
    const mapSlug = slugify(mapName, { lower: true });


    useEffect(() => {
        fetch("/api/lineups")
            .then((res) => {
                if (!res.ok) throw new Error("Impossible de charger les lineups");
                return res.json();
            })
            .then((data) => setLineupsData(data))
            .catch((err) => {
                console.error(err);
                setError(err);
            });
    }, []);

    if (error) {
        return (
            <Notice type="error">
                <span>Erreur de chargement des lineups : {error.message}</span>
            </Notice>
        );
    }

    if (!lineupsData) {
        return (
            <Notice type="info">
                <span>Chargement des lineups…</span>
            </Notice>
        );
    }


    const allLineups = lineupsData[mapSlug]?.[agentSlug] || [];

    if (allLineups.length === 0) {
        return (
                <Notice type="warning">
                  <span className="font-medium text-gray-950 dark:text-white">
                    Aucune lineup trouvée pour {agent.displayName}
                  </span>
                </Notice>
            );
    }

    const availableSides = [...new Set(allLineups.map((lineup) => lineup.side))];
    const sides = ["all", ...availableSides];

    const sideLabels = {
        all: "Tout",
        attack: "Attaque",
        defense: "Défense",
        postplant: "Post-plant"
    };

    return (
        <div className="space-y-6">
            <Notice type="info">
                <span className="font-medium text-gray-950 dark:text-white">
                    Lineups de {agent.displayName} sur {mapName}
                  </span>
            </Notice>

            <Tabs defaultValue="all" className="w-full">
                <div className="text-center">
                    <TabsList className="mb-6">
                        {sides.map((side) => (
                            <TabsTrigger key={side} value={side}>
                                {sideLabels[side] || side}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>

                {sides.map((side) => {
                    const filtered = side === "all"
                        ? allLineups
                        : allLineups.filter((l) => l.side === side);

                    return (
                        <TabsContent key={side} value={side} className="space-y-20">
                            {filtered.map((lineup, index) => (
                                <LineupList key={index} lineup={lineup} />
                            ))}
                        </TabsContent>
                    );
                })}
            </Tabs>
        </div>
    );
}

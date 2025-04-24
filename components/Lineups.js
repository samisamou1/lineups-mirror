"use client";

import lineups from "@/lib/data/lineup";
import slugify from "slugify";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {Fragment} from "react";
import Notice from "@/components/ui/Notice";
import LineupList from "@/components/list/LineupList";

export default function Lineups({ agent, mapName }) {
    const agentNameSlug = slugify(agent.displayName, { lower: true });
    const mapNameSlug = slugify(mapName, { lower: true });

    const allLineups = lineups[mapNameSlug]?.[agentNameSlug] || [];

    if (allLineups.length === 0) {
        return (
            <Fragment>
                <Notice type="warning">
                  <span className="font-medium text-gray-950 dark:text-white">
                    Aucune lineup trouvée pour {agent.displayName}
                  </span>
                </Notice>
            </Fragment>
            );
    }

    const availableSides = [...new Set(allLineups.map((lineup) => lineup.side))];

    const sideLabels = {
        all: "Tout",
        attack: "Attaque",
        defense: "Défense",
        postplant: "Post-plant"
    };

    const sides = ["all", ...availableSides];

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
                    const filteredLineups = side === "all"
                        ? allLineups
                        : allLineups.filter((lineup) => lineup.side === side);

                    return (
                        <TabsContent key={side} value={side} className="space-y-20">
                            {filteredLineups.map((lineup, index) => (
                                <LineupList key={index} lineup={lineup} />
                            ))}
                        </TabsContent>
                    );
                })}
            </Tabs>
        </div>
    );
}

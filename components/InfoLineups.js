"use client";

import {Fragment} from "react";
import {useLineup} from "@/components/context/LineupContext";

export default function InfoLineups() {

    const { lineup } = useLineup();

    const tech = lineup.technique;

    // helper pour transformer "from" → "From", "xMultiplier" → "X multiplier", etc.
    const humanize = (key) =>
        key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (s) => s.toUpperCase())
            .trim();

    return (
        <Fragment>
            <h3 className="text-2xl font-bold">#{lineup.id} <br/>
                {lineup.ability} – Site {lineup.site}
            </h3>
            <p>{lineup.description}</p>
            <p className="text-sm text-gray-500">Side : {lineup.side}</p>

            {/* --- N’affiche la section « Technique » que si tech est un objet non vide --- */}
            {tech && typeof tech === "object" && Object.keys(tech).length > 0 && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-lg font-semibold mb-2">Technique</h4>
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                        {Object.entries(tech)
                            .filter(([, value]) => value != null && value !== "")
                            .map(([key, value]) => (
                                <li key={key}>
                                    <strong>{humanize(key)} :</strong> {String(value)}
                                </li>
                            ))}
                    </ul>
                </div>
            )}


        </Fragment>
    );
}

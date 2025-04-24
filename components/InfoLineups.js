"use client";

import {Fragment} from "react";

export default function InfoLineups({ lineup }) {

    const tech = lineup.technique;

    return (
        <Fragment>
            <h3 className="text-2xl font-bold">
                {lineup.ability} – Site {lineup.site}
            </h3>
            <p>{lineup.description}</p>
            <p className="text-sm text-gray-500">Side : {lineup.side}</p>

            {/* Technique (affichée seulement si lineup.technique existe) */}
            {tech && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-lg font-semibold mb-2">Technique</h4>
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                        {/* Nombre de rebonds */}
                        {tech.bounces != null && (
                            <li>
                                <strong>Rebonds :</strong> {tech.bounces}
                            </li>
                        )}
                        {/* Charge (full, half, etc.) */}
                        {tech.charge && (
                            <li>
                                <strong>Charge :</strong> {tech.charge}
                            </li>
                        )}
                        {/* Emplacement de départ */}
                        {tech.from && (
                            <li>
                                <strong>Depuis :</strong> {tech.from}
                            </li>
                        )}
                        {/* Point d’atterrissage */}
                        {tech.landing && (
                            <li>
                                <strong>Atterrissage :</strong> {tech.landing}
                            </li>
                        )}
                        {/* Si tu as d'autres clefs, tu peux les ajouter ici de la même manière */}
                    </ul>
                </div>
            )}


        </Fragment>
    );
}

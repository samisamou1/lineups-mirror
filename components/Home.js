"use client";

import {Fragment} from "react";
import Hero from "@/components/ui/Hero";

import Tile from './Tile';
import PageHeader from "@/components/common/PageHeader";

export default function Home() {

    const tiles = [
        {
            name: "Maps",
            description: "Recherchez une lineup par map",
            icon: "FaMap",
            bgColor: "#006994",
            action: "maps"
        },
        {
            name: "Agents",
            description: "Recherchez une lineup par agent",
            icon: "FaPerson",
            bgColor: "#911d00",
            action: "agents"
        },
        {
            name: "Contribuer",
            description: "Proposez une lineup ou un setup",
            icon: "FaWpforms",
            bgColor: "#009130",
            action: "contribute"
        }
    ];


    const tilesDisplay = tiles.map(tile => (
        <Tile
            key={tile.action}
            name={tile.name}
            description={tile.description}
            icon={tile.icon}
            bgColor={tile.bgColor}
            action={tile.action} />
    ));

    return (
        <Fragment>

            <PageHeader title="Bienvenue sur UwU LineupLab" slogan={true} />

            <main className="px-3 md:px-6 py-6 md:py-8 min-h-[calc(100vh-60px-56px-248px-32px)] sm:min-h-[calc(100vh-60px-144px-52px)] md:min-h-[calc(100vh-60px-248px-52px)]">

                <div className="flex flex-col gap-3 p-6">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-800">
                        Qu&#39;est-ce que UwU LineupLab ?
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-center text-gray-600">
                        UwU LineupLab est un outil de recherche et de partage de lineups pour Valorant. Que vous soyez un joueur débutant ou un vétéran, vous trouverez ici des ressources pour améliorer votre jeu.
                    </p>
                    <p className="text-sm sm:text-base md:text-lg text-center text-gray-600">
                        Explorez les lineups par map ou par agent, et n&#39;hésitez pas à contribuer en partageant vos propres découvertes !
                    </p>
                </div>


                <div className="tiles-wrapper grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
                    {tilesDisplay}
                </div>

            </main>

        </Fragment>
    );
}

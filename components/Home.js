"use server";

import {Fragment} from "react";
import Hero from "@/components/ui/Hero";

import PageHeader from "@/components/common/PageHeader";

import {getCompetitiveMaps} from "@/lib/api/valorant";
import slugify from "slugify";
import {getLineupsByMap} from "@/lib/lineups";
import MapGrid from "@/components/MapGrid";

export default async function Home() {


    const maps = await getCompetitiveMaps();

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/lineups`, { cache: 'no-store' })
    const allLineups = await res.json()

    const mapsWithLineups = await Promise.all(
        maps.map(async (map) => {
            const mapSlug = slugify(map.displayName, { lower: true, strict: true })
            const mapLineups = allLineups?.[mapSlug] || []


            return {
                ...map,
                isEmpty: mapLineups.length === 0,
            };
        })
    );

    return (
        <Fragment>

            <PageHeader title="Bienvenue sur UwU LineupLab" slogan={true} />

            <main className="px-3 md:px-6 py-6 md:py-8">

                <div className="flex flex-col gap-3 p-6">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-800">
                        Qu&#39;est-ce que UwU LineupLab ?
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-center text-gray-600">
                        UwU LineupLab est un outil de recherche et de partage de lineups pour Valorant. Que vous soyez un joueur débutant ou un vétéran, vous trouverez ici des ressources pour améliorer votre jeu.
                    </p>
                    <p className="text-sm sm:text-base md:text-lg text-center text-gray-600">
                        Explorez les lineups, et n&#39;hésitez pas à contribuer en partageant vos propres découvertes !
                    </p>
                </div>

            </main>

            <MapGrid maps={mapsWithLineups} />

        </Fragment>
    );
}

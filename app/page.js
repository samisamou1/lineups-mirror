"use server";

import {getCompetitiveMaps} from "@/lib/api/valorant";
import { getLineupsForMap }           from "@/lib/lineups";
import Home from "@/components/Home";

export default async function Page() {
    const maps = await getCompetitiveMaps();

    const mapsWithLineups = await Promise.all(
        maps.map(async (map) => {
            const mapLineups = await getLineupsForMap(map.displayName);
            return {
                ...map,
                isEmpty: mapLineups.length === 0,
            };
        })
    );

    return <Home maps={mapsWithLineups} />;

}

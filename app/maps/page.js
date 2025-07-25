"use server";

import {getCompetitiveMaps} from "@/lib/api/valorant";
import {getLineupsByMap, getSetupsByMap} from "@/lib/lineups";
import Maps from "@/components/Maps";
import slugify from "slugify";

export default async function Page() {
    const maps = await getCompetitiveMaps();

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/lineups`, { cache: 'no-store' })
    const allLineups = await res.json()


    const mapsWithLineups = await Promise.all(
        maps.map(async (map) => {
            const mapSlug = slugify(map.displayName, { lower: true, strict: true })
            const mapLineups = allLineups?.[mapSlug] || {}

            const mapSetups = await getSetupsByMap(map.displayName);

            return {
                ...map,
                isEmpty: mapLineups.length === 0 && mapSetups.length === 0,
            };
        })
    );

    return <Maps maps={mapsWithLineups} />;

}

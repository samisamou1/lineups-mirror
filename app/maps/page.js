export const dynamic = 'force-dynamic'

import {getCompetitiveMaps} from "@/lib/api/valorant";
import {getLineupsByMap, getSetupsByMap} from "@/lib/lineups";
import Maps from "@/components/Maps";

export default async function Page() {
    const maps = await getCompetitiveMaps();

    const mapsWithLineups = await Promise.all(
        maps.map(async (map) => {
            const mapLineups = await getLineupsByMap(map.displayName);
            const mapSetups = await getSetupsByMap(map.displayName);

            return {
                ...map,
                isEmpty: mapLineups.length === 0 && mapSetups.length === 0,
            };
        })
    );

    return <Maps maps={mapsWithLineups} />;

}

"use server";

import {getValidAgentsForMap, getCompetitiveMaps} from "@/lib/api/valorant";
import {getLineupsForMap, getSetupsForMap} from "@/lib/lineups";
import slugify                        from "slugify";
import MapDetail from "@/components/MapDetail";

export default async function MapDetailPage({ params }) {
    const { slug } = await params;

    const allMaps = await getCompetitiveMaps();
    const map = allMaps.find(m =>
        slugify(m.displayName, { lower: true, strict: true }) === slug
    );

    const mapLineups = await getLineupsForMap(map.displayName);
    const mapSetups = await getSetupsForMap(map.displayName);

    const agents = await getValidAgentsForMap(map.displayName);

    return (
        <MapDetail
            map={map}
            agents={agents}
            mapLineups={mapLineups}
            mapSetups={mapSetups}
        />
    );
}

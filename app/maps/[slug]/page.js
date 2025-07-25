"use server";

import {getValidAgentsForMap, getCompetitiveMaps} from "@/lib/api/valorant";
import {getLineupsByMap, getSetupsByMap} from "@/lib/lineups";
import slugify from "slugify";
import MapDetail from "@/components/MapDetail";

export default async function MapDetailPage({ params }) {
    const { slug } = await params;

    const allMaps = await getCompetitiveMaps();
    const map = allMaps.find(m =>
        slugify(m.displayName, { lower: true, strict: true }) === slug
    );

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/lineups`, { cache: 'no-store' })
    const allLineups = await res.json()

    const mapSlug = slugify(map.displayName, { lower: true, strict: true })
    const mapLineups = allLineups?.[mapSlug] || {}

    const mapSetups = await getSetupsByMap(map.displayName);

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

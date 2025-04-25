
import {getAgents, getCompetitiveMaps} from "@/lib/api/valorant";
import { getLineupsForMap }           from "@/lib/lineups";
import AgentPicker                    from "@/components/AgentPicker";
import Hero                           from "@/components/ui/Hero";
import slugify                        from "slugify";
import Notice from "@/components/ui/Notice";
import {Fragment} from "react";

export default async function MapDetailPage({ params }) {
    const { slug } = await params;

    const allMaps = await getCompetitiveMaps();

    const map = allMaps.find(m =>
     slugify(m.displayName, { lower: true, strict: true }) === slug
    );

    const mapLineups = await getLineupsForMap(map.displayName);

    const validSlugs = new Set(Object.keys(mapLineups));

    const agents = await getAgents();

    const filteredAgents = agents.filter((agent) => {
        const slug = slugify(agent.displayName, { lower: true });
        return validSlugs.has(slug);
    });


    return (
        <Fragment>
            <Hero image={map.premierBackgroundImage} alt={map.displayName}>
                <h1 className="text-white text-5xl font-bold text-center drop-shadow-lg">
                    {map.displayName}
                </h1>
            </Hero>

            {filteredAgents.length !== 0 ? (
                <AgentPicker
                    agents={filteredAgents}
                    mapName={map.displayName}
                    mapLineups={mapLineups}
                />
            ) : (
                <Notice type="error">
                    Aucune lineup trouvée pour cette map.
                </Notice>
            )}

        </Fragment>
    );
}

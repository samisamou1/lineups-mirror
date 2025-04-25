
import { getAgents, getMapByUuid } from "@/lib/api/valorant";
import { getLineupsForMap }           from "@/lib/lineups";
import AgentPicker                    from "@/components/AgentPicker";
import Hero                           from "@/components/ui/Hero";
import slugify                        from "slugify";
import Notice from "@/components/ui/Notice";
import {Fragment} from "react";


export default async function MapDetailPage({ params }) {
    const { id } = await params;
    const map    = await getMapByUuid(id);
    const agents = await getAgents();

    const mapLineups = await getLineupsForMap(map.displayName);

    const validSlugs = new Set(Object.keys(mapLineups));

    // On ne garde que ces agents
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
                <div className="text-center mt-4">
                    <AgentPicker
                        agents={filteredAgents}
                        mapName={map.displayName}
                        mapLineups={mapLineups}
                    />
                </div>
            ) : (
                <Notice type="error">
                    Aucun agent trouvé pour cette map.
                </Notice>
            )}

        </Fragment>
    );
}

export const dynamic = 'force-dynamic'


import {getAgents, getValidMapsForAgent} from "@/lib/api/valorant";
import {getLineupsByAgents, getSetupsByAgents, getLineups, getSetups} from "@/lib/lineups";
import slugify from "slugify";
import AgentDetail from "@/components/AgentDetail";

export default async function AgentDetailPage({ params }) {
    const { slug } = await params;

    const allAgents = await getAgents();
    const agent = allAgents.find(a =>
        slugify(a.displayName, { lower: true, strict: true }) === slug
    );


    const agentLineups = await getLineupsByAgents(agent.displayName);
    const agentSetups = await getSetupsByAgents(agent.displayName);
    const Lineups = await getLineups();
    const Setups = await getSetups();

    const maps = await getValidMapsForAgent(agent.displayName);


    return (
        <AgentDetail
            agent={agent}
            maps={maps}
            agentLineups={agentLineups}
            agentSetups={agentSetups}
            Lineups={Lineups}
            Setups={Setups}
        />
    );
}

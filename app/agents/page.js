export const dynamic = 'force-dynamic'


import {getAgents} from "@/lib/api/valorant";
import {getLineupsByAgents, getSetupsByAgents} from "@/lib/lineups";
import Agents from "@/components/Agents";

export default async function Page() {

    const agents = await getAgents();
    const agentsWithLineups = await Promise.all(
        agents.map(async (agent) => {
            const agentLineups = await getLineupsByAgents(agent.displayName);
            const agentSetups = await getSetupsByAgents(agent.displayName);

            return {
                ...agent,
                isEmpty: agentLineups.length === 0 && agentSetups.length === 0,
            };
        })
    );

    return (
        <Agents agents={ agentsWithLineups} />
    )
}

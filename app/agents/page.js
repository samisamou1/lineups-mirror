"use server";

import {getAgents} from "@/lib/api/valorant";
import {getLineupsByAgents, getSetupsByAgents} from "@/lib/lineups";
import Agents from "@/components/Agents";
import slugify from "slugify";

export default async function Page() {

    const agents = await getAgents();
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/lineups`, { cache: 'no-store' })
    const allLineups = await res.json()



    const agentsWithLineups = await Promise.all(
        agents.map(async (agent) => {
            const agentSlug = slugify(agent.displayName, { lower: true, strict: true })
            const agentLineups = Object.entries(allLineups).flatMap(([map, agents]) =>
                agents?.[agentSlug]?.length ? [{ map, lineups: agents[agentSlug] }] : []
            )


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

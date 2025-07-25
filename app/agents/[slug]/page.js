"use server";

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


    const agentSetups = await getSetupsByAgents(agent.displayName);
    const Setups = await getSetups();

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/lineups`, { cache: 'no-store' })
    const allLineups = await res.json()

    const agentSlug = slugify(agent.displayName, { lower: true, strict: true })

    const agentLineups = Object.entries(allLineups).flatMap(([map, agents]) =>
        agents?.[agentSlug]?.length ? [{ map, lineups: agents[agentSlug] }] : []
    )

    const Lineups = allLineups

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

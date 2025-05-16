// components/list/AgentList.jsx
"use client";

import Link from "next/link";
import AgentCard from "@/components/card/AgentCard";
import slugify from "slugify";

export default function AgentList({ agent, onSelect }) {
    const slug = slugify(agent.displayName, { lower: true, strict: true });

    // S’il y a une fonction onSelect, on est en mode « sélection »,
    // sinon on passe en mode « navigation »
    const isSelectMode = typeof onSelect === "function";

    const handleClick = () => {
        if (agent.isEmpty) return;
        onSelect(agent);
    };

    return (
        <li
            key={agent.uuid}
            className={`
        relative rounded-2xl shadow-md overflow-hidden
        hover:shadow-xl transition-shadow duration-300 group
        ${agent.isEmpty ? "opacity-50" : isSelectMode ? "cursor-pointer" : ""}
      `}
            onClick={isSelectMode ? handleClick : undefined}
        >

            {agent.isEmpty ? (
                <AgentCard agent={agent} />
            ) : isSelectMode ? (
                <AgentCard agent={agent} />
            ) : (
                <Link href={`/agents/${slug}`} className="block h-full w-full">
                    <AgentCard agent={agent} />
                </Link>
            )}
        </li>
    );
}

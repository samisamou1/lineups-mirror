import Link from "next/link";
import AgentCard from "@/components/card/AgentCard";
import slugify from "slugify";

const AgentList2 = ({agent}) => {

    const slug = slugify(agent.displayName, { lower: true, strict: true });

    return (
        <li
            key={agent.uuid}
            className={`relative rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group ${agent.isEmpty ? "opacity-50" : ""}`}
            onClick={() => handleSelect(agent)}
        >

            {agent.isEmpty ? (
                <AgentCard agent={agent} />
            ) : (
                <Link href={`/agents/${slug}`} className="block h-full w-full">
                    <AgentCard agent={agent} />
                </Link>
            )}



        </li>
    )
}

export default AgentList2;
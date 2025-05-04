import Image from "next/image";

const AgentList = ({agent, onHandleSelectedAgent}) => {

    const handleSelect = (agent) => {
        onHandleSelectedAgent(agent);
    }

    return (
        <li
            key={agent.uuid}
            className="relative rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
            onClick={() => handleSelect(agent)}
        >
            <div className="relative aspect-square w-full mx-auto">
                <Image
                    src={agent.displayIcon}
                    alt={agent.displayName}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div
                    className="absolute inset-0 group-hover:backdrop-brightness-75 transition duration-300 flex items-center justify-center">
                  <span
                      className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition duration-300">
                    {agent.displayName}
                  </span>
                </div>

                {agent.role && (
                    <span
                        className="absolute top-2 left-2 bg-white text-black text-xs font-bold px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition duration-300">
                        {agent.role.displayName}
                      </span>
                )}
            </div>
        </li>
    )
}

export default AgentList;
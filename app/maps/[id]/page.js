import { getAgents, getMapByUuid } from "@/lib/api/valorant";
import AgentPicker from "@/components/AgentPicker";
import Hero from "@/components/ui/Hero";

const MapDetailPage = async ({ params }) => {
    const { id } = await params;
    const map = await getMapByUuid(id);

    const agents = await getAgents();

    return (
        <div className="p-6">

            <Hero
                image={map.premierBackgroundImage}
                alt={map.displayName}
            >
                <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold text-center drop-shadow-lg">
                    {map.displayName}
                </h1>
            </Hero>

            <AgentPicker
                agents={agents}
                mapName={map.displayName}
            />
        </div>
    );
};

export default MapDetailPage;

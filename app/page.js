import {getCompetitiveMaps} from "@/lib/api/valorant";
import MapList from "@/components/list/MapList";

const Home = async () => {
  const maps = await getCompetitiveMaps();

  return (
      <div className="px-6 py-8 min-h-main">
        <h1 className="text-3xl font-bold mb-6">Choisissez une map</h1>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
          {maps.map((map) => (
              <MapList map={map} key={map.uuid} />
          ))}
        </ul>
      </div>
  );
}

export default Home;
import {getCompetitiveMaps} from "@/lib/api/valorant";
import MapList from "@/components/list/MapList";
import {Fragment} from "react";
import sortBy from 'lodash/sortBy';

const Home = async () => {
  const maps = await getCompetitiveMaps();

    const sortedMaps = sortBy(maps, 'displayName');

  return (
      <Fragment>
        <h1 className="text-3xl font-bold mb-6">Choisissez une map</h1>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
          {sortedMaps.map((map) => (
              <MapList map={map} key={map.uuid} />
          ))}
        </ul>
      </Fragment>
  );
}

export default Home;
"use client";

import {Fragment} from "react";
import MapList from "@/components/list/MapList";

import sortBy from 'lodash/sortBy';
import Hero from "@/components/ui/Hero";

export default function Home({ maps }) {

    const sortedMaps = sortBy(maps, 'displayName');

    return (
        <Fragment>

            <Hero
                image="/images/valorant-banner.png"
                alt="Valorant maps sélection"
            >
                <h1 className="text-4xl font-extrabold text-white text-center drop-shadow-lg">
                    Bienvenue sur Maps Valorant
                </h1>
            </Hero>

          <h1 className="text-3xl font-bold mb-6">Choisissez une map</h1>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
            {sortedMaps.map((item) => (
                <MapList mapData={item} key={item.uuid} />
            ))}
          </ul>
        </Fragment>
    );
}

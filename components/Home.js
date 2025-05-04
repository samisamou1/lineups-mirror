"use client";

import {Fragment} from "react";
import MapList from "@/components/list/MapList";
import Hero from "@/components/ui/Hero";

import sortBy from 'lodash/sortBy';

export default function Home({ maps }) {

    const sortedMaps = sortBy(maps, 'displayName');

    return (
        <Fragment>

            <Hero image="/images/valorant-banner.png" alt="UwU LineupLab">
                <div className="flex flex-col gap-3">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white text-center drop-shadow-lg">
                        Bienvenue sur UwU LineupLab
                    </h1>

                    <div className="inline-block px-4 py-2 bg-black/50 backdrop-blur-sm rounded-full mx-auto">
                        <p className="text-sm sm:text-base md:text-lg italic uppercase tracking-wider text-white text-center drop-shadow-md">
                            Expérimentez, testez, dominez
                        </p>
                    </div>
                </div>
            </Hero>

            <main className="px-3 md:px-6 py-6 md:py-8 min-h-[calc(100vh-60px-56px-248px-32px)] sm:min-h-[calc(100vh-60px-144px-52px)] md:min-h-[calc(100vh-60px-248px-52px)]">
                <h1 className="text-3xl font-bold mb-6">Choisissez une map</h1>
                <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
                    {sortedMaps.map((item) => (
                        <MapList mapData={item} key={item.uuid} />
                    ))}
                </ul>
            </main>

        </Fragment>
    );
}

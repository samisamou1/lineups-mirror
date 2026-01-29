"use client";

import MapList from "@/components/list/MapList";


export default function MapGrid({ maps }) {

    return (
                    <main className="px-3 md:px-6 py-6 md:py-8 min-h-[calc(100vh-60px-56px-248px-32px)] sm:min-h-[calc(100vh-60px-144px-52px)] md:min-h-[calc(100vh-60px-248px-52px)]">

                        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
                            {maps.map((map) => (
                                <MapList map={map} key={map.uuid} />
                            ))}
                        </ul>

        </main>
    );
}


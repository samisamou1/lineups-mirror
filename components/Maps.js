"use client";

import {Fragment} from "react";
import MapList from "@/components/list/MapList";
import PageHeader from "@/components/common/PageHeader";

import sortBy from 'lodash/sortBy';

export default function Maps({ maps }) {

    const sortedMaps = sortBy(maps, 'displayName');

    return (
        <Fragment>

            <PageHeader title="Choisissez une map" />

            <main className="px-3 md:px-6 py-6 md:py-8 min-h-[calc(100vh-60px-56px-248px-32px)] sm:min-h-[calc(100vh-60px-144px-52px)] md:min-h-[calc(100vh-60px-248px-52px)]">
                <MapGrid maps={sortedMaps} />
            </main>

        </Fragment>
    );
}

function MapGrid({ maps }) {
    return (
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
            {maps.map((map) => (
                <MapList map={map} key={map.uuid} />
            ))}
        </ul>
    );
}
"use client";

import {Fragment} from "react";
import MapList from "@/components/list/MapList";
import MapGrid from "@/components/MapGrid";
import PageHeader from "@/components/common/PageHeader";

import sortBy from 'lodash/sortBy';

export default function Maps({ maps }) {

    const sortedMaps = sortBy(maps, 'displayName');

    return (
        <Fragment>

            <PageHeader title="Choisissez une map" />
            <MapGrid maps={sortedMaps} />

        </Fragment>
    );
}


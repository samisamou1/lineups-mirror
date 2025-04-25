import React, {Fragment} from 'react';
import {getCompetitiveMaps} from "@/lib/api/valorant";
import slugify from "slugify";

export async function generateMetadata({params}) {

    const { slug } = await params;

    const allMaps = await getCompetitiveMaps();
    const map = allMaps.find(m =>
        slugify(m.displayName, { lower: true, strict: true }) === slug
    );

    return {
        title: `Map ${map.displayName}`,
        description: `Liste des lineups pour ${map.displayName} par agent`,
    };
}
export default function MapDetailLayout({ children }) {
  return (
      <Fragment>
          {children}
      </Fragment>
  );
}

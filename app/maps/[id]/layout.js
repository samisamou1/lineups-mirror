
import React, {Fragment} from 'react';
import {getMapByUuid} from "@/lib/api/valorant";

export async function generateMetadata({params}) {

    const { id } = await params

    const map  = await getMapByUuid(id);

    return {
        title: `Map ${map.displayName}`,
        description: `photo de ${map.tacticalDescription}`,
    };
}
export default function MapDetailLayout({ children }) {
  return (
      <Fragment>
          {children}
      </Fragment>
  );
}

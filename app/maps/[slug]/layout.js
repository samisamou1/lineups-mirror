import React, {Fragment} from 'react';
import {getCompetitiveMaps} from "@/lib/api/valorant";
import slugify from "slugify";

export const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL)

export async function generateMetadata({params}) {

    const { slug } = await params;

    const allMaps = await getCompetitiveMaps();
    const map = allMaps.find(m =>
        slugify(m.displayName, { lower: true, strict: true }) === slug
    );

    const imageUrl = map.splash;

    return {
        title: `Map ${map.displayName}`,
        description: `Liste des lineups pour ${map.displayName} par agent`,
        openGraph: {
            title: `Map ${map.displayName}`,
            description: `Liste des lineups pour ${map.displayName} par agent`,
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: map.displayName
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            images: [imageUrl]
        }
    };
}
export default function MapDetailLayout({ children }) {
  return (
      <Fragment>
          {children}
      </Fragment>
  );
}

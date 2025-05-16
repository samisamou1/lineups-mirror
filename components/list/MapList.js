"use client";

import Link from "next/link";
import slugify from "slugify";
import MapCard from "@/components/card/MapCard";

export default function MapList({ map, onSelect }) {

    const slug = slugify(map.displayName, { lower: true, strict: true });


    // S’il y a une fonction onSelect, on est en mode « sélection »,
    // sinon on passe en mode « navigation »
    const isSelectMode = typeof onSelect === "function";

    const handleClick = () => {
        if (map.isEmpty) return;
        onSelect(map);
    };

    return (
        <li
            key={map.uuid}
            className={`
        relative rounded-2xl shadow-md overflow-hidden
        hover:shadow-xl transition-shadow duration-300
        h-40 sm:h-48
        ${map.isEmpty ? "opacity-50" : isSelectMode ? "cursor-pointer" : ""}
      `}
            onClick={isSelectMode ? handleClick : undefined}
        >
            {map.isEmpty ? (
                <MapCard map={map} />
            ) : isSelectMode ? (
                <MapCard map={map} />
            ) : (
                <Link href={`/maps/${slug}`} className="block h-full w-full">
                    <MapCard map={map} />
                </Link>
            )}
        </li>
    );
}

import Link from "next/link";
import Image from "next/image";
import slugify from "slugify";

export default function MapList({ mapData })  {

    const slug = slugify(mapData.displayName, { lower: true, strict: true });

    return (
        <li className={`relative rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-40 sm:h-48 ${mapData.isEmpty ? "opacity-50" : ""}`}>
            {mapData.isEmpty ? (
                <div className="relative h-full w-full">
                    <Image
                        src={mapData.splash}
                        alt={mapData.displayName}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                    />
                    <h2 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
                        {mapData.displayName}
                    </h2>
                </div>
            ) : (
                <Link href={`/maps/${slug}`} className="block h-full w-full">
                    <div className="relative h-full w-full">
                        <Image
                            src={mapData.splash}
                            alt={mapData.displayName}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                        <h2 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
                            {mapData.displayName}
                        </h2>
                    </div>
                </Link>
            )}

        </li>
    )
}



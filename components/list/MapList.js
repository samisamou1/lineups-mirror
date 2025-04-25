import Link from "next/link";
import Image from "next/image";
import slugify from "slugify";

const MapList = ({ map }) => {

    const slug = slugify(map.displayName, { lower: true, strict: true });

    return (
        <li className="relative rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-48">
            <Link href={`/maps/${slug}`}>
                <Image
                    src={map.splash}
                    alt={map.displayName}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                />

                <h2 className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
                    {map.displayName}
                </h2>
            </Link>
        </li>
    )
}

export default MapList;

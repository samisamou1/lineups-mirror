// components/MapList.js
import Link from "next/link";
import Image from "next/image";

const MapList = ({ map }) => {
    return (
        <li className="relative rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
            <Link href={`/maps/${map.uuid}`}>
                <div className="relative w-full h-48">
                    <Image
                        src={map.splash}
                        alt={map.displayName}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                        <h2 className="text-white text-2xl font-bold text-center">
                            {map.displayName}
                        </h2>
                    </div>
                </div>
            </Link>
        </li>
    )
}

export default MapList;

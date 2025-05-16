import Image from "next/image";

export default function MapCard({ map })  {

    return (
        <div className="relative h-full w-full">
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
        </div>
    )
}


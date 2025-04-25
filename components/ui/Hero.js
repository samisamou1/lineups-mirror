"use client";
import Image from "next/image";

export default function Hero({
     image,
     alt = "Image",
     height = "h-36 sm:h-48 md:h-62",
     children
 }) {
    return (
        <div className={`relative w-full ${height} mb-8 rounded-lg overflow-hidden shadow-lg`}>
            <Image
                src={image}
                alt={alt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center">
                {children}
            </div>
        </div>
    );
}


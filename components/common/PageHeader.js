"use client";

import Hero from "@/components/ui/Hero";

export default function PageHeader({
    title,
    slogan = false,
    image = "/images/valorant-banner.png",
    alt = "UwU LineupLab",
    styles = "h-36 sm:h-48 md:h-62",
    stylesH1 = "text-2xl sm:text-3xl md:text-4xl font-extrabold text-white text-center drop-shadow-lg",

 }) {
    return (
        <Hero image={image} alt={alt} styles={styles}>
            <div className="flex flex-col gap-3">
                <h1 className={stylesH1}>
                    {title}
                </h1>

                {slogan && (
                    <div className="inline-block px-4 py-2 bg-black/50 backdrop-blur-sm rounded-full mx-auto">
                        <p className="text-sm sm:text-base md:text-lg italic uppercase tracking-wider text-white text-center drop-shadow-md">
                            Expérimentez, testez, dominez
                        </p>
                    </div>
                )}


            </div>
        </Hero>
    );
}


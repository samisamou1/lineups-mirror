"use client";
import { useRef, useState, useEffect } from "react";
import DisplayLineups from "@/components/DisplayLineups";

export default function LineupList({ lineup }) {
    const containerRef = useRef(null);
    const [shouldPlay, setShouldPlay] = useState(false);

    useEffect(() => {
        if (!containerRef.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => setShouldPlay(entry.isIntersecting),
            { threshold: 0.5 }
        );
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={containerRef}
            className="flex flex-col lg:flex-row items-center justify-center gap-8 px-4 py-8 m-0"
        >
            {/* Texte */}
            <div className="w-full lg:w-1/4 text-center lg:text-left space-y-4 max-w-2xl">
                <h3 className="text-2xl font-bold">
                    {lineup.ability} – Site {lineup.site}
                </h3>
                <p>{lineup.description}</p>
                <p className="text-sm text-gray-500">Side : {lineup.side}</p>
            </div>

            {/* Vidéo principale + reveal */}
            <div className="w-full lg:w-3/4 relative aspect-video rounded-lg overflow-hidden shadow-lg">
                <DisplayLineups lineup={lineup} shouldPlay={shouldPlay} />

                { /* lineup.reveal && (
                    <div className="absolute top-4 right-4 w-150 aspect-video border-2 border-white shadow-lg rounded-md overflow-hidden">
                        <DisplayLineups lineup={lineup} reveal={true} shouldPlay={shouldPlay} />
                    </div>
                ) */}
            </div>
        </section>
    );
}

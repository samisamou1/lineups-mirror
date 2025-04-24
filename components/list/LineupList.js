"use client";
import { useRef, useState, useEffect } from "react";
import DisplayLineups from "@/components/DisplayLineups";
import InfoLineups from "@/components/InfoLineups";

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
            <div className="w-full lg:w-1/4 text-center lg:text-left space-y-4 max-w-2xl">
                <InfoLineups lineup={lineup} />
            </div>

            <div className="w-full lg:w-3/4 relative aspect-video rounded-lg overflow-hidden shadow-lg">
                <DisplayLineups lineup={lineup} shouldPlay={shouldPlay} />

            </div>
        </section>
    );
}

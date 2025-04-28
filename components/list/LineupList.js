"use client";
import React, { useRef, useState, useEffect } from "react";
import DisplayLineups from "@/components/DisplayLineups";
import InfoLineups from "@/components/InfoLineups";
import AgentPicker from "@/components/AgentPicker";
import {LineupProvider} from "@/components/context/LineupContext";

export default function LineupList({ lineup }) {
    const containerRef = useRef(null);
    const [shouldPlay, setShouldPlay] = useState(false);

    useEffect(() => {
        if (!containerRef.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => setShouldPlay(entry.isIntersecting),
            { threshold: 0.6 }
        );
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={containerRef}
            className="flex flex-col lg:flex-row items-center justify-center gap-8 px-4 py-8 m-0"
        >

            <LineupProvider lineup={lineup}>
                <div className="w-full lg:w-1/4 text-center lg:text-left space-y-4 max-w-2xl">
                    <InfoLineups />
                </div>

                <div className="w-full lg:w-3/4 relative aspect-video rounded-lg overflow-hidden shadow-lg">
                    <DisplayLineups shouldPlay={shouldPlay} />
                </div>
            </LineupProvider>

        </section>
    );
}

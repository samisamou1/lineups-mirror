"use client";
import React, { useRef, useState, useEffect } from "react";
import {SetupProvider} from "@/components/context/SetupContext";
import InfoSetups from "@/components/InfoSetups";
import DisplaySetups from "@/components/DisplaySetups";

export default function SetupList({ setup }) {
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
            className="flex flex-col lg:flex-row items-center justify-center gap-8 pt-8 m-0"
        >
            <SetupProvider setup={setup}>
                <div className="w-full lg:w-1/4 text-center lg:text-left space-y-4 max-w-2xl">
                    <InfoSetups />
                </div>

                <div className="w-full lg:w-3/4 relative aspect-video rounded-lg overflow-hidden shadow-lg">
                    <DisplaySetups shouldPlay={shouldPlay} />
                </div>
            </SetupProvider>

        </section>
    );
}

"use client";
import { useState } from "react";

export default function DisplayLineups({ lineup, reveal = false, shouldPlay }) {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    // Choix de la source : lineup.video ou lineup.reveal
    const sourceUrl = reveal ? lineup.reveal : lineup.video;

    // Extraction de l'ID YouTube
    let videoId = "";
    try {
        videoId = new URL(sourceUrl).searchParams.get("v") || "";
    } catch {
        videoId = "";
    }

    const embedUrl = videoId
        ? `https://www.youtube.com/embed/${videoId}?rel=0&mute=1&autoplay=${shouldPlay ? 1 : 0}&loop=1&playlist=${videoId}&controls=0&showinfo=0&modestbranding=1`
        : "";

    return (
        <div className="relative w-full h-0 pb-[56.25%] bg-black">
            {(!embedUrl || hasError) && (
                <div className="absolute inset-0 flex items-center justify-center text-white">
                    {hasError
                        ? "Erreur de chargement"
                        : reveal
                            ? "Reveal non disponible"
                            : "Vidéo non disponible"}
                </div>
            )}

            {embedUrl && !hasError && (
                <iframe
                    src={embedUrl}
                    title={`${lineup.ability} – site ${lineup.site}`}
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    onLoad={() => setIsLoading(false)}
                    onError={() => {
                        setHasError(true);
                        setIsLoading(false);
                    }}
                />
            )}

            {isLoading && !hasError && embedUrl && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
                    <span className="text-white text-sm">Chargement...</span>
                </div>
            )}
        </div>
    );
}

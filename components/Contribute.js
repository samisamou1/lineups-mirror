"use client";

import {Fragment, useState} from "react";
import Button from "@/components/ui/Button";
import Hero from "@/components/ui/Hero";
import PageHeader from "@/components/common/PageHeader";

export default function Contribute() {
    const [videos, setVideos] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [responseDebug, setResponseDebug] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");
        setResponseDebug(null);

        // Un lien par ligne
        const list = videos
            .split("\n")
            .map((v) => v.trim())
            .filter(Boolean);

        try {
            const res = await fetch("/api/contribute", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ videos: list, message }),
            });
            const json = await res.json();
            setResponseDebug(json);

            if (res.ok && json.ok) {
                setStatus("success");
                setVideos("");
                setMessage("");
            } else {
                setErrorMessage(json.error || "Erreur inconnue");
                setStatus("error");
            }
        } catch (err) {
            console.error("Fetch Error:", err);
            setErrorMessage(err.message);
            setStatus("error");
        }
    };

    return (

        <Fragment>

            <PageHeader title="Proposer une lineup" />

            <main className="px-3 md:px-6 py-6 md:py-8 min-h-[calc(100vh-60px-56px-248px-32px)] sm:min-h-[calc(100vh-60px-144px-52px)] md:min-h-[calc(100vh-60px-248px-52px)]">

                <form
                    onSubmit={handleSubmit}
                    className="max-w-xl mx-auto space-y-6 p-6 bg-white rounded-lg shadow"
                >

                    <div>
                        <label htmlFor="videos" className="block font-medium mb-1">
                            Liens vidéos <small>(un par ligne)</small>
                        </label>
                        <textarea
                            id="videos"
                            rows={4}
                            value={videos}
                            onChange={(e) => setVideos(e.target.value)}
                            className="w-full border rounded p-2"
                            placeholder="https://www.youtube.com/watch?v=…"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block font-medium mb-1">
                            Votre résumé / description
                        </label>
                        <textarea
                            id="message"
                            rows={5}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full border rounded p-2"
                            placeholder="Expliquez brièvement votre lineup…"
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={status === "loading"}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {status === "loading" ? "Envoi…" : "Envoyer ma proposition"}
                    </Button>

                    {/* Messages de retour */}
                    {status === "success" && (
                        <p className="text-green-600">
                            🎉 Merci ! Votre lineup a bien été soumise.
                        </p>
                    )}
                    {status === "error" && (
                        <p className="text-red-600">
                            ❌ Une erreur est survenue : {errorMessage}
                        </p>
                    )}

                    {/* Debug JSON brut */}
                    {responseDebug && (
                        <details className="mt-4 p-2 bg-gray-100 rounded">
                            <summary className="cursor-pointer font-medium">Voir debug response</summary>
                            <pre className="text-xs overflow-auto">
            {JSON.stringify(responseDebug, null, 2)}
          </pre>
                        </details>
                    )}
                </form>
            </main>

        </Fragment>



    );
}

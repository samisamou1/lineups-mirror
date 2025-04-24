import { NextResponse } from "next/server";

export async function GET() {
    try {
        // 1️⃣ Fetch côté serveur
        const upstream = await fetch(
            "https://games.samisamou.fr/lineups/lineup.json",
            { next: { revalidate: 3600 } }
        );
        if (!upstream.ok) {
            return NextResponse.json(
                { error: "Impossible de fetcher le fichier distant" },
                { status: upstream.status }
            );
        }
        const text = await upstream.text();

        // 2️⃣ On finit le texte par un `return lineups;`
        //    pour que la Function renvoie l'objet déclaré
        const wrapped = `${text}\nreturn lineups;`;

        // 3️⃣ On exécute le code JS dans une function et on récupère `lineups`
        let data;
        try {
            data = new Function(wrapped)();
        } catch (e) {
            console.error("Erreur d'évaluation du JS distant:", e);
            return NextResponse.json(
                { error: "Format de lineups invalide" },
                { status: 500 }
            );
        }

        // 4️⃣ On renvoie le JSON au client avec CORS permis
        return NextResponse.json(data, {
            status: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json",
            },
        });
    } catch (err) {
        console.error("Erreur interne du proxy:", err);
        return NextResponse.json(
            { error: "Erreur interne du proxy" },
            { status: 500 }
        );
    }
}

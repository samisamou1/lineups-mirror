
const BASE_URL = "https://valorant-api.com/v1";

export const getMaps = async () => {
    const res = await fetch(`${BASE_URL}/maps?language=fr-FR`, {
        headers: {
            "Accept-Language": "fr-FR"
        },
        next: { revalidate: 3600 }
    });

    if (!res.ok) {
        throw new Error("Erreur lors du chargement des maps");
    }

    return await res.json();


};

export const getCompetitiveMaps = async () => {
    const data = await getMaps();

    return data.data.filter((map) =>
        map.tacticalDescription !== null
    );
}

export const getAllMaps = async () => {
    const data = await getMaps();
    return data.data
}

export const getMapByUuid = async (uuid) => {

    const res = await fetch(`${BASE_URL}/maps/${uuid}`, {
        headers: {
            "Accept-Language": "fr-FR"
        },
        next: { revalidate: 3600 }
    });

    if (!res.ok) {
        throw new Error("Erreur lors du chargement de la map");
    }

    const data = await res.json();
    return data.data;
}

export const getAgents = async () => {
    const res = await fetch(`${BASE_URL}/agents?isPlayableCharacter=true&language=fr-FR`, {
        headers: {
            "Accept-Language": "fr-FR"
        },
        next: { revalidate: 3600 }
    });

    if (!res.ok) {
        throw new Error("Erreur lors du chargement des agents");
    }

    const data = await res.json();

    return data.data

}
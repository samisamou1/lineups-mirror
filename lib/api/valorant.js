import { fetchValorant } from "./client";

/**
 * Retourne l’ensemble des cartes (brut, avec status & data)
 */
export async function getMaps() {
    return fetchValorant("/maps?language=fr-FR");
}

/**
 * Filtre les cartes compétitives (celles ayant une tacticalDescription)
 */
export async function getCompetitiveMaps() {
    const { data } = await getMaps();

    return data.filter((map) =>
        map.tacticalDescription !== null
    );
}

/**
 * Retourne la liste des agents jouables
 */
export async function getAgents() {
    const { data } = await fetchValorant(
        "/agents?isPlayableCharacter=true&language=fr-FR"
    );
    return data;
}

/**
 * Pour une map donnée (nom exact), renvoie les agents valides (ayant une lineup)
 * filtrés ET triés par displayName.
 */
export async function getValidAgentsForMap() {

    const agents = await getAgents();

    return agents
        .sort((a, b) =>
            a.displayName.localeCompare(b.displayName, undefined, { sensitivity: "base" })
        );
}

/**
 * Pour une map donnée (nom exact), renvoie les agents valides (ayant une lineup)
 * filtrés ET triés par displayName.
 */
export async function getValidMapsForAgent() {
    const maps = await getCompetitiveMaps();


    return maps
        .sort((a, b) =>
            a.displayName.localeCompare(b.displayName, undefined, { sensitivity: "base" })
        );
}
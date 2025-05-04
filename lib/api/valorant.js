import slugify from "slugify";
import { fetchValorant } from "./client";
import { getLineupsForMap } from "@/lib/lineups";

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
export async function getValidAgentsForMap(mapName) {
    // 1) Récupère les lineups via votre utilitaire existant
    // const mapLineups = await getLineupsForMap(mapName);
    //const validSlugs = new Set(Object.keys(mapLineups));

    // 1.1) Récupère les slugs des agents ayant une lineup sur la map et n'est pas vide
    /*
    const validSlugs = new Set(
        Object.entries(mapLineups)
            .filter(([key, value]) => value.length > 0)
            .map(([key, value]) => slugify(key, { lower: true, strict: true }))
    );

     */

    // 2) Charge tous les agents
    const agents = await getAgents();



    // 3) Filtre & trie
    return agents
        //.filter((agent) => {
        //    const agentSlug = slugify(agent.displayName, { lower: true, strict: true });
        //    return validSlugs.has(agentSlug);
        //})
        .sort((a, b) =>
            a.displayName.localeCompare(b.displayName, undefined, { sensitivity: "base" })
        );
}
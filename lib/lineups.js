// lib/lineups.js
import slugify from "slugify";

/**
 * Récupère et parse le JS distant (lineup.js) en un objet `lineups`.
 */
async function fetchAllLineups() {
  const res = await fetch(
      "https://games.samisamou.fr/lineups/lineup.json",
      { cache: "no-store" }
  );
  if (!res.ok) {
    throw new Error(`Erreur HTTP ${res.status} sur lineup.js distant`);
  }
  const text = await res.text();

  // On colle un "return lineups;" à la fin pour récupérer la constante
  const fn = new Function(text + "\nreturn lineups;");
  const data = fn();
  if (typeof data !== "object") {
    throw new Error("Le format de lineup.js est invalide (pas d'objet).");
  }
  return data;
}

/**
 * Expose juste les callouts de la map demandée.
 */
export async function getLineupsForMap(mapName) {
  const all = await fetchAllLineups();
  const slug = slugify(mapName, { lower: true });
  return all[slug] || {};
}

import slugify from "slugify";
import lineups from "@/data/lineups.json";
import setups from "@/data/setups.json";

/**
 * Expose juste les callouts de la map demandée.
 */
export async function getLineupsForMap(mapName) {
  const slug = slugify(mapName, { lower: true });
  return (lineups[slug] || []);
}

export async function getSetupsForMap(mapName) {
  const slug = slugify(mapName, { lower: true });
  return (setups[slug] || []);
}

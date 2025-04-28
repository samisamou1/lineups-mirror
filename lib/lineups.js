import slugify from "slugify";
import lineups from "@/data/lineup.json";

/**
 * Expose juste les callouts de la map demandée.
 */
export async function getLineupsForMap(mapName) {
  const slug = slugify(mapName, { lower: true });
  return (lineups[slug] || []);
}

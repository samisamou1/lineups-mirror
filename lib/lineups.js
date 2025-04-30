import slugify from "slugify";
import lineups from "@/data/lineup.json";

/**
 * Expose juste les callouts de la map demandée.
 */
export async function getLineupsForMap(mapName) {
  const slug = slugify(mapName, { lower: true, strict: true })
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/secret-admin-x9jK/api`, {
    cache: 'no-store'        // pas de cache pour toujours avoir la dernière version
  })
  if (!res.ok) throw new Error('Impossible de charger les lineups')
  const data = await res.json()
  return data[slug] || {}
}

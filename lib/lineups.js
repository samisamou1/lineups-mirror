import { promises as fs } from 'fs'
import { join } from 'path'
import slugify from "slugify"
import { forEach } from "lodash"

const LINEUPS_PATH = join(process.cwd(), 'data', 'lineups.json')

async function readJSON(path) {
    try {
        const txt = await fs.readFile(path, 'utf-8')
        return JSON.parse(txt)
    } catch (e) {
        console.error(`❌ Erreur lecture fichier ${path}`, e)
        return {}
    }
}

export async function getLineups() {
    return await readJSON(LINEUPS_PATH)
}

export async function getLineupsByMap(mapName) {
    const slug = slugify(mapName, { lower: true })
    const lineups = await getLineups()
    return (lineups[slug] || [])
}

export async function getLineupsByAgents(agentName) {
    const slug = slugify(agentName, { lower: true })
    const lineups = await getLineups()
    let agentsList = []

    Object.entries(lineups).map(
        ([map, lineupsPerAgent]) => {
            if (lineupsPerAgent) {
                forEach(lineupsPerAgent, function (lineupsList, name) {
                    if (lineupsList.length === 0) return
                    if (name !== slug) return

                    agentsList.push({
                        map: map,
                        agentName: name,
                        lineups: lineupsList,
                    })
                })
            }
        }
    )

    return agentsList
}

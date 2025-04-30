import { promises as fs } from 'fs'
import { join } from 'path'
import { z } from 'zod'

const FILE = join(process.cwd(), 'data', 'lineup.json')

// Schéma Zod pour garantir l'intégrité du JSON
const Technique = z.record(z.string(), z.union([z.string(), z.number()]))
const Entry = z.object({
    id: z.number(),
    site: z.string(),
    side: z.string(),
    ability: z.string(),
    video: z.string().url(),
    description: z.string(),
    technique: Technique
})
const AgentMap = z.record(z.array(Entry))
const LineupSchema = z.record(AgentMap) // clés dynamiques pour les maps

async function readLineup() {
    const txt = await fs.readFile(FILE, 'utf-8')
    const data = JSON.parse(txt)
    LineupSchema.parse(data)
    return data
}

async function writeLineup(data) {
    LineupSchema.parse(data)
    await fs.writeFile(FILE, JSON.stringify(data, null, 2))
}

// GET    /secret-admin-x9jK/api
export async function GET() {
    const data = await readLineup()
    return new Response(JSON.stringify(data), { status: 200 })
}

// POST   /secret-admin-x9jK/api
// Crée une nouvelle entrée, génère automatiquement un ID unique, et crée map/agent si nécessaire
export async function POST(req) {
    const { map, agent, entry: clientEntry } = await req.json()
    const data = await readLineup()

    // Créer la map et l'agent si absents
    if (!data[map]) data[map] = {}
    if (!data[map][agent]) data[map][agent] = []

    // Générer ID unique (global)
    const allEntries = Object.values(data).flatMap(m => Object.values(m)).flat()
    const maxId = allEntries.reduce((max, e) => (e.id > max ? e.id : max), 0)
    const newId = maxId + 1

    // Construire la nouvelle entrée avec ID
    const newEntry = { ...clientEntry, id: newId }

    // Ajouter et persister
    data[map][agent].push(newEntry)
    await writeLineup(data)

    // Retourner la nouvelle entrée complète (avec ID)
    return new Response(JSON.stringify(newEntry), { status: 201 })
}

// PUT    /secret-admin-x9jK/api
export async function PUT(req) {
    const { map, agent, id, updates } = await req.json()
    const data = await readLineup()
    const list = data[map]?.[agent]
    if (!list) return new Response('Map ou agent non trouvé', { status: 404 })
    const idx = list.findIndex(e => e.id === id)
    if (idx === -1) return new Response('ID non trouvé', { status: 404 })
    list[idx] = { ...list[idx], ...updates }
    await writeLineup(data)
    return new Response(JSON.stringify(list[idx]), { status: 200 })
}

// DELETE /secret-admin-x9jK/api
export async function DELETE(req) {
    const { map, agent, id } = await req.json()
    const data = await readLineup()
    const list = data[map]?.[agent]
    if (!list) return new Response('Map ou agent non trouvé', { status: 404 })
    data[map][agent] = list.filter(e => e.id !== id)
    await writeLineup(data)
    return new Response(null, { status: 204 })
}

export const dynamic = 'force-dynamic'

import { promises as fs } from 'fs'
import { join } from 'path'
import { z } from 'zod'

const FILE = join(process.cwd(), 'data', 'lineups.json')

const Technique = z.record(z.string(), z.union([z.string(), z.number()]))
const Entry = z.object({
    id: z.number(),
    site: z.string(),
    side: z.string(),
    ability: z.string(),
    video: z.string().url(),
    description: z.string(),
    technique: Technique.optional()
})
const AgentMap = z.record(z.array(Entry))
const LineupSchema = z.record(AgentMap)

async function readLineup() {
    try {
        const txt = await fs.readFile(FILE, 'utf-8')
        const data = txt.trim() === '' ? {} : JSON.parse(txt)
        LineupSchema.parse(data)
        return data
    } catch (e) {
        console.error("❌ Erreur lecture JSON :", e)
        return {}
    }
}

async function writeLineup(data) {
    LineupSchema.parse(data)
    await fs.writeFile(FILE, JSON.stringify(data, null, 2))
}

export async function GET() {
    try {
        console.log("📥 GET route called")
        const data = await readLineup()
        return new Response(JSON.stringify(data), { status: 200 })
    } catch (e) {
        console.error("❌ GET error :", e)
        return new Response(JSON.stringify({ error: "Erreur serveur" }), { status: 500 })
    }
}

export async function POST(req) {
    try {
        const { map, agent, entry: clientEntry } = await req.json()
        const data = await readLineup()

        if (!data[map]) data[map] = {}
        if (!data[map][agent]) data[map][agent] = []

        const allEntries = Object.values(data).flatMap(m => Object.values(m)).flat()
        const maxId = allEntries.reduce((max, e) => (e.id > max ? e.id : max), 0)
        const newId = maxId + 1

        const newEntry = { ...clientEntry, id: newId }

        data[map][agent].push(newEntry)
        await writeLineup(data)

        return new Response(JSON.stringify(newEntry), { status: 201 })
    } catch (e) {
        console.error("❌ POST error :", e)
        return new Response(JSON.stringify({ error: "Erreur serveur POST" }), { status: 500 })
    }
}

export async function PUT(req) {
    try {
        const { map, agent, id, updates } = await req.json()
        const data = await readLineup()
        const list = data[map]?.[agent]
        if (!list) return new Response('Map ou agent non trouvé', { status: 404 })
        const idx = list.findIndex(e => e.id === id)
        if (idx === -1) return new Response('ID non trouvé', { status: 404 })

        list[idx] = { ...list[idx], ...updates }
        await writeLineup(data)
        return new Response(JSON.stringify(list[idx]), { status: 200 })
    } catch (e) {
        console.error("❌ PUT error :", e)
        return new Response(JSON.stringify({ error: "Erreur serveur PUT" }), { status: 500 })
    }
}

export async function DELETE(req) {
    try {
        const { map, agent, id } = await req.json()
        const data = await readLineup()
        const list = data[map]?.[agent]
        if (!list) return new Response('Map ou agent non trouvé', { status: 404 })

        data[map][agent] = list.filter(e => e.id !== id)
        await writeLineup(data)
        return new Response(null, { status: 204 })
    } catch (e) {
        console.error("❌ DELETE error :", e)
        return new Response(JSON.stringify({ error: "Erreur serveur DELETE" }), { status: 500 })
    }
}

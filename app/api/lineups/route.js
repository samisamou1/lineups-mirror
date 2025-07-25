// app/api/lineups/route.js
export const dynamic = 'force-dynamic'

import { promises as fs } from 'fs'
import { join } from 'path'

const FILE = join(process.cwd(), 'data', 'lineups.json')

export async function GET() {
    try {
        const txt = await fs.readFile(FILE, 'utf-8')
        const data = txt.trim() === '' ? {} : JSON.parse(txt)
        return new Response(JSON.stringify(data), { status: 200 })
    } catch (e) {
        console.error("❌ Erreur lecture lineups.json", e)
        return new Response(JSON.stringify({ error: "Erreur serveur" }), { status: 500 })
    }
}

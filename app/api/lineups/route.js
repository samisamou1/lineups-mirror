export const dynamic = "force-dynamic";

import { db } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query(`
      SELECT
        l.id,
        l.source_id,
        l.site,
        l.side,
        l.ability,
        l.video_url,
        l.description,
        l.technique,
        m.slug AS mapSlug,
        a.slug AS agentSlug
      FROM lineups l
      JOIN maps m ON m.id = l.map_id
      JOIN agents a ON a.id = l.agent_id
      ORDER BY m.slug, a.slug, l.id
    `);

    const data = {};
    for (const r of rows) {
      data[r.mapSlug] ??= {};
      data[r.mapSlug][r.agentSlug] ??= [];
      data[r.mapSlug][r.agentSlug].push({
        id: r.source_id ?? r.id,
        site: r.site,
        side: r.side,
        ability: r.ability,
        video: r.video_url,
        description: r.description,
        technique:
  r.technique == null
    ? undefined
    : typeof r.technique === "string"
      ? JSON.parse(r.technique)
      : r.technique,

      });
    }

    return new Response(JSON.stringify(data), { status: 200 });
  } catch (e) {
    console.error("❌ Erreur DB", e?.message, e);
    return new Response(JSON.stringify({ error: "Erreur serveur" }), { status: 500 });
    }

}

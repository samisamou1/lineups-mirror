export const dynamic = "force-dynamic";

import { z } from "zod";
import { db } from "@/lib/db"; // <-- ton pool mysql2/promise

/**
 * Schémas (validation entrée)
 */
const Technique = z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]));

const EntryCreate = z.object({
  site: z.string().optional().nullable(),
  side: z.string().optional().nullable(),
  ability: z.string(),
  video: z.string().url().optional().nullable(),
  description: z.string().optional().nullable(),
  technique: Technique.optional().nullable(),
});

const EntryUpdate = EntryCreate.partial();

const BodyCreate = z.object({
  map: z.string().min(1),     // slug map (ex: "ascent")
  agent: z.string().min(1),   // slug agent (ex: "sova")
  entry: EntryCreate,
});

const BodyUpdate = z.object({
  map: z.string().min(1).optional(),
  agent: z.string().min(1).optional(),
  id: z.number().int().positive(),
  updates: EntryUpdate,
});

const BodyDelete = z.object({
  map: z.string().min(1).optional(),
  agent: z.string().min(1).optional(),
  id: z.number().int().positive(),
});

/**
 * Helpers DB
 */
async function getOrCreateMapId(slug) {
  await db.query(
    `INSERT INTO maps (slug, display_name)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE display_name = display_name`,
    [slug, slug]
  );
  const [rows] = await db.query(`SELECT id FROM maps WHERE slug = ? LIMIT 1`, [slug]);
  return rows?.[0]?.id;
}

async function getOrCreateAgentId(slug) {
  await db.query(
    `INSERT INTO agents (slug, display_name)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE display_name = display_name`,
    [slug, slug]
  );
  const [rows] = await db.query(`SELECT id FROM agents WHERE slug = ? LIMIT 1`, [slug]);
  return rows?.[0]?.id;
}

/**
 * GET -> renvoie EXACTEMENT la même structure qu'avant :
 * { mapSlug: { agentSlug: [ {id, site, side, ability, video, description, technique}, ... ] } }
 */
export async function GET() {
  try {
    const [rows] = await db.query(`
      SELECT
        l.id,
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

      const technique =
        r.technique == null
          ? undefined
          : typeof r.technique === "string"
            ? JSON.parse(r.technique)
            : r.technique;

      data[r.mapSlug][r.agentSlug].push({
        id: r.id,
        site: r.site ?? "",
        side: r.side ?? "",
        ability: r.ability,
        video: r.video_url ?? "",
        description: r.description ?? "",
        technique,
      });
    }

    return new Response(JSON.stringify(data), { status: 200 });
  } catch (e) {
    console.error("❌ GET /api/lineups DB error:", e?.message, e);
    return new Response(JSON.stringify({ error: "Erreur serveur" }), { status: 500 });
  }
}

/**
 * POST -> ajoute un lineup (id auto-increment MySQL)
 * Body: { map, agent, entry }
 */
export async function POST(req) {
  try {
    const body = BodyCreate.parse(await req.json());
    const { map, agent, entry } = body;

    const mapId = await getOrCreateMapId(map);
    const agentId = await getOrCreateAgentId(agent);

    const techniqueJson =
      entry.technique == null ? null : JSON.stringify(entry.technique);

    const [result] = await db.query(
      `INSERT INTO lineups
        (map_id, agent_id, site, side, ability, video_url, description, technique)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        mapId,
        agentId,
        entry.site ?? null,
        entry.side ?? null,
        entry.ability,
        entry.video ?? null,
        entry.description ?? null,
        techniqueJson,
      ]
    );

    const newEntry = {
      id: result.insertId,
      site: entry.site ?? "",
      side: entry.side ?? "",
      ability: entry.ability,
      video: entry.video ?? "",
      description: entry.description ?? "",
      technique: entry.technique ?? undefined,
    };

    return new Response(JSON.stringify(newEntry), { status: 201 });
  } catch (e) {
    console.error("❌ POST /api/lineups error:", e?.message, e);
    return new Response(JSON.stringify({ error: "Erreur serveur POST" }), { status: 500 });
  }
}

/**
 * PUT -> update par id
 * Body: { id, updates, map?, agent? }
 * (map/agent restent optionnels pour garder compat avec ton front actuel)
 */
export async function PUT(req) {
  try {
    const body = BodyUpdate.parse(await req.json());
    const { id, updates, map, agent } = body;

    // Optionnel : si map/agent sont fournis, on vérifie que l'id correspond bien
    if (map || agent) {
      const [checkRows] = await db.query(
        `
        SELECT l.id, m.slug AS mapSlug, a.slug AS agentSlug
        FROM lineups l
        JOIN maps m ON m.id = l.map_id
        JOIN agents a ON a.id = l.agent_id
        WHERE l.id = ?
        LIMIT 1
        `,
        [id]
      );
      const row = checkRows?.[0];
      if (!row) return new Response("ID non trouvé", { status: 404 });
      if (map && row.mapSlug !== map) return new Response("Map non trouvée pour cet ID", { status: 404 });
      if (agent && row.agentSlug !== agent) return new Response("Agent non trouvé pour cet ID", { status: 404 });
    }

    const fields = [];
    const values = [];

    if ("site" in updates) { fields.push("site = ?"); values.push(updates.site ?? null); }
    if ("side" in updates) { fields.push("side = ?"); values.push(updates.side ?? null); }
    if ("ability" in updates) { fields.push("ability = ?"); values.push(updates.ability ?? null); }
    if ("video" in updates) { fields.push("video_url = ?"); values.push(updates.video ?? null); }
    if ("description" in updates) { fields.push("description = ?"); values.push(updates.description ?? null); }
    if ("technique" in updates) {
      fields.push("technique = ?");
      values.push(updates.technique == null ? null : JSON.stringify(updates.technique));
    }

    if (fields.length === 0) {
      return new Response(JSON.stringify({ error: "Aucun champ à mettre à jour" }), { status: 400 });
    }

    values.push(id);

    const [resUpdate] = await db.query(
      `UPDATE lineups SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    if (resUpdate.affectedRows === 0) return new Response("ID non trouvé", { status: 404 });

    // renvoyer l'entrée à jour
    const [rows] = await db.query(
      `
      SELECT id, site, side, ability, video_url, description, technique
      FROM lineups
      WHERE id = ?
      LIMIT 1
      `,
      [id]
    );

    const r = rows?.[0];
    const technique =
      r.technique == null
        ? undefined
        : typeof r.technique === "string"
          ? JSON.parse(r.technique)
          : r.technique;

    return new Response(
      JSON.stringify({
        id: r.id,
        site: r.site ?? "",
        side: r.side ?? "",
        ability: r.ability,
        video: r.video_url ?? "",
        description: r.description ?? "",
        technique,
      }),
      { status: 200 }
    );
  } catch (e) {
    console.error("❌ PUT /api/lineups error:", e?.message, e);
    return new Response(JSON.stringify({ error: "Erreur serveur PUT" }), { status: 500 });
  }
}

/**
 * DELETE -> supprime par id
 * Body: { id, map?, agent? }
 */
export async function DELETE(req) {
  try {
    const body = BodyDelete.parse(await req.json());
    const { id, map, agent } = body;

    // Optionnel : vérif map/agent si fournis (compat avec ancien front)
    if (map || agent) {
      const [checkRows] = await db.query(
        `
        SELECT l.id, m.slug AS mapSlug, a.slug AS agentSlug
        FROM lineups l
        JOIN maps m ON m.id = l.map_id
        JOIN agents a ON a.id = l.agent_id
        WHERE l.id = ?
        LIMIT 1
        `,
        [id]
      );
      const row = checkRows?.[0];
      if (!row) return new Response(null, { status: 204 }); // déjà supprimé
      if (map && row.mapSlug !== map) return new Response("Map non trouvée pour cet ID", { status: 404 });
      if (agent && row.agentSlug !== agent) return new Response("Agent non trouvé pour cet ID", { status: 404 });
    }

    await db.query(`DELETE FROM lineups WHERE id = ?`, [id]);
    return new Response(null, { status: 204 });
  } catch (e) {
    console.error("❌ DELETE /api/lineups error:", e?.message, e);
    return new Response(JSON.stringify({ error: "Erreur serveur DELETE" }), { status: 500 });
  }
}

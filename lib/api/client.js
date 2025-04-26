const BASE_URL = process.env.VALO_API_BASE || "https://valorant-api.com/v1";

const DEFAULT_HEADERS = {
    "Accept-Language": "fr-FR"
};
const DEFAULT_FETCH_OPTIONS = {
    headers: DEFAULT_HEADERS,
    next: { revalidate: 3600 }
};

/**
 * fetchValorant
 * @param {string} endpoint — chemin relatif à BASE_URL (ex. "/maps?language=fr-FR")
 * @param {RequestInit} [options] — options supplémentaires (body, method, etc.)
 * @returns {Promise<any>} — JSON parsé de la réponse
 */
export async function fetchValorant(endpoint, options = {}) {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...DEFAULT_FETCH_OPTIONS,
        ...options
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Valorant API error (${res.status}): ${text}`);
    }

    return res.json();
}

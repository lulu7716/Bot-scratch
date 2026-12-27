// Proxy limité aux endpoints publics Scratch utilisés par Scratch Scout.
// Pas de proxy générique : seules les routes autorisées ci-dessous sont acceptées.
export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Méthode non autorisée." });
  }

  const resource = typeof req.query.resource === "string" ? req.query.resource : "";
  const studioMatch = resource.match(/^\/studios\/(\d{1,12})\/(curators|managers)(?:\?limit=(\d{1,2})&offset=(\d{1,8}))?$/);
  const profileMatch = resource.match(/^\/users\/([a-zA-Z0-9_-]{1,30})\/profile$/);

  let upstream;
  if (studioMatch) {
    const limit = Number(studioMatch[3] || 40);
    const offset = Number(studioMatch[4] || 0);
    if (limit < 1 || limit > 40 || offset > 1000000) {
      return res.status(400).json({ error: "Paramètres de pagination invalides." });
    }
    upstream = `https://api.scratch.mit.edu/studios/${studioMatch[1]}/${studioMatch[2]}?limit=${limit}&offset=${offset}`;
  } else if (profileMatch) {
    upstream = `https://api.scratch.mit.edu/users/${encodeURIComponent(profileMatch[1])}/profile`;
  } else {
    return res.status(400).json({ error: "Ressource Scratch non autorisée." });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const upstreamResponse = await fetch(upstream, {
      method: "GET",
      headers: { Accept: "application/json", "User-Agent": "Scratch-Scout/1.0" },
      signal: controller.signal
    });
    const body = await upstreamResponse.text();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", profileMatch ? "public, s-maxage=300, stale-while-revalidate=600" : "public, s-maxage=60, stale-while-revalidate=120");
    if (upstreamResponse.status === 429) {
      const retryAfter = upstreamResponse.headers.get("Retry-After");
      if (retryAfter) res.setHeader("Retry-After", retryAfter);
    }
    return res.status(upstreamResponse.status).send(body || "{}");
  } catch (error) {
    const status = error.name === "AbortError" ? 504 : 502;
    return res.status(status).json({ error: "Scratch ne répond pas. Réessaie plus tard." });
  } finally {
    clearTimeout(timeout);
  }
}
// Optional privacy-minimal aggregate counter for Cloudflare Workers + D1.
// Counts app launch sessions, NOT unique people. No cookies, IDs, GPS or request payloads.
// Create a D1 database and run:
// CREATE TABLE IF NOT EXISTS stats (key TEXT PRIMARY KEY, value INTEGER NOT NULL);
// INSERT OR IGNORE INTO stats (key, value) VALUES ('launches', 0);
// Bind the database as env.DB. Set USAGE_COUNTER_URL in index.html to this Worker URL.

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store'
};

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method === 'POST') {
      await env.DB.prepare("INSERT INTO stats (key, value) VALUES ('launches', 1) ON CONFLICT(key) DO UPDATE SET value = value + 1").run();
      return Response.json({ ok: true }, { headers: cors });
    }
    if (request.method === 'GET') {
      const row = await env.DB.prepare("SELECT value FROM stats WHERE key = 'launches'").first();
      return Response.json({ launches: Number(row?.value || 0) }, { headers: cors });
    }
    return new Response('Method not allowed', { status: 405, headers: cors });
  }
};

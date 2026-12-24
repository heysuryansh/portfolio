// Shared helpers for the Instagram feed. Files starting with "_" are not routes.
// The token lives in a Vercel Global Config store (formerly Edge Config), under
// the key "ig_token", so the weekly refresh can replace it without a redeploy.
// IG_TOKEN is a fallback for first setup.

const GRAPH = 'https://graph.instagram.com';

function edgeConfig() {
  // The connection string looks like https://<host>/ecfg_xxx?token=yyy.
  // Vercel names the variable GLOBAL_CONFIG now; older stores use EDGE_CONFIG.
  const conn = process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG;
  if (!conn) return null;
  const u = new URL(conn);
  return { id: u.pathname.slice(1), readToken: u.searchParams.get('token'), origin: u.origin };
}

async function getToken() {
  const ec = edgeConfig();
  if (ec) {
    const r = await fetch(`${ec.origin}/${ec.id}/item/ig_token?token=${ec.readToken}`);
    if (r.ok) {
      const t = await r.json();
      if (t) return t;
    }
  }
  return process.env.IG_TOKEN || null;
}

async function saveToken(token) {
  const ec = edgeConfig();
  if (!ec || !process.env.VERCEL_API_TOKEN) return false;
  const r = await fetch(`https://api.vercel.com/v1/edge-config/${ec.id}/items`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${process.env.VERCEL_API_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: [{ operation: 'upsert', key: 'ig_token', value: token }] }),
  });
  return r.ok;
}

module.exports = { GRAPH, getToken, saveToken };

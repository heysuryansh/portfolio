// Shared helpers for the Instagram feed. Files starting with "_" are not routes.
// The token lives in Vercel Edge Config (key "ig_token") so the weekly refresh
// can replace it without a redeploy. IG_TOKEN is a fallback for first setup.

const GRAPH = 'https://graph.instagram.com';

function edgeConfig() {
  // EDGE_CONFIG looks like https://edge-config.vercel.com/ecfg_xxx?token=yyy
  if (!process.env.EDGE_CONFIG) return null;
  const u = new URL(process.env.EDGE_CONFIG);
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

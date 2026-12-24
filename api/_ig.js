// Shared helpers for the Instagram feed. Files starting with "_" are not routes.
// The token lives in a Vercel Global Config store (formerly Edge Config), under
// the key "ig_token", so it can be replaced without a redeploy. IG_TOKEN is a
// fallback.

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

module.exports = { getToken };

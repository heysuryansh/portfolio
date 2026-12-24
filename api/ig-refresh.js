// Weekly cron (see vercel.json). Instagram tokens last 60 days and a refresh
// returns a new token, so this swaps the stored one before it can expire.

const { GRAPH, getToken, saveToken } = require('./_ig');

module.exports = async (req, res) => {
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'unauthorised' });
  }
  const token = await getToken();
  if (!token) return res.status(503).json({ error: 'no token to refresh' });

  const r = await fetch(`${GRAPH}/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`).then((x) => x.json());
  if (!r.access_token) return res.status(502).json({ error: 'refresh failed', detail: r.error && r.error.message });

  const saved = await saveToken(r.access_token);
  res.status(saved ? 200 : 500).json({ saved, expiresInDays: Math.round(r.expires_in / 86400) });
};

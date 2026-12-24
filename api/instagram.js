// GET /api/instagram: the latest 12 posts from the connected Instagram account,
// for the "Ink, paper and a camera" grid on the homepage. The token never
// reaches the browser. Vercel's CDN caches the answer for an hour.

const { getToken } = require('./_ig');

const FIELDS = 'id,caption,media_type,media_url,thumbnail_url,permalink';
// @coolcom.in's Instagram account ID (public, shown in Meta's app dashboard).
const IG_USER_ID = process.env.IG_USER_ID || '17841401796724688';

// Meta issues two kinds of token. A business (system-user) token is read through
// graph.facebook.com by account ID; an Instagram-login token through
// graph.instagram.com as "me". Try the first, then the second.
const SOURCES = [`https://graph.facebook.com/${IG_USER_ID}`, 'https://graph.instagram.com/me'];

async function read(base, token) {
  const q = (path, fields) => fetch(`${base}${path}?fields=${fields}&access_token=${token}`).then((r) => r.json());
  const [me, media] = await Promise.all([q('', 'username,media_count'), q('/media', `${FIELDS}&limit=12`)]);
  const error = me.error || media.error;
  return error ? { error } : { me, media };
}

module.exports = async (req, res) => {
  const token = await getToken();
  if (!token) return res.status(503).json({ error: 'Instagram is not connected yet' });

  let got;
  for (const base of SOURCES) {
    got = await read(base, token);
    if (!got.error) break;
  }
  if (got.error) {
    // Meta's message says why (expired token, missing permission); it never contains the token.
    return res.status(502).json({ error: 'Instagram did not answer', detail: got.error.message, code: got.error.code });
  }

  const posts = (got.media.data || [])
    .map((p) => ({
      url: p.permalink,
      img: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url,
      type: p.media_type, // IMAGE, VIDEO or CAROUSEL_ALBUM
      alt: (p.caption || '').split('\n')[0].slice(0, 140),
    }))
    .filter((p) => p.img);

  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json({ username: got.me.username, count: got.me.media_count, posts });
};

// GET /api/instagram: the latest 12 posts from the connected Instagram account,
// for the "Ink, paper and a camera" grid on the homepage. The token never
// reaches the browser. Vercel's CDN caches the answer for an hour.

const { GRAPH, getToken } = require('./_ig');

const FIELDS = 'id,caption,media_type,media_url,thumbnail_url,permalink';

module.exports = async (req, res) => {
  const token = await getToken();
  if (!token) return res.status(503).json({ error: 'Instagram is not connected yet' });

  const q = (path, fields) => fetch(`${GRAPH}${path}?fields=${fields}&access_token=${token}`).then((r) => r.json());
  const [me, media] = await Promise.all([q('/me', 'username,media_count'), q('/me/media', `${FIELDS}&limit=12`)]);
  if (media.error || me.error) return res.status(502).json({ error: 'Instagram did not answer' });

  const posts = (media.data || [])
    .map((p) => ({
      url: p.permalink,
      img: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url,
      type: p.media_type, // IMAGE, VIDEO or CAROUSEL_ALBUM
      alt: (p.caption || '').split('\n')[0].slice(0, 140),
    }))
    .filter((p) => p.img);

  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json({ username: me.username, count: me.media_count, posts });
};

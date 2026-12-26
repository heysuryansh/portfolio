// GET /api/blog: titles, links and dates from the public Medium feed, newest first.
// The blog page uses it to show articles written after the last time tools/blog.py ran.
// LinkedIn has no public feed, so its posts are added in tools/blog/linkedin.json.
const FEED = 'https://medium.com/feed/@heysuryansh';
const pick = (xml, tag) => ((xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)) || [])[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '').trim();

module.exports = async (req, res) => {
  try {
    const r = await fetch(FEED, { headers: { 'user-agent': 'heysuryansh.vercel.app' } });
    if (!r.ok) throw new Error(`Medium answered ${r.status}`);
    const items = ((await r.text()).match(/<item>[\s\S]*?<\/item>/g) || []).map((x) => ({
      id: pick(x, 'guid').split('/').pop(), title: pick(x, 'title'), url: pick(x, 'link').split('?')[0], date: new Date(pick(x, 'pubDate')).toISOString().slice(0, 10),
    }));
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.status(200).json({ items });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
};

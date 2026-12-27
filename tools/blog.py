#!/usr/bin/env python3
"""Builds the blog: blog/index.html, one page per post, and the short Blog section on the home page.

  1. Save https://medium.com/feed/@heysuryansh as tools/blog/medium.xml
  2. Add new LinkedIn posts to tools/blog/linkedin.json (LinkedIn has no public feed)
  3. python3 tools/blog.py

Medium articles keep a canonical link to Medium. When the feed holds only a preview (member-only stories), the page shows the preview.
"""
import html, json, re, unicodedata
from datetime import date
from email.utils import parsedate_to_datetime
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; E = html.escape
TOPIC = {'3e4821e26ef5':'Collectibles','28de18fb3886':'Art market','f9ca29badf4a':'Collectibles','aea0967f5a87':'Philosophy','1b8803b9dee6':'AI tools','ea674d2a7d31':'AI tools','9d98626a217c':'Collectibles','79a4c7e6583f':'Case study','244e23c8c4ab':'Product','e73e4d8e7400':'UX'}
TITLE = {'3e4821e26ef5':'Pokémon TCG in 2026','79a4c7e6583f':'Exploring Instagram’s Algorithmic Bias Towards Attractive Women and Its Impact on Users'}
ICO = lambda p, c='ico': f'<svg class="{c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>'
ARROW = ICO('<path d="M6 19L19 6M19 6V18.48M19 6H6.52"/>')
NEXT = ICO('<path d="M3 12H21M21 12L12.5 3.5M21 12L12.5 20.5"/>')
SRC = {'Medium':ICO('<path d="M7.5 17a5 5 0 1 0 0-10a5 5 0 0 0 0 10ZM16 16.5c1.1 0 2-2 2-4.5s-.9-4.5-2-4.5s-2 2-2 4.5s.9 4.5 2 4.5ZM21 16V8"/>','src'),
       'LinkedIn':ICO('<path d="M21 8V16C21 18.76 18.76 21 16 21H8C5.24 21 3 18.76 3 16V8C3 5.24 5.24 3 8 3H16C18.76 3 21 5.24 21 8Z"/><path d="M7 17V10M11 17V13.75M11 10V13.75M11 13.75C11 10 17 10 17 13.75V17M7 7.01L7.01 6.999"/>','src')}

def slug(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    return s if len(s) < 62 else s[:62].rsplit('-', 1)[0]
def strip(h): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()
def when(d): return f'{d.day} {d.strftime("%b %Y")}'

def medium():
    out = []
    for it in re.findall(r'<item>.*?</item>', (ROOT/'tools/blog/medium.xml').read_text(), re.S):
        g = lambda t: re.sub(r'<!\[CDATA\[|\]\]>', '', (re.search(rf'<{t}[^>]*>(.*?)</{t}>', it, re.S) or [0, ''])[1]).strip()
        pid = g('guid').split('/')[-1]; b = g('content:encoded'); deck = ''
        cover = (re.search(r'<img[^>]*src="https://cdn-images-1\.medium\.com/max/\d+/([^"]+)"', html.unescape(it)) or [0, ''])[1]
        title = TITLE.get(pid) or re.sub(r'[\u200b-\u200d\ufeff]', '', html.unescape(g('title'))).strip()
        if b:
            b = re.sub(r'<img src="https://medium.com/_/stat[^>]*>', '', b); b = re.sub(r'(<hr>)?<p><a[^>]*>[^<]*</a> was originally published in .*$', '', b, flags=re.S)
            b = re.sub(r'^<h3><strong>[^<]*</strong></h3>(<p>Reading time[^<]*</p>)?', '', b)
            m = re.match(r'<h4>(.*?)</h4>', b, re.S)
            if m: deck = strip(m[1]); b = b[m.end():]
            b = re.sub(r'<(/?)h3>', r'<\1h2>', b); b = re.sub(r'<(/?)h4>', r'<\1h3>', b)
            b = re.sub(r'<h([23])><strong>(.*?)</strong></h\1>', r'<h\1>\2</h\1>', b, flags=re.S)
            if '<h2>' not in b: b = b.replace('<h3>', '<h2>').replace('</h3>', '</h2>')
            def frame(m):
                u = re.search(r'[?&;]url=([^&"]+)', html.unescape(m[0])); u = u and re.sub(r'%([0-9A-F]{2})', lambda x: chr(int(x[1], 16)), u[1])
                return f'<p><a class="btn btn-line vid" href="{E(u)}" rel="noopener">Watch the video on YouTube {ARROW}</a></p>' if u and 'youtu' in u else ''
            b = re.sub(r'<figure>\s*<iframe.*?</iframe>.*?</figure>|<iframe.*?</iframe>(<a href="https://medium.com/media[^>]*>[^<]*</a>)?', frame, b, flags=re.S)
            b = re.sub(r'<a href="https://medium.com/media/[^>]*>[^<]*</a>', '', b)
            def fig(m):
                c = re.search(r'<figcaption>(.*?)</figcaption>', m[0], re.S); s = re.search(r'src="([^"]+)"', m[0])
                if not s: return ''
                alt = strip(c[1]) if c else ''
                return f'<figure><img src="{E(s[1])}" alt="{E("" if alt.startswith("http") else alt)}" loading="lazy" decoding="async">' + (f'<figcaption>{c[1]}</figcaption>' if c else '') + '</figure>'
            b = re.sub(r'<figure>.*?</figure>', fig, b, flags=re.S); b = b.replace('<a href=', '<a rel="noopener" href='); b = re.sub(r'<p>\s*</p>', '', b)
        else:
            deck = strip((re.search(r'medium-feed-snippet">(.*?)</p>', it, re.S) or [0, ''])[1])
        out.append(dict(src='Medium', id=pid, url=g('link').split('?')[0], date=parsedate_to_datetime(g('pubDate')).date(), title=title, deck=deck, body=b, topic=TOPIC.get(pid, 'Article'), slug=slug(title), img=cover and 'https://cdn-images-1.medium.com/max/640/' + cover))
    return out

def linkedin():
    link = lambda t: re.sub(r'https://\S+', lambda m: f'<a rel="noopener" href="{m[0]}">{m[0][8:]}</a>', E(t, quote=False)); out = []
    for p in json.loads((ROOT/'tools/blog/linkedin.json').read_text()):
        b = ''
        for para in p['text'].split('\n\n'):
            L = para.split('\n')
            if re.match(r'\d+\. ', L[0]): b += '<ol>' + ''.join('<li>' + link(re.sub(r'^\d+\. ', '', x)) + '</li>' for x in L) + '</ol>'
            elif L[0].startswith('- '): b += '<ul>' + ''.join(f'<li>{link(x[2:])}</li>' for x in L) + '</ul>'
            else: b += '<p>' + '<br>'.join(link(x) for x in L) + '</p>'
        out.append(dict(src='LinkedIn', id=p.get('id', p['slug']), url=p.get('url') or f"https://www.linkedin.com/feed/update/urn:li:activity:{p['id']}/", date=date.fromisoformat(p['date']), title=p['title'], deck='', body=b, topic=p['topic'], slug=p['slug'], img=f"/media/blog/{p['slug']}.webp" if (ROOT/f"media/blog/{p['slug']}.webp").exists() else ''))
    return out

posts = sorted(medium() + linkedin(), key=lambda p: (p['date'], p['id']), reverse=True)
assert len({p['slug'] for p in posts}) == len(posts)
for p in posts: p['min'] = max(1, round(len(strip(p['body']).split()) / 220)) if p['body'] else 0

def meta(p): return f'<b>{SRC[p["src"]]}{p["src"]}</b><span>{E(p["topic"])}</span><time datetime="{p["date"]}">{when(p["date"])}</time>' + (f'<span>{p["min"]} min read</span>' if p['min'] else '<span>Preview</span>')
# the picture from the post itself. Under it sits the source's icon, which shows if there is no picture or it cannot load
def thumb(p): return f'<span class="th" aria-hidden="true">{SRC[p["src"]]}' + (f'<img src="{E(p["img"])}" alt="" width="480" height="360" loading="lazy" decoding="async" onerror="this.remove()">' if p['img'] else '') + '</span>'
BACK = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12H3M3 12L11.5 3.5M3 12L11.5 20.5"/></svg>'
def back(href, text): return f'<a class="b-back" href="{href}">{BACK}{text}</a>'
# LinkedIn text has no pictures of its own, so its cover opens the post. A Medium preview shows the full cover
def cover(p): return f'<figure class="cov cov-s"><img src="{p["img"]}" alt="" width="480" height="360" decoding="async"></figure>' if p['src'] == 'LinkedIn' and p['img'] else ''
def row(p, base): return f'<li data-src="{p["src"]}" data-id="{p["id"]}"><a class="b-r" href="{base}{p["slug"]}.html">{thumb(p)}<span class="t">{E(p["title"], quote=False)}</span><span class="m">{meta(p)}</span><span class="go" aria-hidden="true">{NEXT}</span></a></li>'

resume = (ROOT/'work/studio.html').read_text()
HEADER = re.sub(r'<nav class="sh-crumb".*?</nav>', '%CRUMB%', re.search(r'<header class="sh">.*?</header>', resume, re.S)[0], flags=re.S)
FONTS = re.search(r'<style>@font-face.*?</style>', (ROOT/'resume.html').read_text(), re.S)[0].replace('url(fonts/', 'url(../fonts/')
def page(title, desc, crumb, body, extra='', shape=''):
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)} · Suryansh Srivastava</title><meta name="description" content="{E(desc)}"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">{extra}
<link rel="icon" href="../favicon.ico" sizes="32x32"><link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="../apple-touch-icon.png"><script src="../js/favicon.js" defer></script>
{FONTS}
<link rel="stylesheet" href="../css/theme.css"><script src="../js/theme.js"></script><link rel="stylesheet" href="../css/site-header.css"><link rel="stylesheet" href="../css/blog.css"></head>
<body><a class="skip" href="#main">Skip to content</a>
{HEADER.replace('%CRUMB%', crumb)}
<main class="bw" id="main" tabindex="-1">
{body}
</main>
<footer class="bw"><div class="b-foot"><span>© 2026 Suryansh Srivastava</span><a href="/#blog">Back to the home page</a></div></footer>
<script src="../js/site-header.js"></script>{shape}</body></html>
'''
def crumb(*c): return '<nav class="sh-crumb" aria-label="Breadcrumb">' + ''.join('<span aria-hidden="true">/</span>' + (f'<a href="{u}">{E(t)}</a>' if u else f'<span aria-current="page">{E(t)}</span>') for t, u in c) + '</nav>'

out = ROOT/'blog'; out.mkdir(exist_ok=True)
for f in out.glob('*.html'): f.unlink()
for i, p in enumerate(posts):
    cta = f'Read it on {p["src"]}' if p['body'] else f'Read the full article on {p["src"]}'; btn = f'<a class="btn" href="{E(p["url"])}" rel="noopener">{cta} {ARROW}</a>'
    short = p['src'] == 'LinkedIn' and p['min'] < 3; more = [q for q in posts if q is not p and q['topic'] == p['topic']][:3]; more += [q for q in posts if q is not p and q not in more][:3 - len(more)]
    body = f'<header class="bp-top">{back("/blog/index.html", "All posts")}<p class="m">{meta(p)}</p><h1>{E(p["title"], quote=False)}</h1>' + (f'<p class="deck">{E(p["deck"], quote=False)}</p>' if p['deck'] else '') + btn + '</header>'
    if p['body']: body += f'\n<article class="bp">{cover(p)}{p["body"].replace("<p>", chr(60)+"p>") if not short else p["body"]}</article>\n<div class="bp-end"><p>First published on {p["src"]}. Comments are open there.</p>{btn}</div>'
    else: body = body.replace('<header class="bp-top">', '<header class="bp-top bp-pre">') + (f'\n<div class="bp bp-cov"><figure class="cov"><img src="{E(p["img"].replace("/max/640/", "/max/1200/"))}" alt="" decoding="async"></figure></div>' if p['img'] else '') + '\n<p class="b-note">Medium shares only a preview of this one. The full article is there.</p>'
    body += '\n<section class="b-more"><h2 class="b-h">More to read</h2><ul class="b-l">' + ''.join(row(q, '/blog/') for q in more) + '</ul></section>'
    body += '\n<script>/* a picture that cannot load leaves no hole */document.querySelectorAll(".bp img").forEach(function(i){function f(){i.closest("figure").hidden=true}i.addEventListener("error",f);if(i.complete&&!i.naturalWidth&&i.loading!=="lazy")f()})</script>'
    desc = (p['deck'] or strip(p['body']))[:155]
    (out/f'{p["slug"]}.html').write_text(page(p['title'], desc, crumb(('Blog', '/blog/index.html'), (p['title'], None)), body, f'<link rel="canonical" href="{E(p["url"])}">' if p['src'] == 'Medium' else ''))

n = lambda s: sum(p['src'] == s for p in posts)
body = f'''<header class="b-top">{back("/", "Home")}<h1>Blog</h1><p>Notes on design systems, AI and the things I collect. First published on Medium and LinkedIn.</p></header>
<div class="b-f" role="group" aria-label="Filter by source"><button type="button" aria-pressed="true" data-f="">All<sup>{len(posts)}</sup></button><button type="button" aria-pressed="false" data-f="Medium">Medium<sup>{n("Medium")}</sup></button><button type="button" aria-pressed="false" data-f="LinkedIn">LinkedIn<sup>{n("LinkedIn")}</sup></button></div>
<ul class="b-l" id="posts" style="margin-bottom:clamp(56px,7vw,104px)">
''' + '\n'.join(row(p, '/blog/') for p in posts) + '''
</ul>
<script>
(function(){
  var list=document.getElementById('posts'),bs=[].slice.call(document.querySelectorAll('.b-f button')),now='';
  function show(){[].forEach.call(list.children,function(li){li.hidden=!!now&&li.dataset.src!==now});bs.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.f===now))})}
  bs.forEach(function(b){b.addEventListener('click',function(){now=b.dataset.f;show()})});
  /* articles newer than this page: listed at once, and they open on Medium until the page is rebuilt */
  fetch('/api/blog').then(function(r){return r.ok?r.json():null}).then(function(d){
    if(!d||!d.items)return;var model=list.querySelector('[data-src=Medium]');
    d.items.reverse().forEach(function(p){
      if(!p.id||list.querySelector('[data-id="'+p.id+'"]')||!/^https:\\/\\/medium\\.com\\//.test(p.url))return;
      var li=model.cloneNode(true),m=li.querySelector('.m');li.dataset.id=p.id;li.querySelector('a').href=p.url;li.querySelector('.t').textContent=p.title;var im=li.querySelector('.th img');im&&im.remove();
      while(m.children.length>1)m.lastChild.remove();var t=document.createElement('time');t.dateTime=p.date;t.textContent=new Date(p.date+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});m.append(t);list.prepend(li)});
    show();
  }).catch(function(){});
})();
</script>'''
(out/'index.html').write_text(page('Blog', 'Notes on design systems, AI and collecting, from Medium and LinkedIn.', crumb(('Blog', None)), body, shape='<script src="../js/points.js" data-shape="quote" data-scale=".8" data-soft=".6" data-alpha=".6" defer></script>'))

# the short Blog section: the three newest posts, used on the home page and the Work page
LATEST = 3
def mini(p): return f'<li><a href="/blog/{p["slug"]}.html">{thumb(p)}<span class="hb-b"><span class="hb-t">{E(p["title"], quote=False)}</span><span class="hb-m">{p["src"]}, <time datetime="{p["date"]}">{when(p["date"])}</time></span></span></a></li>'
CSS = """<style>
.hb-l{list-style:none;margin:0 0 28px;padding:0;border-top:.5px solid var(--ink)}
.hb-l li{border-bottom:.5px solid var(--line)}
.hb-l a{display:grid;grid-template-columns:120px minmax(0,1fr);gap:20px;align-items:center;padding:16px 0;color:var(--ink);text-decoration:none}
.hb-l .th{position:relative;display:grid;place-items:center;aspect-ratio:4/3;overflow:hidden;border-radius:var(--r-s);background:color-mix(in srgb,var(--sky) 20%,var(--bg));color:var(--ink2)}
.hb-l .th .src{width:24px;height:24px}.hb-l .th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hb-t,.hb-m{display:block}
.hb-t{font-size:var(--fs-lead);line-height:1.35;font-weight:600;letter-spacing:-.01em;text-wrap:balance;text-decoration:underline transparent;text-decoration-thickness:1px;text-underline-offset:4px}
.hb-l a:hover .hb-t{text-decoration-color:currentColor}
.hb-m{margin-top:6px;font-size:var(--fs-small);line-height:1.5;font-weight:400;color:var(--mut)}
@media (min-width:1100px) and (hover:hover) and (pointer:fine){.home .hb{margin-right:140px}}
@media (max-width:560px){.hb-l a{grid-template-columns:96px minmax(0,1fr);gap:14px;padding:14px 0}.hb-t{font-size:var(--fs-body)}}
</style>"""
sec = f'''<!-- blog: made by tools/blog.py -->
<section id="blog" class="wrap block">{CSS}<div class="split" style="display:grid;grid-template-columns:1fr 1.4fr;gap:64px"><div><h2 class="h3 wr">Blog</h2><p class="b-in" style="margin:24px 0 0">Notes on design systems, AI and the things I collect.</p></div>
<div class="hb"><ul class="hb-l">
{chr(10).join(mini(p) for p in posts[:LATEST])}
</ul><a class="btn btn-solid" href="/blog/index.html">See all {len(posts)} posts</a></div></div></section>
<!-- /blog -->
'''
for f, end in (('index.html', '<section id="contact"'), ('work/index.html', '</main>')):
    home = (ROOT/f).read_text(); home = re.sub(r'<!-- blog: made.*?<!-- /blog -->\n', '', home, flags=re.S); i = home.index(end); home = home[:i] + sec + home[i:]
    (ROOT/f).write_text(home)
print(len(posts), 'posts;', [(p['slug'], p['min']) for p in posts])

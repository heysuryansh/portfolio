/* Shared header: glass on scroll, and on case pages a Work menu listing every case study. */
(function(){var h=document.querySelector('.sh');if(!h)return;
function f(){h.classList.toggle('glass',scrollY>24)}f();addEventListener('scroll',f,{passive:true});
var C=[['raven-design-system','Raven Design System','Design system'],['near-miss-reporting','Near-miss reporting','Safety reporting'],
 ['raven-copilot','Raven Copilot','AI assistant'],['coolcom-design-system','Coolcom','Brand and system'],['studio','Studio','Agentic video'],['flexcloud','FlexCloud','Client work'],
 ['design-inspire','Design Inspire','Identity and event'],['valuater','Valuater','Personal'],['bhumicheck','BhūmiCheck','Personal'],['ess','ESS','Suggestions']];
var link=h.querySelector('.sh-nav a[href="/work/index.html"]');if(!link)return;
var here=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
var cs=C.some(function(c){return c[0]===here})&&h.querySelector('.sh-crumb'); /* case pages list every case; other pages get the menu on phones only */
var b=document.createElement('button');b.type='button';b.className='sh-work';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','sh-menu');
b.innerHTML=(cs?'<span class="sh-l">Work <span class="sh-cnt">10</span></span>':'')+'<span class="sh-s">Menu</span><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9L12 15L18 9"/></svg>';
if(cs)link.replaceWith(b);else{b.className+=' sh-ph';link.classList.add('sh-wk');link.before(b)}
var m=document.createElement('nav');m.className='sh-menu';m.id='sh-menu';m.setAttribute('aria-label',cs?'Case studies':'Menu');if(!cs)m.className+=' sh-ph';
var about=h.querySelector('.sh-nav a[href$="about.html"]'),more='<div class="sh-more"><a href="/about.html"'+(here==='about'?' aria-current="page"':'')+'>About</a><a href="/resume.html"'+(here==='resume'?' aria-current="page"':'')+'>Resume</a></div>';
m.innerHTML=cs?C.map(function(c,i){return '<a href="/work/'+c[0]+'.html"'+(c[0]===here?' aria-current="page"':'')+'><i>'+(i<9?'0':'')+(i+1)+'</i><b>'+c[1]+'</b><em>'+(c[0]===here?'You are here':c[2])+'</em></a>'}).join('')+'<a class="all" href="/work/index.html">All work</a>'+more:'<a class="sh-one" href="/work/index.html"'+(link.hasAttribute('aria-current')?' aria-current="page"':'')+'>Work</a>'+more;
h.appendChild(m);
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))}
b.addEventListener('click',function(e){e.stopPropagation();var o=!m.classList.contains('open');set(o);if(o){var a=m.querySelector('a');a&&a.focus({preventScroll:true})}});
document.addEventListener('click',function(e){if(!m.contains(e.target)||e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
m.addEventListener('focusout',function(e){if(!m.contains(e.relatedTarget)&&e.relatedTarget!==b)set(false)});
})();
/* Case pages with a side menu: when it scrolls away, the same links dock under the header until the last section arrives */
(function(){var h=document.querySelector('.sh'),t=document.querySelector('main.fixed .toc');if(!h||!t)return;
var bar=document.createElement('nav'),L=[];bar.className='sh-toc';bar.setAttribute('aria-label','Sections on this page');
[].forEach.call(t.querySelectorAll('a[href^="#"]'),function(a){var s=document.getElementById(a.getAttribute('href').slice(1));if(!s)return;
 var c=document.createElement('a');c.href=a.getAttribute('href');c.textContent=a.textContent;bar.appendChild(c);s.classList.add('toc-to');L.push([s,c])});
if(L.length<2)return;
h.querySelector('.sh-in').after(bar);
var now=null,raf=0;
function f(){raf=0;var cur=L[0];
 L.forEach(function(l){if(l[0].getBoundingClientRect().top<=innerHeight*.4)cur=l});
 bar.classList.toggle('on',t.getBoundingClientRect().bottom<72&&L[L.length-1][0].getBoundingClientRect().top>200);
 if(cur!==now){if(now)now[1].removeAttribute('aria-current');now=cur;cur[1].setAttribute('aria-current','true');
  bar.scrollLeft=cur[1].offsetLeft-(bar.clientWidth-cur[1].offsetWidth)/2}}
function q(){if(!raf)raf=requestAnimationFrame(f)}
f();addEventListener('scroll',q,{passive:true});addEventListener('resize',q,{passive:true});addEventListener('load',q);
})();
/* Fetch the next page ahead of the click: on hover or touch, same-site links only */
(function(){
  var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
  if(window.HTMLScriptElement&&HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){
    var s=document.createElement('script');s.type='speculationrules';
    s.textContent=JSON.stringify({prefetch:[{where:{and:[{href_matches:'/*'},{not:{href_matches:'/*.pdf'}}]},eagerness:'moderate'}]});
    document.head.appendChild(s);return}
  var seen={};
  function warm(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.hasAttribute('download')||/\.pdf$/.test(a.pathname))return;
    var u=a.href.split('#')[0];if(seen[u]||u===location.href.split('#')[0])return;seen[u]=1;
    var l=document.createElement('link');l.rel='prefetch';l.href=u;document.head.appendChild(l)}
  document.addEventListener('mouseover',warm,{passive:true});document.addEventListener('touchstart',warm,{passive:true});
})();
/* Rows that scroll sideways and hold no link can be reached and moved with the keyboard, only while they scroll */
(function(){var R=[].slice.call(document.querySelectorAll('.mrow,.kg'));if(!R.length)return;
function f(){R.forEach(function(e){if(e.scrollWidth>e.clientWidth+4){e.tabIndex=0;e.setAttribute('role','group');e.setAttribute('aria-label','Live screens, scroll sideways')}
 else{e.removeAttribute('tabindex');e.removeAttribute('role');e.removeAttribute('aria-label')}})}
f();addEventListener('resize',f,{passive:true});addEventListener('load',f);
 if(window.ResizeObserver){var o=new ResizeObserver(f);R.forEach(function(e){o.observe(e);if(e.firstElementChild)o.observe(e.firstElementChild)})}})();

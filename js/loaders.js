/* Dot loaders: one dot family, one orange accent. Our own code. */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
function acc(a){return 'rgba(250,93,41,'+a+')'}
function ink(a){return 'rgba(34,34,34,'+a+')'}
function sphere(n){var p=[],g=Math.PI*(3-Math.sqrt(5));for(var i=0;i<n;i++){var y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=g*i;p.push([Math.cos(a)*r,y,Math.sin(a)*r])}return p}
function rot(p,ry,rx){var X=p[0]*Math.cos(ry)+p[2]*Math.sin(ry),Z=-p[0]*Math.sin(ry)+p[2]*Math.cos(ry),Y=p[1]*Math.cos(rx)-Z*Math.sin(rx);Z=p[1]*Math.sin(rx)+Z*Math.cos(rx);return[X,Y,Z]}
function dot(x,X,Y,r,c){x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}
function canvas(w,h){var c=document.createElement('canvas'),d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';c.style.display='block';var x=c.getContext('2d');x.scale(d,d);return{c:c,x:x,w:w,h:h}}
function run(L,draw){var t0=performance.now();(function f(now){if(!L.c.isConnected)return;L.x.clearRect(0,0,L.w,L.h);draw(L,(now-t0)/1000);if(!RM)requestAnimationFrame(f)})(t0)}
var CSS='.dl-ov{position:fixed;inset:0;z-index:9999;background:#F8F8F8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;font-family:"Inter Tight",system-ui,sans-serif;color:#222;transition:opacity .4s cubic-bezier(.65,0,.35,1)}.dl-ov .n{font-size:13px;letter-spacing:.02em}.dl-ov .p{font-size:12px;color:#8a8a8a;font-variant-numeric:tabular-nums}.dl-ov.out{opacity:0;pointer-events:none}.dl-ov .l{font-size:13px;text-align:center;padding:0 24px}';
function style(){if(document.getElementById('dl-css'))return;var s=document.createElement('style');s.id='dl-css';s.textContent=CSS;document.head.appendChild(s)}

/* 1. First visit on the home page: dots gather into a sphere, 000 to 100, at most 1.6s, once per visit */
function firstVisit(){
  try{if(sessionStorage.getItem('dl-seen'))return;sessionStorage.setItem('dl-seen','1')}catch(e){return}
  style();var ov=document.createElement('div');ov.className='dl-ov';ov.setAttribute('aria-hidden','true');
  ov.innerHTML='<div class="c"></div><div class="n">Suryansh Srivastava</div><div class="p">000</div>';
  document.documentElement.appendChild(ov);
  var L=canvas(120,84);ov.querySelector('.c').appendChild(L.c);
  var pts=sphere(150),seed=7,rnd=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
  var scat=pts.map(function(){return[(rnd()*2-1)*1.9,(rnd()*2-1)*1.3,rnd()*2-1]});
  var pct=ov.querySelector('.p'),t0=performance.now(),D=RM?1:1100,done=null;
  run(L,function(L,t){var k=RM?1:ease(Math.min(1,(performance.now()-t0)/D)),R=Math.min(L.w,L.h)*.36,ry=RM?.6:t*.9,o=[];
    pts.forEach(function(p,i){var s=scat[i],q=[s[0]+(p[0]-s[0])*k,s[1]+(p[1]-s[1])*k,s[2]+(p[2]-s[2])*k],r=rot(q,ry*k,-.35*k);o.push([r[0],r[1],r[2],p[1]])});
    o.sort(function(a,b){return a[2]-b[2]});
    var band=done!==null&&!RM?-Math.cos(Math.min(1,(performance.now()-done)/400)*Math.PI):null;
    o.forEach(function(v){var d=(v[2]+1)/2,a=(.2+.8*d)*(.35+.65*k),r=(.6+.8*d)*Math.max(1,R/26),hot=band===null?0:Math.max(0,1-Math.abs(v[3]-band)/.18);
      dot(L.x,L.w/2+v[0]*R,L.h/2+v[1]*R,r*(1+.3*hot),hot>.05?acc(Math.min(1,a+hot)):ink(a))})});
  (function f(now){var p=Math.min(1,(now-t0)/D);pct.textContent=String(Math.round(ease(p)*100)).padStart(3,'0');
    if(p<1)requestAnimationFrame(f);else{done=performance.now();setTimeout(function(){ov.classList.add('out');setTimeout(function(){ov.remove()},450)},RM?0:350)}})(t0);
}

/* 2. Case to case: only if the next page takes over 300ms */
function caseToCase(){
  var name=function(t){return(t||'').split(' · ')[0].replace(' Developer Portal','')};
  var NAMES={'raven-ui':'Raven Design System','near-miss-reporting':'Near-miss reporting','raven-copilot':'Raven Copilot','studio':'Studio','flexcloud':'FlexCloud','design-inspire':'Design Inspire','valuater':'Valuater','bhumicheck':'BhūmiCheck'};
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.nx,a.nc-btn');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var key=(a.getAttribute('href')||'').replace(/\.html.*/,'');if(!NAMES[key])return;
    var label=name(document.title)+' to '+NAMES[key];
    setTimeout(function(){
      style();var ov=document.createElement('div');ov.className='dl-ov dl-ct';ov.setAttribute('role','status');
      ov.innerHTML='<div class="c"></div><div class="l"></div>';ov.querySelector('.l').textContent=label;document.body.appendChild(ov);
      var L=canvas(120,44),A=sphere(36),B=sphere(36);ov.querySelector('.c').appendChild(L.c);
      run(L,function(L,t){var R=L.h*.26,ax=L.w*.2,bx=L.w*.8,cy=L.h/2,ry=RM?.6:t*1.2;
        [[A,ax,1],[B,bx,-1]].forEach(function(s){s[0].map(function(p){return rot(p,ry*s[2],-.3)}).sort(function(a,b){return a[2]-b[2]}).forEach(function(v){var d=(v[2]+1)/2;dot(L.x,s[1]+v[0]*R,cy+v[1]*R,.6+.7*d,ink(.2+.7*d))})});
        for(var i=0;i<7;i++){var u=RM?i/6:((t*.55+i/7)%1),k=ease(u),f=Math.sin(u*Math.PI);dot(L.x,ax+R+(bx-ax-2*R)*k,cy-Math.sin(k*Math.PI)*L.h*.22,1.1+.6*f,acc(.25+.75*f))}});
    },300);
  });
  addEventListener('pageshow',function(){document.querySelectorAll('.dl-ct').forEach(function(n){n.remove()})});
}

window.DotLoaders={firstVisit:firstVisit,caseToCase:caseToCase};
if(document.body&&document.body.classList.contains('home'))firstVisit();
if(/\/work\//.test(location.pathname))caseToCase();
})();

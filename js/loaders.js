/* Dot loaders: one dot family, one blue accent. Our own code. */
(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,STATIC=RM,W=200,H=120,RSF=1,INK=34;
var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
function ink(a){return 'rgba('+INK+','+INK+','+INK+','+a+')'}
function acc(a){return 'rgba(96,200,237,'+a+')'}
function dot(x,X,Y,r,c){x.fillStyle=c;x.beginPath();x.arc(X,Y,r*RSF,0,7);x.fill()}
function sphere(n){var p=[],g=Math.PI*(3-Math.sqrt(5));for(var i=0;i<n;i++){var y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=g*i;p.push([Math.cos(a)*r,y,Math.sin(a)*r])}return p}
function rot(p,ry,rx){var X=p[0]*Math.cos(ry)+p[2]*Math.sin(ry),Z=-p[0]*Math.sin(ry)+p[2]*Math.cos(ry),Y=p[1]*Math.cos(rx)-Z*Math.sin(rx);Z=p[1]*Math.sin(rx)+Z*Math.cos(rx);return[X,Y,Z]}
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
var SP=sphere(140),r7=rnd(7),SC=SP.map(function(){return[(r7()*2-1)*1.9,(r7()*2-1)*1.2,(r7()*2-1)]}),SA=sphere(46);
var CHK=(function(){var a=[],P=[[-.55,0],[-.15,.4],[.6,-.4]],i;for(i=0;i<=4;i++)a.push([P[0][0]+(P[1][0]-P[0][0])*i/4,P[0][1]+(P[1][1]-P[0][1])*i/4]);for(i=1;i<=7;i++)a.push([P[1][0]+(P[2][0]-P[1][0])*i/7,P[1][1]+(P[2][1]-P[1][1])*i/7]);return a})();

/* The eight states: same drawings as the loader-states handoff. */
var DRAW={
 load:function(x,t){var k=STATIC?1:ease(Math.min(1,(t%3.4)/1.6)),R=42,cx=W/2,cy=H/2,ry=STATIC?.6:t*.9;
  var o=SP.map(function(p,i){var s=SC[i];return rot([s[0]+(p[0]-s[0])*k,s[1]+(p[1]-s[1])*k,s[2]+(p[2]-s[2])*k],ry*k,-.35*k).concat(p[1])}).sort(function(a,b){return a[2]-b[2]});
  var ph=(t%3.4)-1.7,band=STATIC||ph<0||ph>1?null:Math.cos(ph*Math.PI);
  o.forEach(function(v){var d=(v[2]+1)/2,hot=band===null?0:Math.max(0,1-Math.abs(v[3]-band)/.2);dot(x,cx+v[0]*R,cy+v[1]*R,.7+1.1*d,hot>0?acc(.4+.6*hot):ink((.2+.75*d)*(.35+.65*k)))})},
 connect:function(x,t){var R=26,ax=46,bx=154,cy=H/2,ry=STATIC?.6:t*1.2;
  [[ax,1],[bx,-1]].forEach(function(q){SA.map(function(p){return rot(p,ry*q[1],-.3)}).sort(function(a,b){return a[2]-b[2]}).forEach(function(v){var d=(v[2]+1)/2;dot(x,q[0]+v[0]*R,cy+v[1]*R,.7+.8*d,ink(.2+.7*d))})});
  for(var i=0;i<7;i++){var u=STATIC?i/6:(t*.55+i/7)%1,e=ease(u),X=ax+R+(bx-ax-2*R)*e,Y=cy-Math.sin(e*Math.PI)*26;dot(x,X,Y,1.8,acc(STATIC?.9:.25+.75*Math.sin(u*Math.PI)))}},
 render:function(x,t){var C=12,Rw=7,gx=12,gy=12,ox=W/2-(C-1)*gx/2,oy=H/2-(Rw-1)*gy/2,s=STATIC?Rw:((t%2.8)/2)*(Rw+1.5);
  for(var r=0;r<Rw;r++)for(var c=0;c<C;c++){var d=s-r,X=ox+c*gx,Y=oy+r*gy;
   if(d>1)dot(x,X,Y,2,ink(.75*(.55+.45*Math.sin(c*.7+r))));else if(d>0)dot(x,X,Y,2.2,acc(.5+.5*d));else dot(x,X,Y,1.2,ink(.12))}},
 wave:function(x,t){var g=26,ox=W/2-g,oy=H/2-g;for(var c=0;c<3;c++)for(var r=0;r<3;r++){var ph=STATIC?1:Math.max(0,Math.sin(t*5-c*.9-r*.5));dot(x,ox+c*g,oy+r*g,2+2.6*ph,ph>.7?acc(.5+.5*ph):ink(.2+.5*ph))}},
 down:function(x,t){var cx=W/2,top=18,bot=88,p=STATIC?1:Math.min(1,(t%3)/2.4),N=13,gx=9,i;
  for(i=0;i<5;i++){var u=STATIC?i/5:(t*1.1+i/5)%1;if(p<1)dot(x,cx,top+(bot-12-top)*ease(u),2,acc(.2+.8*Math.sin(u*Math.PI)))}
  if(p>=1)[[-12,-12],[-6,-6],[0,0],[6,-6],[12,-12],[0,-8],[0,-16],[0,-24],[0,-32]].forEach(function(q){dot(x,cx+q[0],bot-14+q[1],2,acc(.9))});
  for(i=0;i<N;i++){var on=i<Math.round(p*N);dot(x,cx-(N-1)*gx/2+i*gx,bot+10,on?2.2:1.4,on?ink(.8):ink(.15))}},
 search:function(x,t){var C=14,Rw=8,g=12,ox=W/2-(C-1)*g/2,oy=H/2-(Rw-1)*g/2,sx=W/2+Math.sin(STATIC?.6:t*.9)*58,sy=H/2+Math.sin(STATIC?.9:t*1.4)*24,rad=26;
  for(var r=0;r<Rw;r++)for(var c=0;c<C;c++){var X=ox+c*g,Y=oy+r*g,d=Math.hypot(X-sx,Y-sy),k=Math.max(0,1-d/rad);dot(x,X,Y,1.1+2.2*k,k>0?acc(.25+.75*k):ink(.14))}
  x.strokeStyle=ink(.35);x.lineWidth=.5;x.beginPath();x.arc(sx,sy,rad,0,7);x.stroke()},
 sync:function(x,t){var cx=W/2,cy=H/2;[[38,16,1,acc],[22,10,-1,ink]].forEach(function(q){var R=q[0],N=q[1],s=q[2],col=q[3],head=STATIC?0:((t*.9*s)%1+1)%1;
   for(var i=0;i<N;i++){var u=i/N,a=u*Math.PI*2-Math.PI/2,lag=s>0?((head-u)%1+1)%1:((u-head)%1+1)%1,tail=STATIC?(i<5?1-i/5:0):Math.max(0,1-lag*2.4);
    dot(x,cx+Math.cos(a)*R,cy+Math.sin(a)*R,1.3+1.6*tail,tail>.05?col(.3+.65*tail):ink(.14))}})},
 done:function(x,t){var cx=W/2,cy=H/2,S=46,ph=STATIC?1.2:Math.min(t,2.3),k=ease(Math.min(1,ph));
  CHK.forEach(function(q,i){var a=i/CHK.length*Math.PI*2,sx=Math.cos(a)*1.1,sy=Math.sin(a)*1.1;dot(x,cx+(sx+(q[0]-sx)*k)*S,cy+(sy+(q[1]-sy)*k)*S,2.4,acc(.35+.65*k))});
  for(var i=0;i<24;i++){var a=i/24*Math.PI*2;dot(x,cx+Math.cos(a)*S*1.05,cy+Math.sin(a)*S*1.05,1,ink(.12*k))}}
};

/* One animation loop for every loader on the page; hidden or off-screen loaders are not drawn. */
var live=[],raf=0;
function paint(L,now){var x=L.x;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,L.c.width,L.c.height);x.setTransform(L.dpr*L.s,0,0,L.dpr*L.s,L.dpr*L.ox,L.dpr*L.oy);RSF=L.rf;INK=L.inv?237:34;DRAW[L.kind](x,Math.max(0,now-L.t0)/1000)}
function kick(){if(!RM&&!raf)raf=requestAnimationFrame(tick)}
function tick(now){raf=0;var any=false;live=live.filter(function(L){return L.c.isConnected});live.forEach(function(L){if(L.vis&&!document.hidden){paint(L,now);any=true}});if(any)kick()}
document.addEventListener('visibilitychange',kick);
function mount(host,kind,w,h,inv){
  var dpr=Math.min(devicePixelRatio||1,2),c=document.createElement('canvas');
  c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.cssText='display:block;flex:none;width:'+w+'px;height:'+h+'px';c.setAttribute('aria-hidden','true');host.appendChild(c);
  var s=Math.min(w/W,h/H),L={c:c,x:c.getContext('2d'),dpr:dpr,kind:kind,t0:performance.now(),vis:true,inv:!!inv,s:s,ox:(w-W*s)/2,oy:(h-H*s)/2,rf:Math.max(1,.6/s)};
  if('IntersectionObserver' in window){L.io=new IntersectionObserver(function(e){L.vis=e[e.length-1].isIntersecting;if(L.vis)kick()});L.io.observe(c)}
  L.set=function(k){L.kind=k;L.t0=performance.now();paint(L,L.t0);kick()};
  L.stop=function(){L.io&&L.io.disconnect();c.remove()};
  live.push(L);paint(L,performance.now());kick();return L;
}
var F='"Inter Tight",system-ui,sans-serif';
var CSS='.dl-ov{position:fixed;inset:0;z-index:9999;background:#F8F8F8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;font-family:'+F+';color:#222;transition:opacity .4s cubic-bezier(.65,0,.35,1)}.dl-ov .n{font-size:13px;letter-spacing:.02em}.dl-ov .p{font-size:12px;color:#6F6F6F;font-variant-numeric:tabular-nums}.dl-ov.out,.dl-hold.out{opacity:0;pointer-events:none}.dl-ov .l{font-size:13px;text-align:center;padding:0 24px}'
+'.dl-hold{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:#F8F8F8;pointer-events:none;font:500 12px/1 '+F+';color:#137099;letter-spacing:.02em;transition:opacity .3s}'
+'.dl-chip{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:9998;display:flex;align-items:center;gap:6px;height:36px;padding:0 16px 0 8px;border-radius:999px;background:#F8F8F8;border:.5px solid #222;font:500 13px/1 '+F+';color:#222;white-space:nowrap}'
+'.dl-hold.dl-flow{position:relative;inset:auto;width:100%;border:.5px solid #DEDEDE;border-radius:14px;box-sizing:border-box}.dl-404{margin:0 0 20px -8px}.dl-busy{pointer-events:none}';
function style(){if(document.getElementById('dl-css'))return;var s=document.createElement('style');s.id='dl-css';s.textContent=CSS;document.head.appendChild(s)}
function later(fn,ms){return setTimeout(fn,RM?0:ms)}

/* 01 Loading, ended by 09: first visit on the home page, once per visit */
function firstVisit(){
  try{if(sessionStorage.getItem('dl-seen'))return;sessionStorage.setItem('dl-seen','1')}catch(e){return}
  style();var ov=document.createElement('div');ov.className='dl-ov';ov.setAttribute('aria-hidden','true');
  ov.innerHTML='<div class="c"></div><div class="n">Suryansh Srivastava</div><div class="p">000</div>';
  document.documentElement.appendChild(ov);
  var L=mount(ov.querySelector('.c'),'load',160,96),pct=ov.querySelector('.p'),t0=performance.now(),D=RM?1:1000;
  (function f(now){var p=Math.min(1,(now-t0)/D);pct.textContent=String(Math.round(ease(p)*100)).padStart(3,'0');
    if(p<1)return requestAnimationFrame(f);
    L.set('done');later(function(){ov.classList.add('out');setTimeout(function(){ov.remove()},450)},800)})(t0);
}

/* 02 Connecting: case to case, only if the next page takes over 300ms */
function caseToCase(){
  var NAMES={'coolcom-design-system':'Coolcom','raven-design-system':'Raven Design System','near-miss-reporting':'Near-miss reporting','raven-copilot':'Raven Copilot','studio':'Studio','flexcloud':'FlexCloud','design-inspire':'Design Inspire','valuater':'Valuater','bhumicheck':'BhūmiCheck','ess':'ESS'};
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.nx,a.nc-btn');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var key=(a.getAttribute('href')||'').replace(/[?#].*/,'').replace(/\.html$/,'').split('/').pop();if(!NAMES[key])return;
    var label=(document.title||'').split(' · ')[0].replace(' Developer Portal','')+' to '+NAMES[key];
    setTimeout(function(){
      style();var ov=document.createElement('div');ov.className='dl-ov dl-ct';ov.setAttribute('role','status');
      ov.innerHTML='<div class="c"></div><div class="l"></div>';ov.querySelector('.l').textContent=label;document.body.appendChild(ov);
      mount(ov.querySelector('.c'),'connect',160,96);
    },300);
  });
  addEventListener('pageshow',function(){document.querySelectorAll('.dl-ct').forEach(function(n){n.remove()})});
}

/* 03 Rendering on images, 04 Fetching on live widget frames: shown only if still loading after 300ms */
function loaded(el){if(el.tagName==='IMG')return el.complete&&el.naturalWidth>0;try{var d=el.contentDocument;return !!d&&d.readyState==='complete'&&d.URL!=='about:blank'}catch(e){return true}}
function holdMedia(){
  document.querySelectorAll('img,iframe').forEach(function(el){
    if(loaded(el))return;var hold=null,L=null,gone=false;
    function end(){gone=true;if(!hold)return;if(hold.classList.contains('dl-flow')){L&&L.stop();return hold.remove()}hold.classList.add('out');setTimeout(function(){L&&L.stop();hold.remove()},320)}
    el.addEventListener('load',end,{once:true});el.addEventListener('error',end,{once:true});
    later(function(){
      if(gone||loaded(el))return;var p=el.parentElement,b=el.getBoundingClientRect(),flow=b.height<80;if(!p||b.width<120)return;
      style();hold=document.createElement('div');hold.className='dl-hold'+(flow?' dl-flow':'');hold.setAttribute('role','status');
      if(flow)hold.style.height=Math.round(b.width*.56)+'px';else if(getComputedStyle(p).position==='static')p.style.position='relative';
      var w=Math.min(200,Math.round(b.width*.5)),isF=el.tagName==='IFRAME';
      L=mount(hold,isF?'wave':'render',w,Math.round(w*.6));
      var t=document.createElement('div');t.textContent=isF?'Fetching mock data':'Rendering';hold.appendChild(t);
      if(flow)p.insertBefore(hold,el);else p.appendChild(hold);
    },300);
  });
}

/* 06 Downloading, ended by 09: the resume PDF button */
function resumeDownload(){
  var a=document.querySelector('a[href$="resume.pdf"][download]');if(!a||!window.fetch||!window.URL||!URL.createObjectURL)return;
  a.addEventListener('click',function(e){
    if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.classList.contains('dl-busy'))return;
    e.preventDefault();a.classList.add('dl-busy');var keep=a.innerHTML,box=a.getBoundingClientRect(),L=null,t0=performance.now();
    a.style.minWidth=Math.ceil(box.width)+'px';
    var tm=later(function(){style();a.innerHTML='';L=mount(a,'down',40,24,true);a.appendChild(document.createTextNode('Downloading'))},300);
    function restore(){clearTimeout(tm);L&&L.stop();a.innerHTML=keep;a.style.minWidth='';a.classList.remove('dl-busy')}
    fetch(a.href).then(function(r){if(!r.ok)throw new Error(r.status);return r.blob()}).then(function(b){
      var u=URL.createObjectURL(b),t=document.createElement('a');t.href=u;t.download=a.getAttribute('download')||'resume.pdf';document.body.appendChild(t);t.click();t.remove();setTimeout(function(){URL.revokeObjectURL(u)},5000);
      if(!L)return restore();L.set('done');a.lastChild.textContent='Downloaded';setTimeout(restore,1000);
    }).catch(function(){restore();location.href=a.href});
  });
}

/* 07 Searching: the 404 page, above the heading */
function notFound(){var tag=document.querySelector('main .tag');if(!tag||!/404/.test(tag.textContent))return;style();
  var h=document.createElement('div');h.className='dl-404';tag.parentNode.insertBefore(h,tag);var w=innerWidth<500?160:200;mount(h,'search',w,Math.round(w*.6),document.documentElement.getAttribute('data-theme')==='dark')}

/* 08 Syncing, ended by 09: a chip while the network is offline */
function netChip(){var chip=null,L=null,txt=null,tm=0;
  function show(){clearTimeout(tm);if(chip){L.set('sync');txt.textContent='Offline. Retrying when you reconnect';return}style();chip=document.createElement('div');chip.className='dl-chip';chip.setAttribute('role','status');
    L=mount(chip,'sync',40,24);txt=document.createElement('span');txt.textContent='Offline. Retrying when you reconnect';chip.appendChild(txt);document.body.appendChild(chip)}
  function hide(){if(!chip)return;L.set('done');txt.textContent='Back online';tm=setTimeout(function(){L.stop();chip.remove();chip=null},1400)}
  addEventListener('offline',show);addEventListener('online',hide);if(navigator.onLine===false)show();
}

window.DotLoaders={firstVisit:firstVisit,caseToCase:caseToCase,mount:mount};
if(document.body&&document.body.classList.contains('home'))firstVisit();
function start(){
  if(/\/work\//.test(location.pathname))caseToCase();
  holdMedia();resumeDownload();notFound();netChip();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* Reduced motion: hold every looping animation still on one finished frame */
(function(){
  if(!window.matchMedia||!matchMedia('(prefers-reduced-motion: reduce)').matches||!document.getAnimations)return;
  function hold(){document.getAnimations().forEach(function(a){
    try{var t=a.effect&&a.effect.getTiming();if(!t||t.iterations!==Infinity||a.playState!=='running')return;
      var d=+t.duration||0;a.pause();a.currentTime=(t.delay<=-1000)?0:d*0.7;}catch(e){}
  });}
  hold();setInterval(hold,400);
  function stills(){document.querySelectorAll('img[src$=".gif"]').forEach(function(im){
    var gif=im.getAttribute('src'),still=gif.replace(/\.gif$/,'-still.png'),b=document.createElement('button');
    im.setAttribute('src',still);b.type='button';b.textContent='Play animation';
    b.style.cssText='display:inline-block;margin:10px 0 0;padding:6px 12px;font:inherit;font-size:13px;color:inherit;background:transparent;border:.5px solid currentColor;border-radius:999px;cursor:pointer';
    b.addEventListener('click',function(){var on=im.getAttribute('src')===still;im.setAttribute('src',on?gif:still);b.textContent=on?'Pause animation':'Play animation'});
    im.insertAdjacentElement('afterend',b);
  });}
  function vstills(){document.querySelectorAll('video[data-still]').forEach(function(v){
    var b=document.createElement('button');v.removeAttribute('autoplay');v.removeAttribute('data-autoplay');v.pause();v.setAttribute('poster',v.getAttribute('data-still'));v.load();
    b.type='button';b.textContent='Play animation';
    b.style.cssText='display:inline-block;margin:10px 0 0;padding:6px 12px;font:inherit;font-size:13px;color:inherit;background:transparent;border:.5px solid currentColor;border-radius:999px;cursor:pointer';
    b.addEventListener('click',function(){if(v.paused){v.play();b.textContent='Pause animation'}else{v.pause();v.load();b.textContent='Play animation'}});
    v.insertAdjacentElement('afterend',b);
  });}
  function all(){stills();vstills()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
})();
/* Looping clips load and play only near the viewport, and pause when they leave it */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  function go(){var vs=document.querySelectorAll('video[data-autoplay]');if(!vs.length)return;
    if(!('IntersectionObserver' in window)){vs.forEach(function(v){v.play()});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
      if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else if(!v.paused)v.pause()})},{rootMargin:'300px 0px'});
    vs.forEach(function(v){io.observe(v)});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
/* Case study mockups turn in 3D to face the cursor, or the finger on a touch screen, and lift forward.
   Nearer layers turn and lift more, so the phone stands out from the desktop behind it.
   Runs as an added animation, so any transform or animation already on the element stays. */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(!Element.prototype.animate||!window.KeyframeEffect||!KeyframeEffect.prototype.setKeyframes||!('composite' in KeyframeEffect.prototype))return;
  var MOCK='.ip18,.tcur,[style*="rgba(16,24,40"],[style*="rgba(34,34,34,.28)"]',PANEL='main.fixed [style*="background:#E9E9E9"]';
  var all=[],raf=0,last=0;
  function list(r,s){return [].slice.call(r.querySelectorAll(s))}
  function add(stage,els,depth){
    if(!stage||!els.length)return;
    var S={x:0,y:0,z:0,tx:0,ty:0,tz:0,k:1,moving:false,els:els.map(function(el,i){return{el:el,d:depth[Math.min(i,depth.length-1)]}})};
    function aim(cx,cy){
      var r=stage.getBoundingClientRect();if(!r.width||!r.height)return;
      S.k=Math.max(.5,Math.min(1,r.width/900));
      S.tx=Math.max(-1,Math.min(1,(cx-r.left)/r.width*2-1));S.ty=Math.max(-1,Math.min(1,(cy-r.top)/r.height*2-1));S.tz=1;wake(S);
    }
    function rest(){S.tx=S.ty=S.tz=0;wake(S)}
    function touch(e){var t=e.touches[0];if(t)aim(t.clientX,t.clientY)}
    stage.addEventListener('pointermove',function(e){if(e.pointerType!=='touch')aim(e.clientX,e.clientY)});
    stage.addEventListener('pointerleave',function(e){if(e.pointerType!=='touch')rest()});
    stage.addEventListener('touchstart',touch,{passive:true});stage.addEventListener('touchmove',touch,{passive:true});
    stage.addEventListener('touchend',rest);stage.addEventListener('touchcancel',rest);
    /* a live widget keeps the cursor to itself, so listen inside it too */
    els.forEach(function(f){
      if(f.tagName!=='IFRAME')return;
      function hook(){try{f.contentWindow.addEventListener('pointermove',function(e){
        if(e.pointerType==='touch')return;var r=f.getBoundingClientRect();
        aim(r.left+e.clientX*r.width/(f.clientWidth||1),r.top+e.clientY*r.height/(f.clientHeight||1));
      })}catch(e){}}
      f.addEventListener('load',hook);
      try{if(f.contentDocument&&f.contentDocument.readyState==='complete'&&f.contentDocument.URL!=='about:blank')hook()}catch(e){}
    });
  }
  function wake(S){if(!S.moving){S.moving=true;all.push(S)}if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
  /* d is the layer's depth: it sets the turn, the lift towards the viewer and a small shift */
  function pose(el,S,d){
    if(!S.x&&!S.y&&!S.z){if(el._tilt){el._tilt.cancel();el._tilt=null}return}
    var t='perspective(1400px) translate3d('+(S.x*d*S.k*.35).toFixed(2)+'px,'+(S.y*d*S.k*.35).toFixed(2)+'px,'+(S.z*d*S.k*2.5).toFixed(2)+'px) rotateX('+(-S.y*d*.35).toFixed(3)+'deg) rotateY('+(S.x*d*.5).toFixed(3)+'deg)',k=[{transform:t},{transform:t}];
    if(el._tilt)el._tilt.effect.setKeyframes(k);
    else{el._tilt=el.animate(k,{duration:1000,fill:'both',composite:'add'});el._tilt.pause()}
  }
  function frame(now){
    raf=0;var f=1-Math.exp(-Math.min(.05,Math.max(0,now-last)/1000)*7);last=now;
    all=all.filter(function(S){
      S.x+=(S.tx-S.x)*f;S.y+=(S.ty-S.y)*f;S.z+=(S.tz-S.z)*f;
      var done=Math.abs(S.tx-S.x)+Math.abs(S.ty-S.y)+Math.abs(S.tz-S.z)<.004;if(done){S.x=S.tx;S.y=S.ty;S.z=S.tz;S.moving=false}
      S.els.forEach(function(l){pose(l.el,S,l.d)});
      return !done;
    });
    if(all.length)raf=requestAnimationFrame(frame); /* nothing runs once the mockups are still */
  }
  function go(){
    if(!document.querySelector('.sh-crumb'))return;
    /* heroes: desktop behind, phone or document in front */
    list(document,'.hero-stage').forEach(function(s){
      if(s.classList.contains('hero-stack'))add(s,list(s,'.hero-show>div>div'),[6,10,14,18]);
      else add(s,[].slice.call(s.children).filter(function(c){return c.tagName==='DIV'}),[10,20]);
    });
    list(document,'.ehero .stg').forEach(function(s){add(s,list(s,'.dsk,.ph'),[10,20])});
    list(document,'a.hero').forEach(function(s){add(s,list(s,'img,svg'),[8])});
    /* mockups on the grey panels further down */
    list(document,PANEL).forEach(function(p){
      if(p.closest('.hero-stage,.ip18')||p.parentElement.closest('[style*="background:#E9E9E9"]'))return;
      var els=[].slice.call(p.children).filter(function(c){return c.matches(MOCK)||c.querySelector(MOCK)});
      add(p,els,p.querySelector('.tcur')?[10]:[8,13]);
    });
    [['.vstage','.ip18',[14]],['.valuater-phones','.ip18',[9,16]],['.vcards','.ip18',[10]],['.stage','.app',[10]],
     ['.cpstage','.cv',[8]],['.lm .tile','.w',[8]],['.kg','iframe',[7,11,7,11]],['.dm .xcell','.xk,iframe',[8]],['.ks','.ksf',[10]]
    ].forEach(function(q){list(document,q[0]).forEach(function(s){add(s,list(s,q[1]),q[2])})});
    list(document,'.block>video.img,.media:not(.valuater-phones)').forEach(function(m){add(m.parentElement,[m],[9])});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

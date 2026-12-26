/* @ds-bundle: {"format":4,"namespace":"Coolcom","components":[]} */
/* Coolcom Design System. Plain JavaScript, no dependencies. MIT licence. */
(function(){
'use strict';
var FACE='<svg viewBox="0 0 100 100"><rect x="2" y="10" width="88" height="88" rx="28" fill="#1798B4"/><rect x="8" y="4" width="88" height="88" rx="28" fill="#1FCBF0"/><g class="eyes"><ellipse cx="38" cy="42" rx="14" ry="14.5" fill="#F8F8F8"/><ellipse cx="68" cy="42" rx="14" ry="14.5" fill="#F8F8F8"/><g class="pup"><circle cx="38" cy="42" r="6.5" fill="#232323"/><circle cx="68" cy="42" r="6.5" fill="#232323"/></g></g><path class="brow" d="M60 24 Q68 20 77 24" fill="none" stroke="#232323" stroke-width="3" stroke-linecap="round"/><path d="M44 70 Q53 75 63 68" fill="none" stroke="#232323" stroke-width="3.2" stroke-linecap="round"/></svg>';
function calm(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
function clamp(v){return v<0?0:v>1?1:v}
function cube(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}

/* Theme: light unless the visitor chose dark. Pass {save:false} to skip remembering it. */
function theme(btn,o){
  var root=document.documentElement,save=!o||o.save!==false;
  function say(){btn.setAttribute('aria-pressed',String(root.dataset.theme==='dark'))}
  if(save)try{if(localStorage.getItem('cc-theme')==='dark')root.dataset.theme='dark'}catch(e){}
  say();
  btn.addEventListener('click',function(){
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';say();
    if(save)try{localStorage.setItem('cc-theme',root.dataset.theme)}catch(e){}
  });
}

/* Menu: click to open, Escape or a click elsewhere to close. */
function menu(btn,box){
  function set(on){box.classList.toggle('is-open',on);btn.setAttribute('aria-expanded',String(on))}
  set(false);
  btn.addEventListener('click',function(e){e.stopPropagation();var on=!box.classList.contains('is-open');set(on);if(on){var a=box.querySelector('a');if(a)a.focus({preventScroll:true})}});
  document.addEventListener('click',function(e){if(!box.contains(e.target)||e.target.closest('a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('is-open')){set(false);btn.focus()}});
  /* Tabbing past the last link closes it, so focus never sits behind an open menu. */
  box.addEventListener('focusout',function(e){if(e.relatedTarget&&!box.contains(e.relatedTarget)&&e.relatedTarget!==btn)set(false)});
}

/* Form: checks when you send, not while you type. Writes what to fix beside each field and goes to the first one. */
function form(el,done){
  el.noValidate=true;
  function box(f){return f.closest('.cc-field')||f.closest('.cc-choices')||f.closest('.cc-choice')}
  function mark(f){
    var b=box(f),bad=!f.validity.valid,e=b&&b.querySelector('.cc-error');if(!b)return bad;
    if(!e){e=document.createElement('p');e.className='cc-error';e.id=(f.id||f.name)+'-error';b.appendChild(e)}
    e.hidden=!bad;e.textContent=bad?(f.dataset.error||f.validationMessage):'';
    f.setAttribute('aria-invalid',String(bad));
    var ids=(f.getAttribute('aria-describedby')||'').split(' ').filter(function(i){return i&&i!==e.id});if(bad)ids.push(e.id);
    if(ids.length)f.setAttribute('aria-describedby',ids.join(' '));else f.removeAttribute('aria-describedby');
    return bad;
  }
  var all=[].slice.call(el.querySelectorAll('input,textarea,select'));
  all.forEach(function(f){f.addEventListener(f.type==='checkbox'||f.type==='radio'?'change':'input',function(){if(f.getAttribute('aria-invalid')==='true')mark(f)})});
  el.addEventListener('submit',function(e){
    var bad=all.filter(mark);
    if(bad.length){e.preventDefault();bad[0].focus()}else if(done){e.preventDefault();done(new FormData(el))}
  });
}

/* The face: its eyes follow the pointer. */
function face(el){
  if(!el.firstElementChild)el.innerHTML=FACE;
  el.setAttribute('aria-hidden','true');
  var pup=el.querySelector('.pup');
  addEventListener('pointermove',function(e){
    if(calm()){pup.style.transform='';return}
    var r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/180)*6;
    pup.style.transform='translate('+(dx/d*k).toFixed(1)+'px,'+(dy/d*k).toFixed(1)+'px)';
  },{passive:true});
}

/* Portrait frame: turns towards the pointer. */
function portrait(el){
  function to(x,y){el.style.setProperty('--px',x.toFixed(3));el.style.setProperty('--py',y.toFixed(3))}
  el.addEventListener('pointermove',function(e){if(calm())return to(0,0);var r=el.getBoundingClientRect();to(((e.clientX-r.left)/r.width-.5)*2,((e.clientY-r.top)/r.height-.5)*2)});
  el.addEventListener('pointerleave',function(){to(0,0)});
}

/* Side names: each section's name waits at the bottom right, then its letters travel up the edge to the top. */
function names(root){
  var box=root.querySelector('.cc-names-scroll'),layer=document.createElement('div');layer.className='cc-names-layer';layer.setAttribute('aria-hidden','true');root.appendChild(layer);
  var SM=15,BIG=30,LINE=19,PAD=28,EDGE=14,TOP=26,cx=document.createElement('canvas').getContext('2d'),raf=0;
  var list=[].map.call(box.querySelectorAll('section[data-name]'),function(el){
    var word=el.dataset.name.toUpperCase();
    return{el:el,word:word,letters:word.split('').map(function(ch){var s=document.createElement('span');s.textContent=ch;layer.appendChild(s);return s})};
  });
  function measure(){cx.font='600 '+BIG+'px '+getComputedStyle(root).fontFamily;list.forEach(function(s){var x=0;s.off=[];s.letters.forEach(function(_,j){var w=cx.measureText(s.word[j]).width+.3;s.off.push(x+w/2);x+=w});s.w=x})}
  function draw(){
    raf=0;var W=box.clientWidth,Hh=box.clientHeight,top=box.getBoundingClientRect().top,n=list.length,right=W-PAD;
    var T=list.map(function(s,i){if(!i)return 1;var t=clamp((Hh*.92-(s.el.getBoundingClientRect().top-top))/(Hh*.52));return calm()?(t>.5?1:0):t});
    list.forEach(function(s,i){
      var t=T[i],cur=t*(1-(i+1<n?T[i+1]:0)),yt=TOP+i*LINE+cur*BIG*.5,yb=Hh-26-(n-1-i)*LINE,L=s.letters.length;
      s.letters.forEach(function(sp,j){
        var tj=cube(clamp(t*1.55-(j/L)*.55)),px=SM+(BIG-SM)*cur*tj,xb=right-(SM/BIG)*(s.w-s.off[j]),xt=right-(px/BIG)*(s.w-s.off[j]),arc=Math.sin(Math.PI*tj);
        var x=xb+(xt-xb)*tj;x+=(W-EDGE-x)*arc;
        var y=yb+(yt-yb)*tj-(j-(L-1)/2)*arc*SM*.62;
        sp.style.color='color-mix(in srgb,var(--ink) '+Math.round(cur*100)+'%,var(--mut))';
        sp.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) translate(-50%,-50%) rotate('+(-90*arc).toFixed(1)+'deg) scale('+(px/BIG).toFixed(3)+')';
      });
    });
  }
  function ask(){if(!raf)raf=requestAnimationFrame(draw)}
  measure();ask();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){measure();ask()});
  box.addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
}

/* Dot loaders: load, connect, render, wave, down, search, sync, done. */
var mount=(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,STATIC=RM,W=200,H=120,RSF=1,INK=34;
var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
function ink(a){return 'rgba('+INK+','+INK+','+INK+','+a+')'}
function acc(a){return 'rgba(31,203,240,'+a+')'}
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
return mount;
})();
function loader(el,kind,o){o=o||{};return mount(el,kind,o.width||200,o.height||120,o.dark!==undefined?o.dark:document.documentElement.dataset.theme==='dark')}

window.Coolcom={theme:theme,menu:menu,face:face,portrait:portrait,names:names,loader:loader,form:form};
})();

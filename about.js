/* About: the six objects. Each one answers a press; coin and note live in coin.js and note.js. The phone opens once when it first comes into view, to show it can. */
(function(){var $=function(i){return document.getElementById(i)},still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* the reel waits for Play, then plays with sound. It pauses out of view and goes back to its first picture at the end. */
var rv=$('reel'),rp=$('reel-p'),rs=$('reel-s'),rw=rv.parentNode;
function rst(){var on=!rv.paused,l=!rv.muted;rw.classList.toggle('on',on);rw.classList.toggle('loud',l);rp.setAttribute('aria-label',on?'Pause the reel':'Play the reel with sound');rs.setAttribute('aria-label',l?'Turn sound off':'Turn sound on')}
['play','pause','volumechange'].forEach(function(e){rv.addEventListener(e,rst)});rst();
rv.addEventListener('ended',function(){rv.load();rst()});
rp.onclick=function(){if(!rv.paused){rv.pause();return}var p=rv.play();if(p)p.catch(rst)};
rs.onclick=function(){rv.muted=!rv.muted};
if('IntersectionObserver' in window)new IntersectionObserver(function(es){if(!es[es.length-1].isIntersecting)rv.pause()},{threshold:.1}).observe(rv);
var bot=document.querySelector('.bot'),say=$('perf-s'),n=0,T=['Top notes: the first few minutes.','Heart notes: the next few hours.','Base notes: what is left at night.'];
/* the spray: hundreds of droplets leave the nozzle fast, the air stops them, and what is left hangs as mist */
var perf=$('perf'),cv=document.createElement('canvas'),x=cv.getContext('2d'),P=[],em=0,rf=0,lt=0,ox,oy,w,h;NX=.638,NY=.2214;cv.className='spray';cv.setAttribute('aria-hidden','true');perf.appendChild(cv);
function rnd(){return(Math.random()+Math.random()+Math.random())/1.5-1}
function drop(){var c=rnd(),a=-.05+c*.42,v=(380+Math.random()*820)*(1-Math.abs(c)*.35),m=Math.random();P.push({x:ox,y:oy+rnd()*1.2,u:Math.cos(a)*v,v:Math.sin(a)*v,r:m<.94?.22+Math.random()*.34:.6+Math.random()*.35,k:5.4+Math.random()*3.6,t:0,l:.8+Math.random()*1.5,g:10+Math.random()*26})}
function puff(){var a=-.05+rnd()*.3,v=260+Math.random()*620;P.push({x:ox,y:oy,u:Math.cos(a)*v,v:Math.sin(a)*v,r:2,k:4.4+Math.random()*1.8,t:0,l:1.3+Math.random()*1.3,g:-6,c:1,s:24+Math.random()*40})}
function move(p,d){p.t+=d;var f=Math.exp(-p.k*d);p.u*=f;p.v*=f;p.x+=(p.u+9)*d;p.y+=(p.v+p.g*Math.min(1,p.t*1.5))*d}
function paint(){var dk=document.documentElement.dataset.theme==='dark',q=window.devicePixelRatio||1;x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,w,h);
P.forEach(function(p){if(!p.c)return;var o=p.t/p.l,r=p.r+p.s*(1-Math.exp(-3.2*p.t)),e=(dk?.045:.2)*Math.min(1,o*9)*(1-o)*(1-o),y=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r);y.addColorStop(0,'rgba(255,255,255,'+e+')');y.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=y;x.fillRect(p.x-r,p.y-r,r*2,r*2)});
x.lineCap='round';P.forEach(function(p){if(p.c)return;var o=p.t/p.l,s=Math.min(.007,p.t);x.strokeStyle=(dk?'rgba(226,240,247,':'rgba(74,112,130,')+(dk?.7:.5)*(1-o)*Math.min(1,.35+p.t*5)+')';x.lineWidth=p.r*2;x.beginPath();x.moveTo(p.x-p.u*s,p.y-p.v*s);x.lineTo(p.x+.01,p.y);x.stroke()})}
function tick(t){var d=Math.min(.034,(t-lt)/1000||.016),i;lt=t;if(em>0){em-=d;for(i=0;i<d*4200;i++)drop();for(i=0;i<d*150;i++)puff()}else bot.classList.remove('go');
P=P.filter(function(p){move(p,d);return p.t<p.l});paint();rf=P.length||em>0?requestAnimationFrame(tick):0}
function spray(){var r=perf.getBoundingClientRect(),b=bot.querySelector('.noz').getBoundingClientRect(),q=window.devicePixelRatio||1,i;w=r.width;h=r.height;cv.width=w*q;cv.height=h*q;ox=b.left-r.left+b.width*NX;oy=b.top-r.top+b.height*(NY+(bot.classList.contains('go')?0:.019));
if(still){P=[];for(i=0;i<1100;i++)drop();for(i=0;i<26;i++)puff();P.forEach(function(p){for(var j=0;j<20;j++)move(p,.02);p.t*=.6});paint();clearTimeout(rf);rf=setTimeout(function(){x.clearRect(0,0,cv.width,cv.height)},1600);return}
bot.classList.add('go');em=.38;if(!rf){lt=performance.now();rf=requestAnimationFrame(tick)}}
perf.onclick=function(){n=n%3+1;bot.dataset.n=n;say.textContent=T[n-1];spray()};
function tog(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}
$('note').addEventListener('click',function(){tog(this)});
var tech=$('tech'),iso=document.querySelector('.iso'),L=[].slice.call(document.querySelectorAll('.tech li button')),Y=iso.children;
function pick(k){iso.classList.toggle('pick',k>=0);L.forEach(function(b,i){b.setAttribute('aria-pressed',i===k);Y[i].classList.toggle('on',i===k)})}
tech.onclick=function(){tog(tech);pick(-1);var op=tech.getAttribute('aria-pressed')==='true';tech.setAttribute('aria-label',op?'Put back together: the phone':'Take apart the phone');tech.querySelector('.hint span').textContent=op?'Put back together':'Take apart'};
L.forEach(function(b,i){b.setAttribute('aria-pressed',false);b.onclick=function(){var on=b.getAttribute('aria-pressed')==='true';if(tech.getAttribute('aria-pressed')!=='true')tech.click();pick(on?-1:i)}});
var cov=$('cov'),I=cov.querySelectorAll('.cv'),K=cov.querySelectorAll('.ct'),B=[].slice.call(document.querySelectorAll('.ths button')),cl=cov.querySelector('.cl'),cur=0;
function show(i){cur=(i+B.length)%B.length;B.forEach(function(x,j){x.setAttribute('aria-pressed',cur===j);I[j].hidden=cur!==j});K.forEach(function(k){k.hidden=+k.dataset.i!==cur});cl.children[0].textContent=I[cur].dataset.t;cl.children[1].textContent=I[cur].dataset.d;var w=I[cur].dataset.w,m=cov.querySelector('.mast');if(w){m.textContent=w;m.style.fontSize=I[cur].dataset.z+'cqw'}if(I[cur].dataset.p)$('cn').previousElementSibling.textContent=I[cur].dataset.p;var tb=B[cur].parentNode;tb.scrollTo({left:B[cur].offsetLeft-(tb.clientWidth-B[cur].offsetWidth)/2,behavior:still?'auto':'smooth'});$('cn').textContent='No. '+(cur+1)+' of '+B.length}
B.forEach(function(b,i){b.onclick=function(){show(i)}});$('cx').onclick=cov.onclick=function(){show(cur+1)};$('cp').onclick=function(){show(cur-1)};
var wall=document.querySelector('.wall');function slide(d){wall.scrollBy({left:d*wall.clientWidth*.7,behavior:still?'auto':'smooth'})}$('wp').onclick=function(){slide(-1)};$('wn').onclick=function(){slide(1)};
function ends(){$('wp').disabled=wall.scrollLeft<4;$('wn').disabled=wall.scrollLeft>wall.scrollWidth-wall.clientWidth-4}wall.addEventListener('scroll',ends,{passive:true});addEventListener('resize',ends);wall.addEventListener('load',ends,true);ends();
if(!still&&'IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.unobserve(e.target);if(tech.getAttribute('aria-pressed')!=='true')tech.click()})},{threshold:.6});o.observe(tech)}
else if(still)tech.click();
})();

/* The portrait is made of points. The pointer is a lens that shows them, with a small ripple where it moves.
   It never tears the face open: a point moves about one place at most. It shows this once by itself when the page opens. Pointing at "Built in code." turns the whole photo into points.
   Plain 2D canvas, so it needs no WebGL. If anything here fails, the photo simply stays. */
(function(){
var im=document.querySelector('.avatar img'),hero=document.querySelector('.hero-intro'),code=document.querySelector('.px-hero .acc'),still=matchMedia('(prefers-reduced-motion: reduce)');
if(!im||!hero||!window.IntersectionObserver)return;
var N=62,PAD=.25,cv=document.createElement('canvas'),g=cv.getContext('2d'),D=[],W=0,dpr=1,raf=0,last=0,seen=true,demo=still.matches?9:-.5,all=false,over=false;
var P={x:0,y:0,px:0,py:0},lens={x:0,y:0,r:0};
cv.setAttribute('aria-hidden','true');cv.className='av-c';
function start(){
  var c=document.createElement('canvas'),q,a,x,y,i;c.width=c.height=N;q=c.getContext('2d',{willReadFrequently:true});q.imageSmoothingQuality='high';q.drawImage(im,0,0,N,N);
  try{a=q.getImageData(0,0,N,N).data}catch(e){return}
  for(y=0;y<N;y++)for(x=0;x<N;x++){i=(y*N+x)*4;if(a[i+3]<140)continue;D.push({u:(x+.5)/N,v:(y+.5)/N,c:'rgb('+a[i]+','+a[i+1]+','+a[i+2]+')',s:Math.random(),x:0,y:0,p:0,q:0})}
  im.after(cv);size();new ResizeObserver(size).observe(im);
  new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;last=0;if(seen)wake()}).observe(im);
  hero.addEventListener('pointermove',at,{passive:true});hero.addEventListener('pointerdown',at,{passive:true});
  hero.addEventListener('pointerleave',off);addEventListener('pointercancel',off);addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')off()});
  if(code){code.addEventListener('pointerenter',function(){all=true;wake()});code.addEventListener('pointerleave',function(){all=false;wake()})}
}
function size(){W=im.clientWidth;dpr=Math.min(devicePixelRatio||1,2);cv.width=cv.height=Math.round(W*(1+PAD*2)*dpr);wake()}
function at(e){
  var r=cv.getBoundingClientRect(),k=W*(1+PAD*2);P.x=(e.clientX-r.left)/r.width*k-W*PAD;P.y=(e.clientY-r.top)/r.height*k-W*PAD;
  over=P.x>-W*.12&&P.x<W*1.12&&P.y>-W*.12&&P.y<W*1.05;if(over)demo=9;wake();
}
function off(){over=false;wake()}
function frame(now){
  raf=0;if(!seen||!W)return;
  if(document.querySelector('.dl-ov')){last=0;return wake()}
  var dt=last?Math.max(0,Math.min(.033,(now-last)/1000)):0,busy=over||all,f=1-Math.exp(-dt*9),R=W*.2,push=over,i,d;last=now;
  if(demo<1.7){demo+=dt;busy=true;if(demo>0&&!over){var t=demo/1.7,e=t*t*(3-2*t);P.x=W*(-.05+1.1*e);P.y=W*(.96-.34*Math.sin(e*3.1));push=t<.97}}
  if(push&&!lens.on){lens.x=P.px=P.x;lens.y=P.py=P.y}lens.on=push;
  var cap=function(v){v/=Math.max(dt,.008);return Math.max(-W*4,Math.min(W*4,v))},vx=cap(P.x-P.px),vy=cap(P.y-P.py);P.px=P.x;P.py=P.y;
  if(push){lens.x+=(P.x-lens.x)*Math.min(1,f*2);lens.y+=(P.y-lens.y)*Math.min(1,f*2)}else if(all&&lens.r<1){lens.x=0;lens.y=W*.5}
  var want=all?W*2.1:push?W*.31:0;lens.r+=(want-lens.r)*(all?f*.55:f*.8);if(Math.abs(want-lens.r)>.6)busy=true;
  g.setTransform(dpr,0,0,dpr,W*PAD*dpr,W*PAD*dpr);g.clearRect(-W*PAD,-W*PAD,W*(1+PAD*2),W*(1+PAD*2));
  var cell=W/N,damp=Math.exp(-dt*6),r0=lens.r*.86,calm=still.matches;
  for(i=0;i<D.length;i++){
    d=D[i];var hx=d.u*W,hy=d.v*W,ax=-d.x*(38+d.s*34),ay=-d.y*(38+d.s*34);
    if(push&&!calm){var dx=hx+d.x-P.x,dy=hy+d.y-P.y,m=dx*dx+dy*dy;if(m<R*R){var k=1-Math.sqrt(m)/R;k*=k;ax+=vx*k*(.2+d.s*.25);ay+=vy*k*(.2+d.s*.25)}}
    if(!d.x&&!d.y&&!ax&&!ay){d.p=d.q=0}else{d.p=(d.p+ax*dt)*damp;d.q=(d.q+ay*dt)*damp;d.x+=d.p*dt;d.y+=d.q*dt;if(Math.abs(d.x)+Math.abs(d.y)<.12&&Math.abs(d.p)+Math.abs(d.q)<2)d.x=d.y=d.p=d.q=0;else busy=true}
    var off2=Math.abs(d.x)+Math.abs(d.y),l=Math.hypot(hx-lens.x,hy-lens.y),o=lens.r>1?(l<r0?1:Math.max(0,1-(l-r0)/(lens.r-r0))):0;o=Math.max(o,Math.min(1,off2/9));
    if(o<.03)continue;g.globalAlpha=o;g.fillStyle=d.c;g.beginPath();g.arc(hx+d.x,hy+d.y,cell*(.5-Math.min(.16,off2/W*.8)),0,6.2832);g.fill();
  }
  var mk=lens.r>1?'radial-gradient(circle '+lens.r.toFixed(1)+'px at '+lens.x.toFixed(1)+'px '+lens.y.toFixed(1)+'px,transparent 66%,#000)':'';im.style.webkitMaskImage=im.style.maskImage=mk;
  if(busy)wake();else last=0;
}
function wake(){if(!raf)raf=requestAnimationFrame(frame)}
if(im.complete&&im.naturalWidth)start();else im.addEventListener('load',start,{once:true});
})();

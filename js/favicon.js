/* Animated tab icon: the hero's blue face blinks, looks around and lifts a brow.
   Draws to a small canvas and swaps the icon only when the face changes.
   Static favicon.ico / favicon.svg stay as the fallback (Safari, bookmarks, no JS). */
(function(){
  if(!document.createElement('canvas').getContext) return;
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var S=64,k=S/100,c=document.createElement('canvas');c.width=c.height=S;
  var x=c.getContext('2d'),link=null,last='',timer=null,t0=Date.now();
  function rr(px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()}
  function seg(t,pts){ /* piecewise-linear keyframes: [[time,value],...] */
    for(var i=1;i<pts.length;i++){if(t<=pts[i][0]){var a=pts[i-1],b=pts[i],f=(t-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*f}}
    return pts[pts.length-1][1];
  }
  function state(ms){
    var l=(ms%6000)/6000,b=(ms%4800)/4800,w=(ms%7000)/7000;
    return {
      dx:Math.round(seg(l,[[0,0],[.2,0],[.3,-5],[.45,-5],[.55,5],[.7,5],[.8,0],[1,0]])),
      dy:Math.round(seg(l,[[0,0],[.2,0],[.3,1],[.45,1],[.55,-2],[.7,-2],[.8,3],[.9,0],[1,0]])),
      blink:b>.93&&b<.97?1:0,
      brow:w>.62&&w<.72?1:0
    };
  }
  function draw(s){
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,S,S);x.setTransform(k,0,0,k,0,0);
    rr(2,10,88,88,28);x.fillStyle='#3A9FC6';x.fill();
    rr(8,4,88,88,28);x.fillStyle='#60C8ED';x.fill();
    var ry=s.blink?1.6:13;
    [38,68].forEach(function(cx){
      x.beginPath();x.ellipse(cx,42,12,ry,0,0,6.2832);x.fillStyle='#F8F8F8';x.fill();
      if(!s.blink){x.beginPath();x.arc(cx+s.dx,42+s.dy,6,0,6.2832);x.fillStyle='#222';x.fill()}
    });
    x.strokeStyle='#222';x.lineCap='round';
    x.save();x.translate(68.5,22-(s.brow?4:0));x.rotate(s.brow?-.12:0);
    x.lineWidth=5;x.beginPath();x.moveTo(-8.5,2);x.quadraticCurveTo(-.5,-2,8.5,2);x.stroke();x.restore();
    x.lineWidth=6;x.beginPath();x.moveTo(44,70);x.quadraticCurveTo(53,75,63,68);x.stroke();
  }
  function tick(){
    var s=state(Date.now()-t0),key=s.dx+','+s.dy+','+s.blink+','+s.brow;
    if(key===last) return; last=key; draw(s);
    if(!link){
      var old=document.querySelectorAll('link[rel="icon"]');
      for(var i=0;i<old.length;i++) old[i].parentNode.removeChild(old[i]);
      link=document.createElement('link');link.rel='icon';link.type='image/png';document.head.appendChild(link);
    }
    link.href=c.toDataURL('image/png');
  }
  function run(){if(!timer){tick();timer=setInterval(tick,120)}}
  function stop(){clearInterval(timer);timer=null}
  document.addEventListener('visibilitychange',function(){document.hidden?stop():run()});
  if(!document.hidden) run();
})();

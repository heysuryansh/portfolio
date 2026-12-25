/* Scroll rail for the homepage.
   1. A ruler on the right edge: one tick per 1% of the page, a line and a
      percentage for where you are. Click or drag it to move through the page.
   2. Section names set letter by letter: upcoming ones wait at the bottom right,
      and as a section arrives its letters travel up the edge to the top right,
      where the current section sits large and the passed ones stack small.
      The first name is "Suryansh": its letters leave the name in the header as
      you start to scroll and land as the first name in the top right.
   3. Behind each stack the content fades into the colour of the section it is on,
      so on an empty background nothing shows. The Art section is always dark, so the
      ruler and the fades are drawn twice, light and dark, and cut at that section's
      edges; each letter takes the colours of the section it is over.
   Hidden on small or touch screens. With reduced motion the names step, they do not fly. */
(function(){
  var SECTIONS=[['.hero-intro','Intro'],['#deep','In depth'],['#work','Work'],['#art','Art'],['#about','About'],['#contact','Contact']];
  var mq=window.matchMedia?matchMedia('(min-width:1100px) and (hover:hover) and (pointer:fine)'):null;
  if(!mq||!mq.matches)return;
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var secs=SECTIONS.map(function(s){return{el:document.querySelector(s[0]),name:s[1].toUpperCase()}}).filter(function(s){return s.el});
  if(secs.length<2)return;
  /* the first name is "Suryansh": its letters leave the name in the header */
  var hero=document.querySelector('.sh-name'),heroSrc=[];
  if(hero){
    var nd=hero.firstChild,word=nd&&nd.nodeType===3?(nd.nodeValue.match(/^\s*\S+/)||[''])[0]:'';
    for(var k=0;k<word.length;k++){
      if(/\s/.test(word[k]))continue;
      var rg=document.createRange();rg.setStart(nd,k);rg.setEnd(nd,k+1);
      heroSrc.push({r:rg,c:'var(--ink)'});
    }
    if(heroSrc.length){secs[0].name=word.trim().toUpperCase();secs[0].fly=true}else hero=null;
  }
  var css=document.createElement('style');
  css.textContent='.rl{position:fixed;top:0;bottom:0;right:0;width:52px;z-index:40;cursor:crosshair;overflow:hidden;touch-action:none}'
  +':root{--rlb:#1D4ED8}html[data-theme="dark"]{--rlb:#8FB4FF}'
  +'.rl-skin{position:absolute;inset:0}'
  +'.rl-d{--bg:#141414;--ink:#EDEDED;--mut:#A6A6A6;--rlb:#8FB4FF}html[data-theme="dark"] .rl-d{--bg:#1C1C1C}'
  +'.rl-bg{position:absolute;inset:0;background:linear-gradient(to left,var(--bg) 40%,transparent)}'
  +'.rl-ruler{position:absolute;left:0;right:0;top:0;will-change:transform}'
  +'.rl-t{position:absolute;right:0;height:1px;width:9px;background:var(--ink);opacity:.38}'
  +'.rl-t.maj{width:18px;opacity:.75}'
  +'.rl-n{position:absolute;right:23px;transform:translateY(-50%);font:500 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;color:var(--mut)}'
  +'.rl-now{position:absolute;left:0;right:0;top:0;height:0;will-change:transform}'
  +'.rl-now i{position:absolute;left:0;right:0;top:0;height:1.5px;background:var(--rlb)}'
  +'.rl-now b{position:absolute;right:3px;top:5px;font:600 9px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;color:var(--rlb);font-variant-numeric:tabular-nums}'
  +'.rl-names{position:fixed;inset:0;z-index:39;pointer-events:none}'
  +'.rl-pads{position:fixed;inset:0;z-index:38;pointer-events:none}'
  +'.rl-pads i{position:absolute;right:0;background:color-mix(in srgb,var(--bg) 94%,transparent);will-change:opacity}'
  +'.rl-pads i.rl-pt{top:0;-webkit-mask-image:linear-gradient(to left,#000 calc(100% - 72px),rgba(0,0,0,.5) calc(100% - 34px),transparent),linear-gradient(to bottom,#000 calc(100% - 72px),rgba(0,0,0,.5) calc(100% - 34px),transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(to left,#000 calc(100% - 72px),rgba(0,0,0,.5) calc(100% - 34px),transparent),linear-gradient(to bottom,#000 calc(100% - 72px),rgba(0,0,0,.5) calc(100% - 34px),transparent);mask-composite:intersect}'
  +'.rl-pads i.rl-pb{bottom:0;-webkit-mask-image:linear-gradient(to left,#000 calc(100% - 72px),rgba(0,0,0,.5) calc(100% - 34px),transparent),linear-gradient(to top,#000 calc(100% - 72px),rgba(0,0,0,.5) calc(100% - 34px),transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(to left,#000 calc(100% - 72px),rgba(0,0,0,.5) calc(100% - 34px),transparent),linear-gradient(to top,#000 calc(100% - 72px),rgba(0,0,0,.5) calc(100% - 34px),transparent);mask-composite:intersect}'
  +'.rl-names span{position:absolute;left:0;top:0;white-space:pre;font-weight:600;font-size:30px;line-height:1;color:var(--mut);text-shadow:0 0 4px var(--bg),0 0 10px var(--bg);will-change:transform}'
  +'@media print{.rl,.rl-names,.rl-pads{display:none}}';
  document.head.appendChild(css);

  /* ruler */
  var rail=document.createElement('div');rail.className='rl';
  rail.setAttribute('role','scrollbar');rail.setAttribute('aria-label','Page position');
  rail.setAttribute('aria-orientation','vertical');rail.setAttribute('aria-valuemin','0');rail.setAttribute('aria-valuemax','100');
  if(document.querySelector('main')){var m=document.querySelector('main');if(!m.id)m.id='main';rail.setAttribute('aria-controls',m.id)}
  var h='<div class="rl-bg"></div><div class="rl-ruler">';
  for(var i=0;i<=100;i++)h+='<span class="rl-t'+(i%5?'':' maj')+'" style="top:'+i+'%"></span>'+(i%10?'':'<span class="rl-n" style="top:'+i+'%">'+i+'</span>');
  h+='</div>';
  rail.innerHTML='<div class="rl-skin" aria-hidden="true">'+h+'</div><div class="rl-skin rl-d" aria-hidden="true">'+h+'</div><div class="rl-now" aria-hidden="true"><i></i><b>0%</b></div>';document.body.appendChild(rail);
  var rulers=rail.querySelectorAll('.rl-ruler'),dark=document.querySelector('#art'),now=rail.querySelector('.rl-now'),pct=now.querySelector('b');

  /* names, one span per letter */
  var BIG=30,SMALLPX=15,LINE=19,TOP=104,PAD=64,EDGE=30,MAXW=330,FF='"Inter Tight",system-ui,sans-serif',H=BIG,LS=0;
  var pads=document.createElement('div');pads.className='rl-pads';pads.setAttribute('aria-hidden','true');var ph='<i class="rl-pt"></i><i class="rl-pb"></i>';pads.innerHTML='<div class="rl-skin">'+ph+'</div><div class="rl-skin rl-d">'+ph+'</div>';document.body.appendChild(pads);
  var padT=pads.querySelectorAll('.rl-pt'),padB=pads.querySelectorAll('.rl-pb');
  var skins=[].slice.call(rail.querySelectorAll('.rl-skin')).concat([].slice.call(pads.querySelectorAll('.rl-skin')));
  function each(l,f){for(var q=0;q<l.length;q++)f(l[q])}
  var layer=document.createElement('div');layer.className='rl-names';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
  var cv=document.createElement('canvas').getContext('2d');
  function measure(){
    if(hero){var cs=getComputedStyle(hero);FF=cs.fontFamily;H=parseFloat(cs.fontSize)||BIG;LS=parseFloat(cs.letterSpacing)||0}
    layer.style.fontFamily=FF;
    cv.font='600 '+BIG+'px '+FF;
    secs.forEach(function(s){
      var x=0;s.off=[];
      s.letters.forEach(function(sp,j){var w=cv.measureText(s.name[j]).width+BIG*.01;s.off.push(x+w/2);x+=w});
      s.w=x;s.big=Math.max(SMALLPX,BIG*Math.min(1,MAXW/x));s.base=s.fly?H:BIG;
      if(s.fly)s.letters.forEach(function(sp){sp.style.fontSize=H+'px'});
    });
  }
  secs.forEach(function(s){
    s.letters=s.name.split('').map(function(ch){var sp=document.createElement('span');sp.textContent=ch;layer.appendChild(sp);return sp});
  });
  measure();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){measure();req()});

  function clamp(v){return v<0?0:v>1?1:v}
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function tint(cur){return 'color-mix(in srgb,var(--ink) '+Math.round(cur*100)+'%,var(--mut))'}
  function paint(sp,c){if(sp._c!==c){sp._c=c;sp.style.color=c}}
  var vw=0,vh=0,raf=0,lastW=0;
  function draw(){
    raf=0;vw=document.documentElement.clientWidth;vh=window.innerHeight;
    if(vw!==lastW){lastW=vw;measure()}
    var sh=document.documentElement.scrollHeight,max=Math.max(1,sh-vh),y=window.scrollY,p=clamp(y/max);
    /* ruler: the tick for the current percentage always sits under the line */
    var lineY=60+p*(vh-96);
    each(rulers,function(e){e.style.height=sh+'px';e.style.transform='translate3d(0,'+(lineY-p*sh).toFixed(1)+'px,0)'});
    /* where the dark section sits in the window: dt to db */
    var dr=dark?dark.getBoundingClientRect():{top:vh,bottom:vh},dt=Math.min(vh,Math.max(0,dr.top)),db=Math.min(vh,Math.max(dt,dr.bottom));
    var cutD='inset('+dt+'px 0 '+(vh-db)+'px 0)',cutL=db<=dt?'none':'polygon(0 0,100% 0,100% '+dt+'px,0 '+dt+'px,0 '+db+'px,100% '+db+'px,100% 100%,0 100%)';
    skins.forEach(function(e){e.style.clipPath=e.classList.contains('rl-d')?cutD:cutL});
    function skin(e,yy){var d=yy>=dt&&yy<db;if(e._d!==d){e._d=d;e.classList.toggle('rl-d',d)}}
    skin(now,lineY);
    now.style.transform='translate3d(0,'+lineY.toFixed(1)+'px,0)';
    var pc=Math.round(p*100);pct.textContent=pc+'%';rail.setAttribute('aria-valuenow',pc);

    /* how far each name has arrived: 0 at its start, 1 at the top right */
    var n=secs.length,T=secs.map(function(s,i){
      var t;
      if(i===0){if(!s.fly)return 1;t=clamp(y/(vh*.42))}
      else t=clamp((vh*.92-s.el.getBoundingClientRect().top)/(vh*.52));
      return RM?(t>.5?1:0):t;
    });
    /* the fades are only as big as the names they sit behind, plus a 72px soft edge */
    var up=0,wT=0,wB=0;
    secs.forEach(function(s,i){
      var t=T[i],cur=t*(1-(i+1<n?T[i+1]:0));up+=t;
      wT=Math.max(wT,s.w/BIG*(SMALLPX+(s.big-SMALLPX)*cur)*t);wB=Math.max(wB,s.w/BIG*SMALLPX*(1-t));
    });
    each(padT,function(e){e.style.opacity=T[0].toFixed(3);e.style.width=(PAD+wT+76).toFixed(0)+'px';e.style.height=(TOP+up*LINE+BIG*.5+72).toFixed(0)+'px'});
    each(padB,function(e){e.style.opacity=clamp((n-up)*2).toFixed(3);e.style.width=(PAD+wB+76).toFixed(0)+'px';e.style.height=(34+(n-up)*LINE+72).toFixed(0)+'px'});
    var right=vw-PAD;
    secs.forEach(function(s,i){
      var t=T[i],cur=t*(1-(i+1<n?T[i+1]:0));            /* 1 while this is the current name */
      var yt=TOP+i*LINE+cur*(s.big*.5);                  /* its line in the top stack */
      var L=s.letters.length,j,tj,px,xt,x,yy,sp;
      if(s.fly){
        /* the name: each letter goes from its place in the header to the top stack */
        var on=t>0;
        if(s.on!==on){s.on=on;if(!on)for(j=0;j<L;j++)s.letters[j].style.opacity=0}
        if(!on)return;
        for(j=0;j<L;j++){
          var src=heroSrc[j];if(!src)continue;sp=s.letters[j];
          tj=ease(clamp(t*1.55-((L-1-j)/L)*.55));          /* the last letters leave first */
          var pe=SMALLPX+(s.big-SMALLPX)*cur;
          xt=right-(pe/BIG)*(s.w-s.off[j]);
          if(tj<1){
            var r=src.r.getBoundingClientRect();
            var sx=r.left+(r.width-LS)/2,sy=r.top+r.height/2;
            px=H+(pe-H)*tj;x=sx+(xt-sx)*tj;yy=sy+(yt-sy)*tj;
            paint(sp,'color-mix(in srgb,'+src.c+' '+Math.round((1-tj)*100)+'%,'+tint(cur)+')');
          }else{px=pe;x=xt;yy=yt;paint(sp,tint(cur))}
          skin(sp,yy);
          sp.style.opacity=tj<.2?(tj*5).toFixed(2):1;               /* fades in as it leaves the header */
          sp.style.transform='translate3d('+x.toFixed(1)+'px,'+yy.toFixed(1)+'px,0) translate(-50%,-50%) scale('+(px/H).toFixed(4)+')';
        }
        return;
      }
      var yb=vh-34-(n-1-i)*LINE,col=tint(cur);          /* its slot in the bottom stack */
      for(j=0;j<L;j++){
        tj=ease(clamp(t*1.55-(j/L)*.55));                /* letters leave one after another */
        px=SMALLPX+(s.big-SMALLPX)*cur*tj;
        var xb=right-(SMALLPX/BIG)*(s.w-s.off[j]);xt=right-(px/BIG)*(s.w-s.off[j]);
        var arc=Math.sin(Math.PI*tj);                    /* 0 at both ends, 1 mid flight */
        x=xb+(xt-xb)*tj;x+=(vw-EDGE-x)*arc;              /* swing out to the edge on the way up */
        yy=yb+(yt-yb)*tj-(j-(L-1)/2)*arc*SMALLPX*.62;    /* strung out along the edge */
        sp=s.letters[j];paint(sp,col);skin(sp,yy);
        sp.style.transform='translate3d('+x.toFixed(1)+'px,'+yy.toFixed(1)+'px,0) translate(-50%,-50%) rotate('+(-90*arc).toFixed(1)+'deg) scale('+(px/BIG).toFixed(3)+')';
      }
    });
  }
  function req(){if(!raf)raf=requestAnimationFrame(draw)}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
  if(window.ResizeObserver)new ResizeObserver(req).observe(document.body);

  /* click or drag the ruler to move through the page */
  var drag=false;
  function seek(e){
    var sh=document.documentElement.scrollHeight,max=Math.max(1,sh-window.innerHeight);
    var p=clamp((e.clientY-60)/(window.innerHeight-96));
    window.scrollTo({top:p*max,behavior:'instant'});
  }
  rail.addEventListener('pointerdown',function(e){drag=true;rail.setPointerCapture(e.pointerId);seek(e);e.preventDefault()});
  rail.addEventListener('pointermove',function(e){if(drag)seek(e)});
  rail.addEventListener('pointerup',function(){drag=false});
  rail.addEventListener('pointercancel',function(){drag=false});

  function toggle(){var on=mq.matches;rail.style.display=layer.style.display=pads.style.display=on?'':'none';if(on)req();}
  if(mq.addEventListener)mq.addEventListener('change',toggle);
  draw();
})();

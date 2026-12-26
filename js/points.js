/* Points: one object per page, made of a few thousand points that you can push with the pointer.
   <script src="js/points.js" data-shape="pin" data-tint="#7cf5b2" defer></script>
     data-shape  pin, mic, bulb, door, helmet, page, cubes, clap, coin, quote, plane, pencil, lost, brush
     data-at     what it sits beside (default: the page's h1); data-tint, data-tint-dark: its second colour
   More than one on a page: add <i data-points="plane"></i> where it should go. data-scale=".8" draws it at 80% (on the script tag, for the brush only). data-soft=".6" makes it lighter and slower.
   Every point is pulled to its place by a spring and pushed by the pointer, so the object breaks and heals.
   It never takes clicks. Only drawn while on screen. Reduced motion: the object is still, but the pointer still works.
   No WebGL (some apps switch it off): the same object with fewer points, drawn in 2D. */
(function(){
var me=document.currentScript,root=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)'),TAU=6.28318;
if(!window.IntersectionObserver||!window.Float32Array)return;
if(navigator.connection&&navigator.connection.saveData)return;
function rnd(a,b){return a+Math.random()*(b-a)}
function mix(a,b,t){return a+(b-a)*t}
function ease(v){v=v<0?0:v>1?1:v;return v*v*(3-2*v)}

/* ---------- shapes: flat drawings on a 200 x 200 sheet, cut out and given thickness ---------- */
function P(d){return new Path2D(d)}
var DRAW={
 pin:function(g){g.fill(P('M100 188C70 146 40 116 40 78A60 60 0 0 1 160 78C160 116 130 146 100 188ZM100 104A27 27 0 1 0 100 50A27 27 0 0 0 100 104Z'),'evenodd')},
 mic:function(g){g.beginPath();g.roundRect(70,14,60,104,30);g.fill();g.lineWidth=13;g.lineCap='round';g.stroke(P('M46 88A54 54 0 0 0 154 88M100 142V180M68 182H132'));g.globalCompositeOperation='destination-out';g.lineWidth=6;g.stroke(P('M84 46H116M84 64H116M84 82H116'))},
 bulb:function(g){g.fill(P('M100 14C62 14 36 42 36 76C36 104 54 116 64 136H136C146 116 164 104 164 76C164 42 138 14 100 14Z'));g.beginPath();g.roundRect(68,146,64,14,6);g.roundRect(76,168,48,14,7);g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=7;g.lineCap=g.lineJoin='round';g.stroke(P('M82 130V94L70 78M118 130V94L130 78M82 94H118'))},
 door:function(g){g.lineWidth=12;g.lineJoin='round';g.stroke(P('M46 184V18H154V184'));g.fill(P('M60 30L124 50V196L60 184Z'));g.stroke(P('M22 184H46M154 184H178'));g.globalCompositeOperation='destination-out';g.beginPath();g.arc(108,120,7,0,TAU);g.fill()},
 helmet:function(g){g.fill(P('M34 132C34 84 60 48 100 48C140 48 166 84 166 132Z'));g.beginPath();g.roundRect(14,140,172,20,10);g.fill();g.beginPath();g.roundRect(84,32,32,72,10);g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=6;g.lineCap='round';g.stroke(P('M78 52V104M122 52V104M58 72V112M142 72V112'))},
 page:function(g){g.fill(P('M44 14H122L160 52V186H44Z'));g.globalCompositeOperation='destination-out';g.lineWidth=8;g.lineCap='round';g.lineJoin='round';g.stroke(P('M122 14V52H160M66 84H138M66 108H138M66 132H112'));g.globalCompositeOperation='source-over';g.beginPath();g.arc(142,150,34,0,TAU);g.globalCompositeOperation='destination-out';g.fill();g.globalCompositeOperation='source-over';g.lineWidth=10;g.beginPath();g.arc(140,148,22,0,TAU);g.stroke();g.stroke(P('M157 165L180 188'))},
 clap:function(g){g.beginPath();g.roundRect(22,84,156,100,14);g.fill();g.save();g.translate(24,78);g.rotate(-.24);g.beginPath();g.roundRect(0,-30,158,30,8);g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=11;g.stroke(P('M34 -36L18 6M74 -36L58 6M114 -36L98 6M154 -36L138 6'));g.restore();g.globalCompositeOperation='destination-out';g.lineJoin='round';g.lineWidth=6;g.fill(P('M84 110L128 134L84 158Z'));g.stroke(P('M84 110L128 134L84 158Z'))},
 coin:function(g){g.beginPath();g.arc(100,100,50,0,TAU);g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=5;g.beginPath();g.arc(100,100,39,0,TAU);g.stroke();g.fill(P('M100 74L107 92L126 93L111 105L116 124L100 113L84 124L89 105L74 93L93 92Z'));g.globalCompositeOperation='source-over';g.lineWidth=12;g.lineCap=g.lineJoin='round';g.stroke(P('M16 52V34A18 18 0 0 1 34 16H52M148 16H166A18 18 0 0 1 184 34V52M184 148V166A18 18 0 0 1 166 184H148M52 184H34A18 18 0 0 1 16 166V148'))},
 quote:function(g){var q='M88 44C52 54 26 84 26 124C26 146 40 160 58 160C76 160 90 147 90 130C90 113 78 101 62 101C64 82 76 68 94 60Z';g.fill(P(q));g.translate(86,0);g.fill(P(q))},
 plane:function(g){g.lineJoin='round';g.fill(P('M12 92L188 18L132 182L92 122Z'));g.globalCompositeOperation='destination-out';g.lineWidth=6;g.stroke(P('M188 18L92 122'))},
 pencil:function(g){g.translate(100,100);g.rotate(.7);g.beginPath();g.roundRect(-20,-92,40,26,8);g.fill();g.fillRect(-20,-60,40,96);g.fill(P('M-20 42H20L0 92Z'));g.globalCompositeOperation='destination-out';g.lineWidth=4;g.stroke(P('M-7 -60V36M7 -60V36'))},
 lost:function(g){g.font='700 104px "Red Hat Text",Figtree,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('404',100,104)},
 brace:function(g){g.lineWidth=15;g.lineCap=g.lineJoin='round';g.stroke(P('M116 14C84 14 92 44 92 66C92 88 84 98 66 100C84 102 92 112 92 134C92 156 84 186 116 186'))}
};
var DEPTH={quote:.13,pin:.16,mic:.16,helmet:.2,coin:.07,plane:.05,page:.06,door:.07,clap:.1,pencil:.12,lost:.12,bulb:.17,brace:.09};
function cut(name){
  var c=document.createElement('canvas'),S=200;c.width=c.height=S;var g=c.getContext('2d',{willReadFrequently:true});DRAW[name](g);
  var a=g.getImageData(0,0,S,S).data,inn=[],edge=[],x,y;
  function on(x,y){return x>=0&&y>=0&&x<S&&y<S&&a[(y*S+x)*4+3]>127}
  for(y=0;y<S;y++)for(x=0;x<S;x++)if(on(x,y))(on(x-1,y)&&on(x+1,y)&&on(x,y-1)&&on(x,y+1)?inn:edge).push(x,y);
  return{inn:inn,edge:edge};
}
function solid(name,n){
  if(name==='cubes')return cubes(n);
  var c=cut(name),o=new Float32Array(n*3),d=DEPTH[name]||.1,i,l,j,z;
  for(i=0;i<n;i++){
    var rim=i%20<9;l=rim?c.edge:c.inn;j=(Math.random()*l.length/2|0)*2;
    z=rim?(i%3?rnd(-d,d):(i%2?d:-d)):(i%2?d:-d);
    o[i*3]=(l[j]+rnd(-.5,.5))/100-1;o[i*3+1]=1-(l[j+1]+rnd(-.5,.5))/100;o[i*3+2]=z;
  }
  return o;
}
/* eight parts that make one block */
function cubes(n){
  var o=new Float32Array(n*3),h=.27,i,k;
  for(i=0;i<n;i++){
    var p=[rnd(-h,h),rnd(-h,h),rnd(-h,h)],q=i%8,ax=Math.random()*3|0,s=Math.random()<.5?-h:h;p[ax]=s;
    if(i%5<3){var b=(ax+1+(Math.random()*2|0))%3;p[b]=Math.random()<.5?-h:h}
    for(k=0;k<3;k++)o[i*3+k]=p[k]+((q>>k)&1?.36:-.36);
  }
  return o;
}

/* ---------- drawing ---------- */
var VS='attribute vec3 p;attribute float s;uniform vec2 c,u;uniform float z;varying float l,b;varying vec2 q;void main(){float f=3.2/(3.2-p.z);vec2 a=p.xy*f;gl_Position=vec4(c+a*u,0.,1.);q=gl_Position.xy*.5+.5;b=p.z;l=clamp(.5+.42*(p.y*.6-p.x)+p.z*.5+(s-.5)*.35,0.,1.);gl_PointSize=z*f*(.62+s*.9);}';
var FS='precision mediump float;varying float l,b;varying vec2 q;uniform vec3 h,t;uniform float a;uniform vec4 r,w[4];uniform sampler2D m;void main(){vec2 d=gl_PointCoord-.5;float k=smoothstep(.5,.34,length(d));if(r.z>0.&&b<0.){vec2 v=(q-r.xy)/r.zw;if(v.x>0.&&v.x<1.&&v.y>0.&&v.y<1.&&texture2D(m,vec2(v.x,1.-v.y)).a>.5)discard;}float o=k*a*mix(.45,1.,l);for(int i=0;i<4;i++){vec4 e=w[i];if(q.x>e.x&&q.x<e.z&&q.y>e.y&&q.y<e.w)o*=.3;}gl_FragColor=vec4(mix(t,h,l)*o,o);}';
function hex(v){v=v.replace('#','');return[0,2,4].map(function(i){return parseInt(v.substr(i,2),16)/255})}
var all=[],mouse={x:-1e4,y:-1e4,vx:0,vy:0,at:0};

function Obj(o){
  var cv=document.createElement('canvas'),gl=cv.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power'}),g2=gl?null:cv.getContext('2d');if(!gl&&!g2)return;
  var hero=o.shape==='brush',n=g2?(innerWidth<700?1500:hero?3400:2800):innerWidth<700?(hero?4200:3400):(hero?9000:7500),A=hero?null:solid(o.shape,n),B=null;
  var pos=new Float32Array(n*3),vel=new Float32Array(n*3),seed=new Float32Array(n),i,W=0,H=0,cx=0,cy=0,U=1,dpr=1,L=0,T=0,seen=false,raf=0,last=0,t=0,born=0,yaw=0,pit=0,mode=0,next=9,burst=0,alpha=.9,shown=0,tex=null,img=null;
  cv.setAttribute('aria-hidden','true');cv.className='pts';cv.style.cssText='position:absolute;pointer-events:none;z-index:'+(hero?3:2)+';left:0;top:0';
  document.body.appendChild(cv);
  function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(pr,x)}
  var pr,un={},look={h:[0,0,0],t:[0,0,0],a:.9,z:2,w:new Float32Array(16),m:null},bp,bs,as,ap;
  if(gl){pr=gl.createProgram();sh(gl.VERTEX_SHADER,VS);sh(gl.FRAGMENT_SHADER,FS);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.remove();return}
  gl.useProgram(pr);['c','u','z','h','t','a','r','w[0]'].forEach(function(k){un[k]=gl.getUniformLocation(pr,k)})}
  var stroke=[];
  for(i=0;i<n;i++){
    seed[i]=Math.random();
    if(hero){ /* one brush stroke: full at the start, dry and streaky at the end */
      var s,b,k=0;do{s=Math.pow(Math.random(),1.15);b=Math.random()*46|0}while(++k<8&&s>.42&&((b*7919%46)/46)<(s-.42)*1.75);
      stroke.push(s,b/45-.5+rnd(-.008,.008),rnd(-.012,.012));
    }
    var a=Math.random()*TAU,r=rnd(.7,1.4);pos[i*3]=Math.cos(a)*r;pos[i*3+1]=Math.sin(a)*r;pos[i*3+2]=rnd(-1,1);
  }
  if(hero){
    var br=solid('brace',n);B=new Float32Array(n*3);
    for(i=0;i<n;i++){var side=i%2?1:-1;B[i*3]=side*(.635-(br[i*3]+.09)*.55);B[i*3+1]=br[i*3+1]*.56;B[i*3+2]=br[i*3+2]*.8+.06}
    img=o.at.querySelector('img');
  }
  if(gl){bp=gl.createBuffer();bs=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,bs);gl.bufferData(gl.ARRAY_BUFFER,seed,gl.STATIC_DRAW);as=gl.getAttribLocation(pr,'s');gl.enableVertexAttribArray(as);gl.vertexAttribPointer(as,1,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,bp);gl.bufferData(gl.ARRAY_BUFFER,pos.byteLength,gl.DYNAMIC_DRAW);ap=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,0,0);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
  function skin(){
    if(!img||tex||!img.complete||!img.naturalWidth)return;
    if(g2){try{var k=document.createElement('canvas');k.width=k.height=128;var kg=k.getContext('2d',{willReadFrequently:true});kg.drawImage(img,0,0,128,128);look.m=kg.getImageData(0,0,128,128).data;tex=1}catch(e){img=null}return}
    try{var c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(img,0,0,256,256);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}catch(e){tex=null;img=null}
  }
  function place(){
    var r=o.at.getBoundingClientRect(),vw=root.clientWidth,x0,y0,x1,y1,sx=scrollX,sy=scrollY;if(!r.width)return;
    if(hero){U=r.width*o.scale;var mx=r.left+r.width/2,my=r.top+r.height*(r.width<200?.42:.52);x0=mx-U*1.15;x1=mx+U*1.15;y0=my-U*.95;y1=my+U*.95;cx=mx;cy=my}
    else if(o.slot){U=Math.min(r.width*.4,r.height*.4,230)*o.scale;cx=r.left+r.width/2;cy=r.top+r.height/2;x0=cx-U*1.7;x1=cx+U*1.7;y0=cy-U*1.6;y1=cy+U*1.6}
    else{
      var hd=document.querySelector('.sh-in'),e=hd&&hd.getBoundingClientRect(),right=e&&e.width?Math.min(e.right,vw-16):vw-24,small=vw<760;
      U=small?Math.min(92,vw*.22):Math.min(210,Math.max(130,vw*.128));
      cx=right-U*1.12;cy=Math.max(r.top+r.height*.5,U*1.05+84-sy);
      if(small){var b=room&&room.getBoundingClientRect();U=70;cx=b?b.left+U:right-U;cy=b?b.top+b.height/2:r.top-U*1.4}
      x0=cx-U*2;x1=cx+U*2;y0=cy-U*1.7;y1=cy+U*1.7;
    }
    x0=Math.max(0,x0);x1=Math.min(vw,x1);y0=Math.max(-sy,y0);
    L=x0+sx;T=y0+sy;W=x1-x0;H=y1-y0;cx+=sx;cy+=sy;dpr=Math.min(devicePixelRatio||1,g2?1.5:2);
    var w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    cv.style.width=W+'px';cv.style.height=H+'px';cv.style.transform='translate('+L+'px,'+T+'px)';
    var dark=root.getAttribute('data-theme')==='dark';if(!hero)cv.style.mixBlendMode=dark?'screen':'multiply';
    look.z=Math.max(1.5,U/(hero?120:92))*(g2?1.25:1);look.h=hex(hero?(dark?'#bfeaff':'#60c8ed'):(dark?'#ffffff':'#222222'));look.t=hex(hero?(dark?'#3a9fc6':'#137099'):dark?o.dark:o.tint);alpha=hero?(dark?.66:.6):(dark?.95:.9)*o.soft;behind();
    if(gl){gl.viewport(0,0,w,h);gl.uniform2f(un.c,((cx-L)/W)*2-1,1-((cy-T)/H)*2);gl.uniform2f(un.u,U/W*2,U/H*2);gl.uniform1f(un.z,look.z*dpr);gl.uniform3fv(un.h,look.h);gl.uniform3fv(un.t,look.t)}
    if(!raf&&seen)wake();
  }
  /* the points step back where they pass behind the headline */
  function behind(){
    var v=new Float32Array(16),k=0,g,q;if(!hero&&!o.slot){g=document.createRange();g.selectNodeContents(o.at);q=g.getClientRects();
      for(var i=0;i<q.length&&k<4;i++){var e=q[i];if(e.width<20)continue;v.set([(e.left+scrollX-L)/W-.004,1-(e.bottom+scrollY-T)/H+.012,(e.right+scrollX-L)/W+.004,1-(e.top+scrollY-T)/H-.012],k*4);k++}}
    look.w=v;if(gl)gl.uniform4fv(un['w[0]'],v);
  }
  function step(dt,first){
    var calm=still.matches,px=(mouse.x+scrollX-cx)/U,py=-(mouse.y+scrollY-cy)/U,near=Math.abs(px)<2.4&&Math.abs(py)<2.4,ty=near?px*(hero?.16:.38):0,tp=near?-py*(hero?.1:.26):0;
    if(!hero&&!calm)ty+=Math.sin(t*.5*o.soft)*.34;
    var q=1-Math.exp(-dt*4);yaw+=(ty-yaw)*q;pit+=(tp-pit)*q;if(calm)yaw=o.slot||!hero?-.35:0;
    var ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pit+(hero?0:.12)),sb=Math.sin(pit+(hero?0:.12)),R=hero?.2:.42,R2=R*R,vx=mouse.vx/U,vy=-mouse.vy/U,sp=Math.min(1,Math.hypot(vx,vy)*8),grow=calm?9:born,damp=Math.exp(-dt*(calm?16:5.2)),br=calm?0:Math.sin(t*1.1)*.012;
    for(var i=0,j=0;i<n;i++,j+=3){
      var x,y,z,sd=seed[i];
      if(hero&&!mode){
        var s=stroke[j],w=stroke[j+1],g=s*1.55*TAU+(calm?1:t*.22)+.9,th=ease(s*9)*mix(1,.5,s)*.27,rad=.6+w*.05+stroke[j+2];
        x=Math.cos(g)*rad;z=Math.sin(g)*rad;y=mix(-.5,.3,s)+w*th+Math.sin(g*1.3+1)*.03;
        var x2=x*.985-y*.17;y=x*.17+y*.985;x=x2;y+=z*-.12;
      }else{
        var M=hero?B:A;x=M[j];y=M[j+1];z=M[j+2];if(hero)y*=1+br;else{x*=1+br;y*=1+br}
        var a=x*ca+z*sa;z=z*ca-x*sa;x=a;a=y*cb-z*sb;z=y*sb+z*cb;y=a;
      }
      if(first){pos[j]=x;pos[j+1]=y;pos[j+2]=z;continue}
      var gate=ease((grow-sd*.9)/.7),k=(16+sd*26)*gate,f=3.2/(3.2-pos[j+2]),dx=pos[j]*f-px,dy=pos[j+1]*f-py,d=dx*dx+dy*dy;
      var ax=(x-pos[j])*k,ay=(y-pos[j+1])*k,az=(z-pos[j+2])*k;
      if(d<R2){d=Math.sqrt(d)+.001;var m=1-d/R;m*=m;var push=m*(9+sp*26);ax+=dx/d*push+vx*m*160;ay+=dy/d*push+vy*m*160;az+=(sd-.4)*push*1.3}
      if(burst){var e=Math.hypot(dx,dy)+.12,o2=burst*(hero?.6:1.5)/(e+.35);vel[j]+=dx/e*o2*(.4+sd);vel[j+1]+=dy/e*o2*(.4+sd);vel[j+2]+=(sd-.5)*o2*2}
      vel[j]=(vel[j]+ax*dt)*damp;vel[j+1]=(vel[j+1]+ay*dt)*damp;vel[j+2]=(vel[j+2]+az*dt)*damp;
      pos[j]+=vel[j]*dt;pos[j+1]+=vel[j+1]*dt;pos[j+2]+=vel[j+2]*dt;
    }
    burst=0;
  }
  function draw(){
    look.a=alpha*(still.matches?1:ease(born/1.1));skin();if(g2)return flat();gl.uniform1f(un.a,look.a);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    if(hero&&tex){var r=img.getBoundingClientRect();gl.uniform4f(un.r,(r.left+scrollX-L)/W,1-(r.bottom+scrollY-T)/H,r.width/W,r.height/H)}else gl.uniform4f(un.r,0,0,0,0);
    gl.bufferSubData(gl.ARRAY_BUFFER,0,pos);gl.drawArrays(gl.POINTS,0,n);
  }
  /* the same picture without WebGL: points sorted into eight shades, each filled in one go */
  function flat(){
    var B8=[],i,j,k,w=look.w,r=hero&&tex===1?img.getBoundingClientRect():null,rx=r&&r.left+scrollX-L,ry=r&&r.top+scrollY-T,ox=cx-L,oy=cy-T;for(i=0;i<16;i++)B8.push([]);
    for(i=0,j=0;i<n;i++,j+=3){
      var z=pos[j+2],f=3.2/(3.2-z),x=ox+pos[j]*f*U,y=oy-pos[j+1]*f*U,s=look.z*f*(.62+seed[i]*.9)*.5,l=.5+.42*(pos[j+1]*.6-pos[j])+z*.5+(seed[i]-.5)*.35,dim=0;
      if(x<-4||y<-4||x>W+4||y>H+4)continue;
      if(r&&z<0){var a=(x-rx)/r.width,b=(y-ry)/r.height;if(a>0&&a<1&&b>0&&b<1&&look.m[((b*128|0)*128+(a*128|0))*4+3]>127)continue}
      for(k=0;k<16;k+=4)if(w[k+2]&&x/W>w[k]&&x/W<w[k+2]&&1-y/H>w[k+1]&&1-y/H<w[k+3])dim=8;
      B8[dim+Math.max(0,Math.min(7,l*8|0))].push(x,y,s);
    }
    g2.setTransform(dpr,0,0,dpr,0,0);g2.clearRect(0,0,W,H);
    for(i=0;i<16;i++){var q=B8[i],m=((i&7)+.5)/8;if(!q.length)continue;
      g2.globalAlpha=look.a*mix(.45,1,m)*(i>7?.3:1);g2.fillStyle='rgb('+look.t.map(function(v,c){return Math.round(mix(v,look.h[c],m)*255)})+')';g2.beginPath();
      for(j=0;j<q.length;j+=3){g2.moveTo(q[j]+q[j+2],q[j+1]);g2.arc(q[j],q[j+1],q[j+2],0,TAU)}g2.fill()}
  }
  function frame(now){
    raf=0;if(!seen||!W)return;
    if(document.querySelector('.dl-ov')&&!still.matches){last=0;return wake()}
    var dt=last?Math.max(0,Math.min(.033,(now-last)/1000)):0;born+=last?Math.max(0,Math.min(.2,(now-last)/1000)):0;last=now;t+=dt;
    if(hero&&!still.matches&&t>next){mode^=1;next=t+(mode?4.5:9)}
    if(now-mouse.at>90)mouse.vx=mouse.vy=0;
    step(dt,still.matches&&!shown);shown=1;draw();if(!still.matches||now-mouse.at<1600||born<.3)wake();else last=0;
  }
  function wake(){if(!raf)raf=requestAnimationFrame(frame)}
  me2={wake:function(){if(seen)wake()},place:place,hit:function(x,y){return Math.hypot(x+scrollX-cx,y+scrollY-cy)<U*1.1},pop:function(){burst=1;wake()},
    say:function(m){if(hero){mode=m;next=t+6;wake()}},hero:hero};
  place();new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;last=0;if(seen)wake()}).observe(cv);
  cv.addEventListener('webglcontextlost',function(e){e.preventDefault();seen=false;cv.remove()});
  all.push(me2);
}
var me2,room=null;
function each(k,a,b){all.forEach(function(o){o[k](a,b)})}
function start(){
  var s=me&&me.dataset,sh=s&&s.shape;
  if(sh){var at=document.querySelector(s.at||'h1');at&&Obj({shape:sh,at:at,scale:+s.scale||1,soft:1,tint:s.tint||'#1d8fbf',dark:s.tintDark||s.tint||'#60c8ed'})}
  document.querySelectorAll('[data-points]').forEach(function(e){Obj({shape:e.dataset.points,at:e,slot:true,scale:+e.dataset.scale||1,soft:+e.dataset.soft||1,tint:e.dataset.tint||'#1d8fbf',dark:e.dataset.tint||'#60c8ed'})});
  if(!all.length)return;
  addEventListener('pointermove',function(e){var n=performance.now(),d=n-mouse.at;if(d<90){mouse.vx=(e.clientX-mouse.x)/Math.max(8,d)*16*.06;mouse.vy=(e.clientY-mouse.y)/Math.max(8,d)*16*.06}mouse.x=e.clientX;mouse.y=e.clientY;mouse.at=n;each('wake')},{passive:true});
  addEventListener('pointerdown',function(e){mouse.x=e.clientX;mouse.y=e.clientY;mouse.at=performance.now();if(!still.matches&&!(e.target.closest&&e.target.closest('a,button,input')))all.forEach(function(o){if(o.hit(e.clientX,e.clientY))o.pop()})},{passive:true});
  function off(){mouse.x=mouse.y=-1e4;mouse.vx=mouse.vy=0}
  root.addEventListener('pointerleave',off);addEventListener('pointercancel',off);addEventListener('pointerup',function(e){if(e.pointerType==='touch')off()});
  var h=document.querySelector('.px-hero');h&&all[0].hero&&h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect();all[0].say(e.clientY>r.top+r.height/2?1:0)},{passive:true});
  new ResizeObserver(function(){each('place')}).observe(document.body);addEventListener('resize',function(){each('place')});
  new MutationObserver(function(){each('place')}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  document.fonts&&document.fonts.ready.then(function(){each('place')});
}
/* on a phone the object gets its own space above the title */
if(me&&me.dataset.shape&&me.dataset.shape!=='brush'&&innerWidth<760){var hdr=document.querySelector('.sh');if(hdr){room=document.createElement('div');room.setAttribute('aria-hidden','true');room.style.cssText='height:150px;margin:0 20px';hdr.insertAdjacentElement('afterend',room)}}
if(document.readyState==='complete')start();else addEventListener('load',start);
})();

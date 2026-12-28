/* The paper note: a sheet that bends, catches the light, and shows what is inside it when held up.
   WebGL draws it only while something is moving. Without WebGL the two pictures in the page crossfade instead. */
(function(){
var st=document.getElementById('note');if(!st)return;
var box=st.querySelector('.note'),im=box.querySelectorAll('img'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.createElement('canvas'),g;
var VS='#version 300 es\nin vec2 a;uniform vec2 S,R;uniform vec4 P;uniform vec3 T;uniform vec2 W;uniform float K;out vec2 v;out vec3 n;out vec3 q;'+
'vec3 f(vec2 u){float x=u.x-.5,y=u.y-.5,r=smoothstep(.62,1.,(u.x*1.5+u.y)/2.5);float z=P.x*W.x*.13*cos(3.6*x+.5*y)+P.y*W.x*.035*sin(7.*u.x+2.4*u.y-P.w)+P.z*W.x*.10*r*r;return vec3(x*W.x*(1.-abs(P.x)*.02),y*W.y,z);}'+
'mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float a){float s=sin(a),c=cos(a);return mat3(c,s,0,-s,c,0,0,0,1);}'+
'void main(){mat3 m=rz(T.z)*rx(T.x)*ry(T.y);vec3 p=f(a),e=f(a+vec2(.004,0))-p,d=f(a+vec2(0,.004))-p;n=m*normalize(cross(e,d));p=m*p*K;q=p;v=a;float w=1.-p.z/1200.;vec2 o=(p.xy+vec2(0,-R.y))*2./S;gl_Position=vec4(o.x,-o.y,-p.z/2000.*w,w);}';
var FS='#version 300 es\nprecision highp float;in vec2 v;in vec3 n;in vec3 q;uniform sampler2D A,B,M;uniform vec4 H;uniform vec2 W;uniform vec2 V;out vec4 o;'+
'vec3 hue(float t){return .5+.5*cos(6.2832*(t+vec3(0.,.33,.67)));}'+
'void main(){vec4 a=texture(A,v,-.6),b=texture(B,v,-.6);vec2 k=texture(M,v,-.4).rg;vec3 N=normalize(n),L=normalize(vec3(-.42,-.58,1.));'+
'float d=dot(N,L)-L.z,t=N.x*1.9+N.y*1.3+V.x;'+
/* ink that changes colour as the note tilts */
'vec3 ink=mix(vec3(.05,.33,.27),vec3(.10,.27,.58),smoothstep(-.28,.22,t));ink=mix(ink,vec3(.45,.17,.42),smoothstep(.22,.7,t));'+
/* foil: a bright band that slides, with fine rainbow lines */
'float s=pow(max(0.,1.-abs(fract(v.y*1.15+t*1.7)-.5)*2.3),2.2);vec3 foil=mix(vec3(.50,.55,.56),vec3(1.),s)*mix(vec3(1.),hue(v.y*2.2+t*2.4)*1.25+.2,.42);'+
'vec3 f=a.rgb*(1.+d*1.15);f=mix(f,foil*a.a,k.g*.94);f=mix(f,ink*(1.+d*.8+pow(max(0.,1.-abs(t*2.)),6.)*.5)*a.a,k.r*.96);'+
/* light from behind, strongest where the lamp is */
'vec2 r=(v-H.yz)*W/W.x;float l=exp(-dot(r,r)*5.5),x=clamp(H.x*(H.w+l*1.35),0.,1.);vec3 h=b.rgb*(.80+.36*l);h=mix(h,h*vec3(.10,.26,.22),k.r*.95);'+
'o=vec4(mix(f,h,x),a.a);}';
var SV='#version 300 es\nin vec2 a;uniform vec2 S;out vec2 p;void main(){p=(a-.5)*S;gl_Position=vec4(p.x*2./S.x,-p.y*2./S.y,.9,1);}';
var SF='#version 300 es\nprecision highp float;in vec2 p;uniform vec2 W;uniform vec4 D;out vec4 o;void main(){float s=sin(-D.w),c=cos(-D.w);vec2 q=p-vec2(D.x*.25,D.x);q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);vec2 e=abs(q)-W*.5*D.z+D.y*.6;float r=length(max(e,0.))+min(max(e.x,e.y),0.);float a=smoothstep(D.y,-D.y,r);o=vec4(0.,0.,0.,a*.26);}';
function prog(a,b){var p=g.createProgram();[[35633,a],[35632,b]].forEach(function(s){var h=g.createShader(s[0]);g.shaderSource(h,s[1]);g.compileShader(h);if(!g.getShaderParameter(h,35713))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)});g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw Error('link');var u={},i=g.getProgramParameter(p,35718);while(i--){var q=g.getActiveUniform(p,i).name;u[q]=g.getUniformLocation(p,q)}return{p:p,u:u}}
var A,B,cnt,W=0,H=0,D=1,nw=0,raf=0,last=0,ph=0,seen=still,hot=null,sweep=-1;
/* springs: value, speed, target, stiffness, damping */
var z={bend:[.16,0,.16,46,6.2],wave:[0,0,0,30,4.6],curl:[.55,0,.55,60,8],rx:[0,0,0,70,11],ry:[0,0,0,70,11],rz:[-.07,0,-.07,60,10],k:[1,0,1,90,13],hold:[0,0,0,40,12],lx:[.5,0,.5,50,13],ly:[.5,0,.5,50,13],y:[0,0,0,80,12]};
function tex(i,img,rgb){var t=g.createTexture();g.activeTexture(33984+i);g.bindTexture(3553,t);g.pixelStorei(37441,!rgb);g.texImage2D(3553,0,6408,6408,5121,img);g.generateMipmap(3553);g.texParameteri(3553,10241,9987);g.texParameteri(3553,10242,33071);g.texParameteri(3553,10243,33071);var x=g.getExtension('EXT_texture_filter_anisotropic');if(x)g.texParameterf(3553,x.TEXTURE_MAX_ANISOTROPY_EXT,8)}
function init(){
  g=c.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});if(!g)return false;
  A=prog(VS,FS);B=prog(SV,SF);
  var nx=72,ny=28,v=[],e=[],x,y,i;for(y=0;y<=ny;y++)for(x=0;x<=nx;x++)v.push(x/nx,y/ny);
  for(y=0;y<ny;y++)for(x=0;x<nx;x++){i=y*(nx+1)+x;e.push(i,i+1,i+nx+1,i+1,i+nx+2,i+nx+1)}cnt=e.length;
  g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array(v),35044);g.bindBuffer(34963,g.createBuffer());g.bufferData(34963,new Uint16Array(e),35044);
  g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);g.enable(3042);g.blendFunc(1,771);
  return true}
function size(){var r=st.getBoundingClientRect();if(!r.width)return;D=Math.min(2.5,devicePixelRatio||1);W=r.width;H=r.height;nw=box.offsetWidth;c.width=Math.round(W*D);c.height=Math.round(H*D);g.viewport(0,0,c.width,c.height);wake()}
function draw(){var nh=nw*600/1260,h=z.hold[0];
  g.clearColor(0,0,0,0);g.clear(16640);
  g.useProgram(B.p);g.uniform2f(B.u.S,W,H);g.uniform2f(B.u.W,nw,nh);var up=(z.k[0]-1)*120+z.bend[0]*22+4;g.uniform4f(B.u.D,up*.8+z.y[0]*-.2,up*1.25+3,z.k[0],z.rz[0]);if(h<.98)g.drawElements(4,cnt,5123,0);
  g.useProgram(A.p);g.uniform1i(A.u.A,0);g.uniform1i(A.u.B,1);g.uniform1i(A.u.M,2);
  g.uniform2f(A.u.S,W,H);g.uniform2f(A.u.R,0,-z.y[0]);g.uniform2f(A.u.W,nw,nh);g.uniform1f(A.u.K,z.k[0]);
  g.uniform4f(A.u.P,z.bend[0],z.wave[0],z.curl[0],ph);g.uniform3f(A.u.T,z.rx[0],z.ry[0],z.rz[0]);g.uniform4f(A.u.H,Math.max(0,h),z.lx[0],z.ly[0],.62);g.uniform2f(A.u.V,z.ry[0]*2.2-z.rx[0],0);
  g.drawElements(4,cnt,5123,0);
  st.style.setProperty('--lx',(50+(z.lx[0]-.5)*nw/W*100)+'%');st.style.setProperty('--ly',(50+(z.ly[0]-.5)*nh/H*100)+'%')}
function step(dt){var mv=0;ph+=dt*5.5;
  if(sweep>=0){sweep+=dt/1.5;var t=Math.min(1,sweep);z.lx[2]=t<.8?.1+t*1.0:.5;if(sweep>=1)sweep=-1;mv=1}
  for(var n in z){var s=z[n],a=(s[2]-s[0])*s[3]-s[1]*s[4];s[1]+=a*dt;s[0]+=s[1]*dt;mv+=Math.abs(s[2]-s[0])+Math.abs(s[1])*.1}
  return mv}
function loop(t){var d=Math.min(.05,(t-last)/1000||.016),i,mv=0;last=t;for(i=0;i<4;i++)mv=step(d/4);
  if(mv<.004){for(var n in z){z[n][0]=z[n][2];z[n][1]=0}draw();raf=0;return}
  draw();raf=requestAnimationFrame(loop)}
function wake(){if(still){for(var n in z){z[n][0]=z[n][2];z[n][1]=0}draw();return}if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function on(){return st.getAttribute('aria-pressed')==='true'}
function hold(){var o=on();z.hold[2]=o?1:0;z.bend[2]=o?.05:.16;z.curl[2]=o?.12:.55;z.rz[2]=o?0:-.07;z.k[2]=o?1.05:1;z.y[2]=o?-4:0;
  if(!still){z.wave[1]+=o?5:3.4;z.bend[1]+=o?-1.4:1.2}
  if(o){if(still||hot){z.ly[2]=.5;if(still)z.lx[2]=.5}else{z.lx[0]=z.lx[2]=.1;z.ly[0]=z.ly[2]=.48;sweep=0}}wake()}
function move(e){if(e.pointerType==='touch'&&!on())return;var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  if(on()){sweep=-1;z.lx[2]=Math.max(0,Math.min(1,.5+x*W/nw));z.ly[2]=Math.max(0,Math.min(1,.5+y*H/(nw*.476)));z.ry[2]=x*.12;z.rx[2]=-y*.12}
  else{z.ry[2]=x*.5;z.rx[2]=-y*.42;if(hot)z.wave[1]+=Math.min(.5,Math.abs(x-hot)*5)}hot=x||.001;wake()}
function leave(){hot=null;z.rx[2]=z.ry[2]=0;if(on()){z.lx[2]=z.ly[2]=.5}wake()}
function start(){
  var F=im[0],L=im[1],m=new Image(),n=0;function go(){try{
    if(!init())return;tex(0,F);tex(1,L);tex(2,m,true);
    c.setAttribute('aria-hidden','true');c.className='nc';st.appendChild(c);st.classList.add('gl3');
    c.addEventListener('webglcontextlost',function(e){e.preventDefault();cancelAnimationFrame(raf);raf=1;st.classList.remove('gl3');c.remove()});
    if(!still){z.bend[0]=1.05;z.wave[0]=1.5;z.y[0]=-26;z.rx[0]=.34;z.rz[0]=.05;z.curl[0]=1.4}
    hold();size();new ResizeObserver(size).observe(st);
    st.addEventListener('click',function(){hold()});if(!still){st.addEventListener('pointermove',move);st.addEventListener('pointerleave',leave)}
  }catch(e){st.classList.remove('gl3');if(c.parentNode)c.remove()}};function got(){if(++n===3)go()}
  m.onload=got;m.src='art/about/note-mask.webp';[F,L].forEach(function(i){i.loading='eager';if(i.complete&&i.naturalWidth)got();else i.addEventListener('load',got,{once:true})})}
if(!('IntersectionObserver' in window)||!('ResizeObserver' in window))return;
var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();start()}},{threshold:.35});o.observe(st);
})();

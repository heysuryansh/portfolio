/* The coin: struck metal. Each face is a relief map, so the light really moves across the letters as it turns.
   Drawn only while it moves. Without WebGL the two pictures in the page flip instead. */
(function(){
var st=document.getElementById('coin');if(!st)return;
var box=st.querySelector('.coin'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.createElement('canvas'),g,deg=0;
var M='mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0,-s,0,1,0,s,0,c);}';
/* a.xy on the unit disc, a.z = side (+1 front, -1 back), a.w = 1 for the ridged edge */
var VS='#version 300 es\nin vec4 a;uniform vec2 S;uniform vec4 T;uniform float Q;out vec3 o;out vec3 q;out float e;flat out float f;out mat3 m;'+M+
'void main(){m=rx(T.x)*ry(T.y);float h=.062;o=vec3(a.xy,a.z*h);e=a.w;f=a.z;vec3 p=m*o*Q*T.z;q=p/Q;float w=1.-p.z/900.;gl_Position=vec4(p.x*2./S.x,-(p.y-T.w)*2./S.y,-p.z/2000.*w,w);}';
var FS='#version 300 es\nprecision highp float;in vec3 o;in vec3 q;in float e;flat in float f;in mat3 m;uniform sampler2D A,B;uniform vec2 L;out vec4 z;'+
/* the room it reflects: pale ceiling, dark floor, one window and one thin strip */
'float room(vec3 r){r.x+=L.x;r.y+=L.y;float s=mix(.16,.74,smoothstep(.75,-.65,r.y));float w=smoothstep(.36,.12,abs(r.x+.46))*smoothstep(.44,.16,abs(r.y+.42));float k=smoothstep(.10,.03,abs(r.x*.8+r.y*.5-.42));return s+w*.62+k*.40-.22*smoothstep(.35,.8,r.x)*smoothstep(-.3,.5,r.y);}'+
'void main(){vec3 n;float v=.5;if(e>.5){float t=atan(o.y,o.x);n=normalize(vec3(o.xy,0.)+vec3(-o.y,o.x,0.)*sin(t*132.)*.75);v=.42+.2*cos(t*132.);if(abs(o.z)>.052)n=normalize(vec3(o.xy,sign(o.z)));}'+
'else{vec2 u=vec2(o.x*f,o.y)*1000./2048.+.5;vec3 h;if(f>0.)h=vec3(texture(A,vec2((clamp(u.x,.002,.998))/3.,u.y),-.5).r,texture(A,vec2((clamp(u.x,.002,.998)+1.)/3.,u.y),-.5).r,texture(A,vec2((clamp(u.x,.002,.998)+2.)/3.,u.y),-.5).r);else h=vec3(texture(B,vec2((clamp(u.x,.002,.998))/3.,u.y),-.5).r,texture(B,vec2((clamp(u.x,.002,.998)+1.)/3.,u.y),-.5).r,texture(B,vec2((clamp(u.x,.002,.998)+2.)/3.,u.y),-.5).r);'+
'vec2 d=(h.xy-.502)*2.;n=vec3(d.x*f,d.y,f*sqrt(max(.02,1.-dot(d,d))));v=h.z;}'+
'n=normalize(m*n);vec3 V=normalize(vec3(-q.xy*.34,1.));if(dot(n,V)<0.)n=normalize(n-V*dot(n,V)*1.02);vec3 r=reflect(-V,n);'+
'float s=room(r)*.72+room(normalize(r+vec3(.13,.05,0.)))*.14+room(normalize(r-vec3(.05,.13,0.)))*.14;s*=mix(.34,1.12,smoothstep(.12,.62,v));s+=.10*smoothstep(.6,.95,v);'+
'vec3 k=mix(vec3(.20,.19,.175),vec3(.93,.945,.955),smoothstep(.02,.72,s));k+=vec3(1.)*max(0.,s-.82)*.55;k=mix(k*vec3(1.,.975,.93),k,smoothstep(.2,.55,v));z=vec4(min(k,1.),1.);}';
var SV='#version 300 es\nin vec4 a;uniform vec2 S;uniform vec4 T;uniform float Q;out vec2 p;void main(){p=a.xy*1.5;float w=max(.08,abs(cos(T.y)));float u=(T.z-1.)*Q;gl_Position=vec4((p.x*Q*w+u*.25)*2./S.x,-(p.y*Q-T.w*.2+u*.8+Q*.05)*2./S.y,.9,1);}';
var SF='#version 300 es\nprecision highp float;in vec2 p;uniform vec4 T;out vec4 z;void main(){float s=.05+(T.z-1.)*1.6+abs(sin(T.y))*.05;z=vec4(0,0,0,.30*smoothstep(1.+s,1.-s,length(p)));}';
function prog(a,b){var p=g.createProgram();[[35633,a],[35632,b]].forEach(function(s){var h=g.createShader(s[0]);g.shaderSource(h,s[1]);g.compileShader(h);if(!g.getShaderParameter(h,35713))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)});g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw Error('link');var u={},i=g.getProgramParameter(p,35718);while(i--){var q=g.getActiveUniform(p,i).name;u[q]=g.getUniformLocation(p,q)}return{p:p,u:u}}
var A,B,cnt,flat,W,H,Q,raf=0,last=0;
/* springs: value, speed, target, stiffness, damping */
var z={rx:[.10,0,.10,60,9],ry:[-.17,0,-.17,34,5.6],k:[1,0,1,70,9],y:[0,0,0,60,9],lx:[0,0,0,50,11],ly:[0,0,0,50,11]},tilt=0;
function init(){g=c.getContext('webgl2',{alpha:true,antialias:true});if(!g)return false;A=prog(VS,FS);B=prog(SV,SF);
  var v=[],n=180,i,a,b,C=Math.cos,S=Math.sin,t=Math.PI*2/n;
  for(i=0;i<n;i++){a=i*t;b=a+t;v.push(0,0,1,0,C(a),S(a),1,0,C(b),S(b),1,0)}flat=v.length/4;
  for(i=0;i<n;i++){a=i*t;b=a+t;v.push(0,0,-1,0,C(b),S(b),-1,0,C(a),S(a),-1,0)}
  for(i=0;i<n;i++){a=i*t;b=a+t;v.push(C(a),S(a),1,1,C(b),S(b),1,1,C(a),S(a),-1,1,C(b),S(b),1,1,C(b),S(b),-1,1,C(a),S(a),-1,1)}cnt=v.length/4;
  g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array(v),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,5126,false,0,0);g.blendFunc(1,771);return true}
function tex(i,m){g.activeTexture(33984+i);g.bindTexture(3553,g.createTexture());g.texImage2D(3553,0,6408,6408,5121,m);g.generateMipmap(3553);g.texParameteri(3553,10241,9987);g.texParameteri(3553,10242,33071);g.texParameteri(3553,10243,33071)}
function size(){var r=st.getBoundingClientRect(),D=Math.min(2.5,devicePixelRatio||1);if(!r.width)return;W=r.width;H=r.height;Q=box.offsetWidth/2;c.width=Math.round(W*D);c.height=Math.round(H*D);g.viewport(0,0,c.width,c.height);wake()}
function set(p){g.useProgram(p.p);g.uniform2f(p.u.S,W,H);g.uniform1f(p.u.Q,Q);g.uniform4f(p.u.T,z.rx[0],z.ry[0],z.k[0],z.y[0])}
function draw(){g.clearColor(0,0,0,0);g.clear(16640);g.enable(3042);g.disable(2929);set(B);g.drawArrays(4,0,flat);g.disable(3042);g.enable(2929);set(A);g.uniform1i(A.u.A,0);g.uniform1i(A.u.B,1);g.uniform2f(A.u.L,z.lx[0],z.ly[0]);g.drawArrays(4,0,cnt)}
function rest(){for(var n in z){z[n][0]=z[n][2];z[n][1]=0}draw()}
function loop(t){var d=Math.min(.05,(t-last)/1000||.016)/4,mv=0,i,n,s;last=t;for(i=0;i<4;i++){mv=0;for(n in z){s=z[n];s[1]+=((s[2]-s[0])*s[3]-s[1]*s[4])*d;s[0]+=s[1]*d;mv+=Math.abs(s[2]-s[0])+Math.abs(s[1])*.1}}
  if(mv<.004){rest();raf=0}else{draw();raf=requestAnimationFrame(loop)}}
function wake(){if(still)rest();else if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function aim(){z.ry[2]=deg*Math.PI/180-.17+tilt}
function flip(){deg+=540;if(c.parentNode){aim();if(!still){z.k[1]+=1.9;z.y[1]+=230;z.rx[1]+=2.2}wake()}box.style.transform='rotateY('+deg+'deg)'}
function start(){var a=new Image(),b=new Image(),n=0;a.onload=b.onload=function(){if(++n<2)return;try{if(!init())return;tex(0,a);tex(1,b);c.setAttribute('aria-hidden','true');c.className='nc';st.appendChild(c);st.classList.add('gl3');
  c.addEventListener('webglcontextlost',function(e){e.preventDefault();cancelAnimationFrame(raf);raf=0;st.classList.remove('gl3');c.remove()});
  aim();if(still||deg){z.ry[0]=z.ry[2]}size();new ResizeObserver(size).observe(st);
  if(!still){if(!deg){z.ry[0]=-Math.PI*2-.17;z.k[1]=1.9;z.y[1]=230;z.rx[1]=2.2}wake();st.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt=.17+x*.9;z.rx[2]=-y*.8;z.lx[2]=x*.3;z.ly[2]=y*.3;aim();wake()});
    st.addEventListener('pointerleave',function(){tilt=0;z.rx[2]=.10;z.lx[2]=z.ly[2]=0;aim();wake()})}
}catch(e){st.classList.remove('gl3');if(c.parentNode)c.remove()}};a.src='art/about/coin-a.webp';b.src='art/about/coin-b.webp'}
st.addEventListener('click',flip);
if(!('IntersectionObserver' in window)||!('ResizeObserver' in window))return;
var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();start()}},{threshold:.5});o.observe(st);
})();

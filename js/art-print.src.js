/* The lit frame in the Art section (three.js).
   index.html owns the carousel: which picture shows, the caption, the buttons. This file only
   draws it: a framed sheet on the section's own wall colour, with the light at the pointer.
   A new picture arrives the way ink soaks into paper, starting from its centre, while the
   frame changes to that picture's shape.
   Loaded only when the section is near. With reduced motion the light still follows the pointer,
   but the frame does not tilt and pictures change at once. Without it (no WebGL, data saver) the
   framed image underneath stays, lit by a simpler light in CSS, and the carousel works the same.
   Rebuild js/art-print.js after a change here, with three@0.188.0 installed:
     npx esbuild@0.25 js/art-print.src.js --bundle --minify --format=iife --legal-comments=inline --outfile=js/art-print.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, PlaneGeometry, BoxGeometry, Shape, Path, ExtrudeGeometry,
  MeshStandardMaterial, SpotLight, TextureLoader, DataTexture, PMREMGenerator, SRGBColorSpace, PCFShadowMap, Vector2
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const stage = document.getElementById('print');
const canvas = document.createElement('canvas'), still = matchMedia('(prefers-reduced-motion: reduce)');
canvas.setAttribute('aria-hidden', 'true');

/* sizes, in the scene's own units. Every picture gets the same area; the frame follows its shape */
const AREA = 4.95, GAP = .27, BAR = .085, DEEP = .13, W = 3.26, H = 2.36; /* W, H: the sheet the frame is modelled at */
const now = { w: W, h: H }, from = { w: W, h: H }, goal = { w: W, h: H };   /* the sheet as it is, was and will be */

function start() {
  const gl = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), cam = new PerspectiveCamera(26, 1, .1, 40), piece = new Group();
  scene.add(piece);
  const pm = new PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();

  /* wall: glows with exactly the section colour, the light only adds to it */
  const wall = new Mesh(new PlaneGeometry(30, 16), new MeshStandardMaterial({ color: 0x7c7e84, roughness: 1 }));
  wall.position.z = -.46; wall.receiveShadow = true; scene.add(wall);
  const wallColour = () => wall.material.emissive.set(getComputedStyle(stage.closest('.art')).backgroundColor);

  /* frame: a rectangle with a rectangular hole, bevelled. The back is a solid board, so the
     whole piece throws one full shadow and no light comes through the picture */
  const s = new Shape(), hole = new Path(), rect = (p, w, h) => p.moveTo(-w / 2, -h / 2).lineTo(w / 2, -h / 2).lineTo(w / 2, h / 2).lineTo(-w / 2, h / 2).closePath();
  rect(s, W + BAR * 2, H + BAR * 2); rect(hole, W, H); s.holes.push(hole);
  const dark = new MeshStandardMaterial({ color: 0x17130f, roughness: .34, metalness: .1, envMap: env, envMapIntensity: .32 });
  const bar = new Mesh(new ExtrudeGeometry(s, { depth: DEEP, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 3 }), dark);
  const back = new Mesh(new BoxGeometry(W + BAR * 2 - .02, H + BAR * 2 - .02, .05), dark);
  bar.position.z = -.05; back.position.z = -.045; bar.castShadow = bar.receiveShadow = back.castShadow = true; piece.add(bar, back);
  /* every point of both shapes is a corner, so a new shape only moves corners: the bars keep their thickness */
  const parts = [bar, back].map(m => { m.frustumCulled = false; return { at: m.geometry.attributes.position, base: m.geometry.attributes.position.array.slice() }; });
  const reshape = () => {
    parts.forEach(({ at, base }) => { for (let i = 0; i < base.length; i += 3) { at.array[i] = base[i] + Math.sign(base[i]) * (now.w - W) / 2; at.array[i + 1] = base[i + 1] + Math.sign(base[i + 1]) * (now.h - H) / 2; } at.needsUpdate = true; });
    sheet.scale.set((now.w + .02) / (W + .02), (now.h + .02) / (H + .02), 1); u.uS.value.set(now.w, now.h);
  };

  /* the sheet shows picture A, with picture B soaking in over it */
  const blank = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
  const u = { uA: { value: blank }, uB: { value: blank }, uS: { value: new Vector2(W, H) }, aA: { value: 1.5 }, aB: { value: 1.5 }, kA: { value: 1 }, kB: { value: 1 }, uP: { value: 0 }, uE: { value: 1 } };
  const paper = new MeshStandardMaterial({ color: 0xfffcf6, roughness: .95, bumpMap: blank, bumpScale: -.9, emissive: 0xfffcf6 });
  paper.defines = { ...paper.defines, USE_UV: '' };
  paper.onBeforeCompile = m => {
    Object.assign(m.uniforms, u);
    m.fragmentShader = m.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D uA,uB; uniform vec2 uS; uniform float aA,aB,kA,kB,uP,uE; float rv; vec4 art;
        float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
        vec4 pic(sampler2D t,float r,vec2 uv){ /* the picture fills the opening, never stretched, with a pressed edge */
          vec2 p=(uv-.5)*uS,o=uS-2.*${GAP.toFixed(3)},d=abs(p)-o*.5,a=fwidth(p)*.75;
          vec2 q=p/(r>o.x/o.y?vec2(o.y*r,o.y):vec2(o.x,o.x/r))+.5;
          float i=(1.-smoothstep(-a.x,a.x,d.x))*(1.-smoothstep(-a.y,a.y,d.y));
          float e=max(d.x,d.y);float line=smoothstep(.0,.007,e)*(1.-smoothstep(.0095,.021,e));
          return vec4(mix(vec3(1.-.22*line),texture2D(t,clamp(q,.001,.999)).rgb,i),i);} /* .a: inside the picture */
        float high(vec2 uv){return mix(mix(1.,pic(uA,aA,uv).g,kA),mix(1.,pic(uB,aB,uv).g,kB),uE);}`)
      .replace('#include <bumpmap_pars_fragment>', BUMP)
      .replace('#include <map_fragment>', `
        vec2 g=(vUv-.5)*uS/2.36;float edge=length(g)+.34*n2(g*7.+9.)+.12*n2(g*31.+40.)+.05*n2(g*140.+160.);
        rv=smoothstep(0.,.07,uP*1.6-edge);
        art=mix(pic(uA,aA,vUv),pic(uB,aB,vUv),rv);
        diffuseColor.rgb*=art.rgb;`)
      .replace('#include <roughnessmap_fragment>', 'float inky=mix(kA,kB,rv);float roughnessFactor=mix(mix(.95,.8,art.a),mix(.52,.95,art.g),inky);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance*=art.rgb*(.06+.11*(1.-inky)*art.a);');
  };
  const BUMP = `
    uniform sampler2D bumpMap; uniform float bumpScale;
    vec2 dHdxy_fwd(){float h=high(vUv);return bumpScale*vec2(high(vUv+dFdx(vUv))-h,high(vUv+dFdy(vUv))-h);}
    vec3 perturbNormalArb(vec3 p,vec3 n,vec2 d,float f){
      vec3 x=normalize(dFdx(p)),y=normalize(dFdy(p)),a=cross(y,n),b=cross(n,x);float t=dot(x,a)*f;
      return normalize(abs(t)*n-sign(t)*(d.x*a+d.y*b));}`;
  const sheet = new Mesh(new PlaneGeometry(W + .02, H + .02), paper); sheet.receiveShadow = true; piece.add(sheet);

  /* pictures: loaded once, the next one early */
  const store = {}, load = src => store[src] = store[src] || new Promise((ok, no) => new TextureLoader().load(src, t => {
    t.colorSpace = SRGBColorSpace; t.anisotropy = gl.capabilities.getMaxAnisotropy(); gl.initTexture(t); ok(t);
  }, undefined, no));
  let want = '', p0 = 0, soak = 2.6;
  const show = ({ src, ink, next }) => {
    want = src;
    load(src).then(t => {
      if (want !== src) return;
      if (ready) { u.uA.value = u.uB.value; u.aA.value = u.aB.value; u.kA.value = u.kB.value; p0 = performance.now(); u.uP.value = 0; u.uE.value = 0; soak = 1.5; }
      const a = t.image.width / t.image.height, k = Math.min(2.4, Math.max(.55, a)), w = Math.sqrt(AREA * k);
      Object.assign(from, now); goal.w = w + GAP * 2; goal.h = w / k + GAP * 2;
      if (!ready) { Object.assign(now, goal); reshape(); }
      u.uB.value = t; u.aB.value = a; u.kB.value = ink ? 1 : 0;
      ready = true; wake(); if (next) load(next).catch(() => {});
    }).catch(() => { if (!ready) canvas.remove(); });
  };

  /* the light */
  const lamp = new SpotLight(0xfff0de, 0, 0, .95, 1, 1.6);
  lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.radius = 5; lamp.shadow.bias = -.0006; lamp.shadow.normalBias = .02;
  lamp.shadow.camera.near = .3; lamp.shadow.camera.far = 12; scene.add(lamp, lamp.target);

  /* size: the frame always fits, with room around it for the light */
  let cw = 0, ch = 0;
  const size = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || (w === cw && h === ch)) return;
    cw = w; ch = h; gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); gl.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
    paper.bumpScale = -.9 * Math.min(1, w / 1100); /* on a small frame the relief would eat the fine lines */
    wake();
  };

  /* aim: -1 to 1 across the frame. rest is where the light waits */
  const rest = { x: -.42, y: .5 }, to = { ...rest }, at = { x: -1.5, y: 1.1 };
  let raf = 0, seen = false, ready = false, t0 = 0, last = 0, held = false;
  const place = power => {
    const OW = now.w + BAR * 2, OH = now.h + BAR * 2, k = 2 * Math.tan(cam.fov * Math.PI / 360);
    cam.position.z = Math.max(OH / .8 / k, OW / .86 / (k * cam.aspect));
    lamp.position.set(at.x * OW * .56, at.y * OH * .56 + .25, 1.75);
    lamp.target.position.set(at.x * OW * .31, at.y * OH * .28, 0);
    lamp.intensity = 10.5 * power;
    const tilt = still.matches ? 0 : 1;
    piece.rotation.set(-at.y * .075 * tilt, at.x * .15 * tilt, 0);
    cam.position.x = at.x * .22 * tilt; cam.position.y = at.y * .1 * tilt; cam.lookAt(0, 0, 0);
    gl.render(scene, cam);
  };
  const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  const frame = ms => {
    raf = 0; if (!seen || !ready) return;
    if (!t0) { t0 = last = ms; p0 = ms + 700; canvas.classList.add('on'); }
    if (still.matches) { u.uP.value = u.uE.value = 1; Object.assign(now, goal); reshape(); Object.assign(at, to); place(1); return; }
    const dt = Math.min(.05, (ms - last) / 1000), t = (ms - t0) / 1000, q = (ms - p0) / 1000; last = ms;
    u.uP.value = 1 - (1 - Math.min(1, Math.max(0, q / soak))) ** 2; if (u.uE.value < 1) u.uE.value = ease(q / .4);
    if (now.w !== goal.w || now.h !== goal.h) { const m = ease(q / .8); now.w = from.w + (goal.w - from.w) * m; now.h = from.h + (goal.h - from.h) * m; reshape(); }
    const f = 1 - Math.exp(-dt * (t < 2.4 && !held ? 1.6 : 6));
    at.x += (to.x - at.x) * f; at.y += (to.y - at.y) * f;
    place(ease(t / 1.1));
    if (q < soak + .1 || Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > .002) wake(); /* then rest: nothing runs while nothing moves */
  };
  const wake = () => { if (!raf && seen && ready) raf = requestAnimationFrame(frame); };

  const aim = e => {
    const OW = now.w + BAR * 2, OH = now.h + BAR * 2;
    const r = stage.getBoundingClientRect(), k = Math.min(r.width * .86, r.height * .8 * OW / OH) / 2;
    held = true; to.x = Math.max(-1.25, Math.min(1.25, (e.clientX - r.left - r.width / 2) / k));
    to.y = Math.max(-1.2, Math.min(1.2, -(e.clientY - r.top - r.height / 2) / (k * OH / OW))); wake();
  };
  stage.addEventListener('pointermove', aim); stage.addEventListener('pointerdown', aim);
  stage.addEventListener('pointerleave', () => { Object.assign(to, rest); wake(); });
  stage.addEventListener('print:show', e => show(e.detail));
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); canvas.remove(); });
  new ResizeObserver(size).observe(stage);
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; wake(); }, { threshold: .25 }).observe(stage);
  new MutationObserver(() => { wallColour(); setTimeout(() => { wallColour(); wake(); }, 350); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  wallColour(); stage.appendChild(canvas); size(); show(stage.now);
  /* for checks only: hold one moment. p is how far the new picture has soaked in */
  stage.__at = (p, x, y, m = 1) => { cancelAnimationFrame(raf); raf = 1; t0 = 1; u.uP.value = p; u.uE.value = 1; now.w = from.w + (goal.w - from.w) * m; now.h = from.h + (goal.h - from.h) * m; reshape(); at.x = to.x = x; at.y = to.y = y; canvas.classList.add('on'); place(1); };
  stage.__free = () => { raf = 0; };
}
try { start(); } catch (e) { canvas.remove(); }

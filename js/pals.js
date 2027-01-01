/* Pals: small objects drawn in the same style as the blue character beside the headline.
   <i data-pal="pencil"></i>   pencil, plane, quote, lost
   Recipe: one flat shape in #60C8ED, the same shape in #3A9FC6 set down and to the left, off-white eyes, ink lines.
   The eyes follow the pointer. They hold still with reduced motion. */
(function(){
var B='#3A9FC6',F='#60C8ED',W='#F8F8F8',K='#222222',S='#DDF2FB';
function two(d,x){return '<path d="'+d+'" fill="'+B+'" stroke="'+B+'" stroke-width="'+x+'" stroke-linejoin="round" transform="translate(-6 6)"/><path d="'+d+'" fill="'+F+'" stroke="'+F+'" stroke-width="'+x+'" stroke-linejoin="round"/>'}
function eyes(a,b,r,p){return '<g class="eyes"><ellipse cx="'+a[0]+'" cy="'+a[1]+'" rx="'+r+'" ry="'+(r*1.04)+'" fill="'+W+'"/><ellipse cx="'+b[0]+'" cy="'+b[1]+'" rx="'+r+'" ry="'+(r*1.04)+'" fill="'+W+'"/><g class="pup" data-r="'+(r*.34)+'"><circle cx="'+a[0]+'" cy="'+a[1]+'" r="'+p+'" fill="'+K+'"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="'+p+'" fill="'+K+'"/></g></g>'}
function line(d,w){return '<path d="'+d+'" fill="none" stroke="'+K+'" stroke-width="'+(w||3)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
var ART={
 pencil:['0 0 140 170','<g transform="translate(74 82) rotate(24)">'
  +'<path d="M-22 -62Q-22 -70 -14 -70H14Q22 -70 22 -62V34L0 72L-22 34Z" fill="'+B+'" stroke="'+B+'" stroke-width="6" stroke-linejoin="round" transform="translate(-3 8)"/>'
  +'<path d="M-22 34H22L0 72Z" fill="'+S+'" stroke="'+S+'" stroke-width="6" stroke-linejoin="round"/><path d="M-7.500 59H7.500L0 72Z" fill="'+K+'" stroke="'+K+'" stroke-width="6" stroke-linejoin="round"/>'
  +'<path d="M-22 -62Q-22 -70 -14 -70H14Q22 -70 22 -62V34Q16.500 27 11 34Q5.500 41 0 34Q-5.500 27 -11 34Q-16.500 41 -22 34Z" fill="'+F+'" stroke="'+F+'" stroke-width="6" stroke-linejoin="round"/>'
  +'<path d="M-25 -50H25" stroke="'+W+'" stroke-width="7"/>'
  +eyes([-10.500,-22],[11.500,-22],10.500,4.900)+line('M4.500 -36.500Q11 -40 18 -36.500',2.600)+line('M-6 -2Q1 3 9 -3.500',2.800)+'</g>'],
 plane:['0 0 180 160',two('M14 66L164 14L122 142L78 94Z',8)
  +'<path d="M164 14L78 94L82 128L98 114Z" fill="'+S+'" stroke="'+S+'" stroke-width="3" stroke-linejoin="round"/>'+line('M164 14L78 94',3)
  +'<g transform="rotate(-14 80 56)">'+eyes([66,60],[91,60],11.500,5.400)+line('M84 44Q91 40.500 98.500 44.500',2.800)+'</g>'],
 quote:['0 0 180 130',two('M70 16C36 24 16 48 16 82C16 102 28 114 44 114C60 114 72 102 72 87C72 72 62 62 48 61C50 46 60 35 76 30Z',6)+'<g transform="translate(84 0)">'+two('M70 16C36 24 16 48 16 82C16 102 28 114 44 114C60 114 72 102 72 87C72 72 62 62 48 61C50 46 60 35 76 30Z',6)+'</g>'
  +eyes([44,87],[128,87],15,7)+line('M116 64Q126 59 137 63',3.200)],
 lost:['0 0 300 130','<g font-family="\'Red Hat Text\',Figtree,system-ui,sans-serif" font-weight="700" font-size="132" text-anchor="middle"><g fill="'+B+'" transform="translate(-6 6)"><text x="52" y="112">4</text><text x="250" y="112">4</text></g><g fill="'+F+'"><text x="52" y="112">4</text><text x="250" y="112">4</text></g></g>'
  +'<g transform="translate(101 14)"><rect x="2" y="10" width="88" height="88" rx="28" fill="'+B+'"/><rect x="8" y="4" width="88" height="88" rx="28" fill="'+F+'"/>'+eyes([38,42],[68,42],14,6.500)+line('M60 24Q68 20 77 24')+line('M44 73Q53 66 63 72',3.200)+'</g>']
};
var css=document.createElement('style');
css.textContent='[data-pal]{display:block;font-style:normal;line-height:0;pointer-events:none}[data-pal] svg{display:block;width:100%;height:auto;overflow:visible}'
 +'[data-pal] .pup{transition:transform .25s ease-out}[data-pal] .eyes{transform-box:fill-box;transform-origin:center;animation:pal-blink 5s infinite}'
 +'@keyframes pal-blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}'
 +'@media (prefers-reduced-motion:reduce){[data-pal] .eyes{animation:none}[data-pal] .pup{transition:none}}';
document.head.appendChild(css);
var list=[];
document.querySelectorAll('[data-pal]').forEach(function(e,i){
  var a=ART[e.dataset.pal];if(!a)return;
  e.setAttribute('aria-hidden','true');e.innerHTML='<svg viewBox="'+a[0]+'">'+a[1]+'</svg>';
  e.querySelector('.eyes').style.animationDelay=(-1.7*(i+1))+'s';list.push(e);
});
if(!list.length||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(hover:hover)').matches)return;
var x=0,y=0,raf=0;
function look(){raf=0;list.forEach(function(e){
  var r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  var p=e.querySelector('.pup'),m=p.getScreenCTM().inverse(),q=new DOMPoint(x,y).matrixTransform(m),b=p.getBBox();
  var dx=q.x-(b.x+b.width/2),dy=q.y-(b.y+b.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/90)*p.dataset.r;
  p.style.transform='translate('+(dx/d*k).toFixed(2)+'px,'+(dy/d*k).toFixed(2)+'px)';
})}
addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;if(!raf)raf=requestAnimationFrame(look)},{passive:true});
})();

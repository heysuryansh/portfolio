/* About: the six objects. Each one answers a press; coin and phone move once when they first come into view, to show they can. */
(function(){var $=function(i){return document.getElementById(i)},still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var bot=document.querySelector('.bot'),say=$('perf-s'),n=0,T=['Top notes: the first few minutes.','Heart notes: the next few hours.','Base notes: what is left at night.'];
$('perf').onclick=function(){n=n%3+1;bot.dataset.n=n;say.textContent=T[n-1];bot.classList.remove('go');void bot.offsetWidth;bot.classList.add('go')};
bot.addEventListener('animationend',function(e){if(e.target===bot.querySelector('.mist i:last-child'))bot.classList.remove('go')});
var coin=document.querySelector('.coin'),deg=0;function flip(){deg+=540;coin.style.transform='rotateY('+deg+'deg)'}$('coin').onclick=flip;
function tog(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}
$('note').onclick=function(){tog(this)};
var tech=$('tech'),iso=document.querySelector('.iso'),L=[].slice.call(document.querySelectorAll('.tech li button')),Y=iso.children;
function pick(k){iso.classList.toggle('pick',k>=0);L.forEach(function(b,i){b.setAttribute('aria-pressed',i===k);Y[i].classList.toggle('on',i===k)})}
tech.onclick=function(){tog(tech);pick(-1);tech.setAttribute('aria-label',tech.getAttribute('aria-pressed')==='true'?'Put the phone back together':'Take the phone apart')};
L.forEach(function(b,i){b.setAttribute('aria-pressed',false);b.onclick=function(){var on=b.getAttribute('aria-pressed')==='true';if(tech.getAttribute('aria-pressed')!=='true')tech.click();pick(on?-1:i)}});
var cov=$('cov'),I=cov.querySelectorAll('img'),B=[].slice.call(document.querySelectorAll('.ths button')),cl=cov.querySelector('.cl');
B.forEach(function(b,i){b.onclick=function(){B.forEach(function(x,j){x.setAttribute('aria-pressed',i===j);I[j].hidden=i!==j});cl.children[0].textContent=b.getAttribute('aria-label').replace('Cover: ','');cl.children[1].textContent='Cover '+(i+1)+' of '+B.length}});
if(!still&&'IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.unobserve(e.target);if(e.target.id==='coin')flip();else if(tech.getAttribute('aria-pressed')!=='true')tech.click()})},{threshold:.6});o.observe($('coin'));o.observe(tech)}
else if(still)tech.click();
})();

/* The moving names of AI models. The newest are first, from /api/models (the research that runs every hour).
   The names wait until the visitor sees them, so that the newest is always the first one to read. */
(function(){'use strict';
var row=document.querySelector('.mrow'),track=row&&row.querySelector('.mtrack');if(!track)return;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,seen=false;
var names=[].slice.call(track.children).map(function(s){return s.textContent});names=names.slice(0,names.length/2);
function fill(){track.textContent='';[0,1].forEach(function(copy){names.forEach(function(n){var s=document.createElement('span');s.textContent=n;if(copy)s.setAttribute('aria-hidden','true');track.append(s)})});measure()}
/* one turn is exactly one copy of the list. It starts with the newest name just inside the soft left edge */
function measure(){var a=track.children[0],b=track.children[names.length],turn=b.offsetLeft-a.offsetLeft,time=names.length*(RM?12:4.8);if(!turn)return;
 track.style.setProperty('--turn',-turn+'px');track.style.animationDuration=time+'s';track.style.animationDelay=-time*(1-Math.min(.9,row.clientWidth*.13/turn))+'s'}
measure();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(!seen)measure()});
addEventListener('resize',function(){if(!seen)measure()});
function go(){seen=true;measure();row.classList.add('go')}
if(window.IntersectionObserver){row.classList.add('wait');var o=new IntersectionObserver(function(es){if(es[es.length-1].isIntersecting){o.disconnect();go()}},{threshold:.6});o.observe(row)}
fetch('/api/models').then(function(r){return r.ok?r.json():null}).then(function(d){var l=d&&d.names;if(!Array.isArray(l)||l.length<5||l.join()===names.join())return;names=l.map(String);fill()}).catch(function(){});
})();

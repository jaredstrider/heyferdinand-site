/* Spoken examples: press a sentence, hear it, see the result. */
(function(){'use strict';
var bs=[].slice.call(document.querySelectorAll('.say')),card=document.querySelector('.talk-card');if(!bs.length||!card)return;
var au=new Audio(),cur=null,h=card.querySelector('b'),p=card.querySelector('p'),k=card.querySelector('.k'),st=card.querySelector('.st');au.preload='none';
function fill(b){h.textContent=b.dataset.h;p.textContent=b.dataset.p;k.textContent=b.dataset.k;card.classList.remove('off');k.style.visibility='';st.textContent='Example'}
function stop(){au.pause();if(cur)cur.classList.remove('on');if(cur)fill(cur);cur=null}
bs.forEach(function(b){b.addEventListener('click',function(){var again=cur===b;stop();if(again)return;
 bs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});cur=b;b.classList.add('on');
 h.textContent='Listening';p.textContent='“'+b.querySelector('.said').textContent.slice(1,-1)+'”';k.style.visibility='hidden';st.textContent='Example';
 au.src=b.dataset.a;au.currentTime=0;au.play().catch(stop)})});
au.addEventListener('timeupdate',function(){if(cur&&h.textContent==='Listening'&&au.currentTime>+cur.dataset.t+.45)fill(cur)});
au.addEventListener('ended',stop);
addEventListener('ferd-kind',function(){stop();var f=bs.filter(function(b){return getComputedStyle(b.closest('ul')).display!=='none'})[0];if(!f)return;bs.forEach(function(x){x.setAttribute('aria-pressed',String(x===f))});fill(f);st.textContent='Example. Press play to hear it.'});
})();
/* The film: the button starts it, then the normal controls take over. */
(function(){'use strict';
[].slice.call(document.querySelectorAll('.cut')).forEach(function(c){var v=c.querySelector('video'),b=c.querySelector('.film-play');
 b.addEventListener('click',function(){c.classList.add('on');v.controls=true;v.play().catch(function(){});v.focus()});
 v.addEventListener('ended',function(){v.controls=false;v.load();c.classList.remove('on')})});
})();

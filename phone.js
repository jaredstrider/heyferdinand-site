/* The iPhone on the home page: the app's own Talk screen, drawn from the app's values (apps/mobile: lookTalk, WHEEL, Wave, ProgressCorner).
   The ideas turn like a slow wheel. A finger or the mouse can turn it. No sky in here: the app has none. */
(function(){'use strict';
var ph=document.querySelector('.phone'),scr=ph&&ph.querySelector('.ps'),wheel=ph&&ph.querySelector('.ps-wheel');if(!wheel)return;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(){scr.style.transform='scale('+ph.clientWidth/402+')'}
fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(ph);else addEventListener('resize',fit);
/* daily, daily, then "Try" something new: the app's own ideas and order */
var DAILY=['What do I have today?','What needs me right now?','Which deals need a follow-up this week?','What’s unread in company chat?','How many customers did we see last month?','What’s on my calendar this week?'],
 TRY=['Write follow-up emails for everyone I saw this week','Make a flyer for our December special','Find the latest price list in my Drive','Write a LinkedIn post about our new service','Draft an email thanking a customer for their order'];
/* each kind of business has its own ideas */
var BY={advice:[['Which admin tasks are still open?','Where are we with the Adams transfer?','What needs me right now?','Who still owes us a document?','What do I have today?','What’s on my calendar this week?'],
 ['Draft the record of advice for this meeting','Ask Mr Adams for the two documents','Write an email to confirm our meeting','Remind me to call Mrs Pillay on Friday','Draft an email to thank a new client']],
 accounting:[["Which clients still owe us documents?", "Where are we with Harbour Café?", "Which deadlines are this week?", "What needs me right now?", "What do I have today?", "What’s on my calendar this week?"], ["Remind the clients who owe us documents", "Write up my call with Harbour Café", "Draft a welcome email for a new client", "Write an email to confirm our meeting", "Draft an email to thank a new client"]],
 property:[["Who still waits for an answer from us?", "Where are we with Oak Lane?", "Which viewings are on Saturday?", "What needs me right now?", "What do I have today?", "What’s on my calendar this week?"], ["Write up my viewing in Oak Lane", "Tell the owner what the visitors said", "Offer three people a viewing on Saturday", "Write an email to confirm our meeting", "Draft an email to thank a new client"]],
 insurance:[["Which renewals are due this month?", "Where are we with the Daniels claim?", "Who still owes us a document?", "What needs me right now?", "What do I have today?", "What’s on my calendar this week?"], ["Write to the clients with a renewal this month", "Write up my call with Mrs Daniels", "Tell Harbour Café where their claim is", "Write an email to confirm our meeting", "Draft an email to thank a new client"]],
 law:[["Which clients had no update this week?", "Where are we with the Miller lease?", "Which matters wait for a client?", "What needs me right now?", "What do I have today?", "What’s on my calendar this week?"], ["Write the file note for my last call", "Write a short update for Mr Miller", "Ask the Daniels family for two documents", "Write an email to confirm our meeting", "Draft an email to thank a new client"]],
 agency:[["Which jobs are close to late?", "Where are we with Green Street?", "Which clients must still approve?", "What needs me right now?", "What do I have today?", "What’s on my calendar this week?"], ["Write the brief for Green Street Studio", "Ask Harbour Café to approve the design", "Make a flyer for a client to see", "Write an email to confirm our meeting", "Draft an email to thank a new client"]],
 recruitment:[["Which clients still owe us feedback?", "Where are we with the Miller role?", "Which interviews are this week?", "What needs me right now?", "What do I have today?", "What’s on my calendar this week?"], ["Write up my call with Sam Daniels", "Tell three candidates where they stand", "Ask Miller and Sons for feedback", "Write an email to confirm our meeting", "Draft an email to thank a new client"]],
 wholesale:[["Which orders did not go out today?", "Where is the Harbour Café order?", "Which customers did not order this month?", "What needs me right now?", "What do I have today?", "What’s on my calendar this week?"], ["Write up my visit to Harbour Café", "Tell three customers when it will come", "Draft the next supplier order", "Write an email to confirm our meeting", "Draft an email to thank a new client"]]},BASE=[DAILY,TRY];
addEventListener('ferd-kind',function(e){var b=BY[e.detail]||BASE;DAILY=b[0];TRY=b[1];els.forEach(function(p){p.n=null});draw()});
function around(n,m){return (n%m+m)%m}
function idea(n){var set=Math.floor(n/3),slot=around(n,3);return slot<2?[DAILY[around(set*2+slot,DAILY.length)],0]:[TRY[around(set,TRY.length)],1]}
var STEP=44,PILLS=8,SHOWN=3,ANG=20*Math.PI/180,RAD=STEP/Math.sin(ANG),HOLD=6000,TURN=STEP/5000,els=[],i;
for(i=0;i<PILLS;i++){var e=document.createElement('div');e.className='ps-idea';var s=document.createElement('span');e.append(s);wheel.append(e);els.push({e:e,s:s,n:null})}
var rolled=0,vel=0,grab=null,free=0;
function draw(){var turn=rolled/STEP;els.forEach(function(p,k){var t=turn+SHOWN+1-k,lap=Math.floor(t/PILLS),place=SHOWN-(t-lap*PILLS),away=Math.abs(place),n=k+lap*PILLS;
  if(p.n!==n){p.n=n;var w=idea(n);p.s.textContent='';if(w[1]){var b=document.createElement('b');b.textContent='Try';p.s.append(b)}var x=document.createElement('i');x.textContent=w[0];p.s.append(x)}
  if(away>=SHOWN){p.e.style.opacity=0;return}
  var a=place*ANG;p.e.style.opacity=away<=1?1:away<=2?1-(away-1)*.55:.45*(SHOWN-away);
  p.e.style.transform='translateY('+(RAD*Math.sin(a)).toFixed(2)+'px) scale('+(.72+.28*Math.cos(a)).toFixed(4)+')'})}
/* the three-line wave under the mark */
var lines=[].slice.call(ph.querySelectorAll('.ps-wave path')),phase=.6,amp=.5;
function wave(){lines.forEach(function(l){var k=+l.dataset.k,reach=40*.44*amp*(1-k*.2),f=9+k*3,v=3.4+k*.8,o=k*1.4,d='';for(var x=0;x<=170;x+=3){var u=x/170,env=Math.pow(Math.sin(Math.PI*u),2.2),y=20+(Math.sin(u*f+phase*v+o)*.8+Math.sin(u*f*.47-phase*v*.55+o*1.7)*.2)*reach*env;d+=(x?'L':'M')+x+' '+y.toFixed(1)}l.setAttribute('d',d)})}
draw();wave();
wheel.addEventListener('pointerdown',function(e){if(e.button)return;grab={id:e.pointerId,y:e.clientY,t:e.timeStamp};vel=0;try{wheel.setPointerCapture(e.pointerId)}catch(x){}wheel.classList.add('held')});
wheel.addEventListener('pointermove',function(e){if(!grab||e.pointerId!==grab.id)return;var dy=(grab.y-e.clientY)*402/ph.clientWidth,dt=Math.max(1,e.timeStamp-grab.t);rolled+=dy;vel=vel*.4+dy/dt*.6;grab.y=e.clientY;grab.t=e.timeStamp;draw()});
function drop(e){if(!grab||e.pointerId!==grab.id)return;if(e.timeStamp-grab.t>90)vel=0;vel=Math.max(-3,Math.min(3,vel));grab=null;free=performance.now();wheel.classList.remove('held');if(RM){rolled=Math.round((rolled+vel*200)/STEP)*STEP;vel=0;draw()}}
wheel.addEventListener('pointerup',drop);wheel.addEventListener('pointercancel',drop);
if(RM||!window.IntersectionObserver)return;
var on=false,seen=false,last=0;
function frame(now){if(!on)return;requestAnimationFrame(frame);var dt=Math.min(50,now-last);last=now;if(document.hidden)return;
 if(!grab){if(Math.abs(vel)>.012){rolled+=vel*dt;vel*=Math.pow(.995,dt);free=now}else{vel=0;if(now-free>(seen==='hand'?HOLD:900))rolled+=TURN*dt}draw()}else seen='hand';
 var sec=now/1000,to=.28+.72*Math.abs(Math.sin(sec*1.9)*Math.sin(sec*.67+.6));amp+=(to-amp)*Math.min(1,dt/180);phase+=dt/1000*(1+amp*.6);wave()}
new IntersectionObserver(function(es){var v=es[es.length-1].isIntersecting;if(v&&!on){on=true;last=performance.now();if(!seen){seen='first';vel=.75;free=last}requestAnimationFrame(frame)}else if(!v)on=false},{threshold:.35}).observe(ph);
})();

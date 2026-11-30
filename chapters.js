/* Chapters for heyferdinand.com, 27 Nov 2026. Pairs with chapters.css and the snippets in chapters.html.
   Each block runs only when its chapter is on the page. With reduced motion, everything shows in its finished state. */
(function(){
  if(window.__stChapters)return;window.__stChapters=true;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s,r){return (r||document).querySelector(s)};
  var $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  function prog(el){var r=el.getBoundingClientRect(),t=r.height-innerHeight;if(t<=0)return r.top<0?1:0;return clamp(-r.top/t,0,1)}
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  var ticks=[];

  /* The app's colours and animals */
  var C={fe:['#000','fe'],lion:['#1E86FC','hp-lion'],leopard:['#14C16F','hp-leopard'],rhino:['#8F59F9','hp-rhino'],buffalo:['#F59312','hp-buffalo']};
  function av(k){var c=C[k];return '<span class="st-av sm'+(k==='fe'?' fe':'')+'" style="--c:'+c[0]+'"><svg aria-hidden="true"><use href="#'+c[1]+'"/></svg></span>'}

  /* Three-line wave, as on the Talk screen */
  function wave(amp,len,phase){var d='M0 '+(50+Math.sin(phase)*amp).toFixed(2);for(var x=4;x<=800;x+=4){d+=' L'+x+' '+(50+Math.sin(x/len*2*Math.PI+phase)*amp).toFixed(2)}return d}
  var W={1:[22,200,0],2:[30,133.333,1.2],3:[16,100,2.4]};
  $$('.st path[data-w]').forEach(function(p){var w=W[p.getAttribute('data-w')];if(w)p.setAttribute('d',wave(w[0],w[1],w[2]))});

  /* 20 things, 23:40: each line is taken as it passes the middle of the screen */
  var night=$('#night'),notes=night&&$('.st-notes',night);
  if(notes){
    var items=[
      ['Reply to Harlow Foods about the Thursday order','d','fe'],
      ['Send Mrs Naidoo the revised invoice','d','buffalo'],
      ['Call back the 082 number from this morning','d','leopard'],
      ['Follow up Lerato M. after Tuesday’s site visit','d','fe'],
      ['Post something on Instagram, it has been 3 weeks','d','rhino'],
      ['Chase R12,400.00 from Botha & Sons, 47 days','d','buffalo'],
      ['Book the van in for its service','d','fe'],
      ['Move Thursday 09:00 with Thabo','d','fe'],
      ['Write the quote for the Bryanston job','w','fe'],
      ['Answer the 4 website enquiries','d','leopard'],
      ['Thank the Fourie family for the review','d','rhino'],
      ['Find 10 property managers to email','d','lion'],
      ['Update the price list, copper went up','w','fe'],
      ['Confirm Friday’s bookings','d','leopard'],
      ['Tell Thabo where he is tomorrow','d','fe'],
      ['Answer the burst geyser question on Facebook','d','rhino'],
      ['Remember what Priya said about deliveries','f','fe'],
      ['Send the safety file to the body corporate','d','fe'],
      ['Remember Lerato’s daughter is Naledi','f','fe'],
      ['Sleep','y','']
    ];
    var L={d:['Drafted',''],w:['Needs a word','o'],f:['Filed','g'],y:['Yours','']};
    items.forEach(function(it,i){
      var el=document.createElement('div');el.className='st-item'+(it[1]==='y'?' you':'');el.dataset.k=it[1];
      el.innerHTML='<span class="n">'+(i+1)+'</span><span class="t">'+esc(it[0])+'</span><span class="st-who">'+(it[2]?av(it[2]):'')+'<em class="'+L[it[1]][1]+'">'+L[it[1]][0]+'</em></span>';
      notes.appendChild(el);
    });
    var rows=$$('.st-item',notes),total=rows.length-1,o={done:$('#st-done'),bar:$('#st-bar'),dr:$('#st-drafted'),fi:$('#st-filed'),wd:$('#st-word')};
    ticks.push(function(){
      var mid=innerHeight*.62,n=0,d=0,f=0,w=0;
      rows.forEach(function(r){var on=RM||r.getBoundingClientRect().top<mid;r.classList.toggle('on',on);if(on){var k=r.dataset.k;if(k!=='y')n++;if(k==='d')d++;if(k==='f')f++;if(k==='w')w++}});
      if(o.done)o.done.textContent=n;if(o.dr)o.dr.textContent=d;if(o.fi)o.fi.textContent=f;if(o.wd)o.wd.textContent=w;
      if(o.bar)o.bar.style.width=(n/total*100)+'%';
      night.classList.toggle('done',rows[rows.length-1].classList.contains('on'));
    });
  }

  /* Say it once, in the car: the phone stays pinned and changes screen with the scroll */
  var how=$('#how');
  if(how){
    var scs=$$('.st-sc',how),steps=$$('.st-step',how),stepN=$('#st-stepn',how),last=-1;
    ticks.push(function(){
      var p=prog(how),s=p<.34?0:p<.67?1:2;if(s===last)return;last=s;
      scs.forEach(function(e,i){e.classList.toggle('on',i===s)});
      steps.forEach(function(e,i){e.classList.toggle('on',i===s)});
      if(stepN)stepN.textContent='0'+(s+1);
    });
  }

  /* Overnight: the scroll is the clock, 23:00 to 07:30 */
  var ov=$('#overnight'),feed=ov&&$('.st-feed',ov),rail=ov&&$('.st-rail',ov);
  if(feed&&rail){
    var evs=[
      [1384,'leopard','Answered a website enquiry about a leaking geyser. Held Friday 08:00.'],
      [1420,'fe','Filed tonight’s voice notes into the brain. 6 new facts.'],
      [1515,'lion','Found 12 property managers in Sandton with 10 or more buildings.'],
      [1590,'lion','Wrote 5 first emails in your voice. They wait for you.'],
      [1680,'rhino','Drafted Thursday’s post, two ways.'],
      [1770,'buffalo','Saw Botha & Sons is 47 days late. Drafted a kind reminder.'],
      [1845,'fe','Wrote your morning brief.'],
      [1890,'fe','Good morning, Sam. 9 things wait for one tap each.']
    ];
    var hm=function(m){m=Math.round(m)%1440;var h=Math.floor(m/60),mi=m%60;return(h<10?'0':'')+h+':'+(mi<10?'0':'')+mi};
    evs.forEach(function(e,i){
      var el=document.createElement('div');el.className='st-ev'+(i===evs.length-1?' fin':'');
      el.innerHTML='<div class="h">'+av(e[1])+hm(e[0])+'</div>'+esc(e[2]);feed.appendChild(el);
      var b=document.createElement('b');b.style.left=((e[0]-1380)/510*100)+'%';rail.appendChild(b);
    });
    var evEls=$$('.st-ev',feed),dots=$$('b',rail),clock=$('.st-clock',ov),fill=$('i',rail);
    ticks.push(function(){
      var p=RM?1:prog(ov),m=1380+p*510;
      if(clock)clock.textContent=hm(Math.floor(m/5)*5);
      if(fill)fill.style.width=(p*100)+'%';
      evs.forEach(function(e,i){var on=m>=e[0]-2;evEls[i].classList.toggle('on',on);dots[i].classList.toggle('on',on)});
    });
  }

  /* AI employees: tabs, arrow keys move between them */
  var tabs=$$('#hires .st-tab');
  function sel(i,focus){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;var p=document.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=!on});if(focus)tabs[i].focus()}
  if(tabs.length){
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){sel(i,false)});
      t.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowDown'||k==='ArrowRight'){e.preventDefault();sel((i+1)%tabs.length,true)}if(k==='ArrowUp'||k==='ArrowLeft'){e.preventDefault();sel((i+tabs.length-1)%tabs.length,true)}});
    });
    sel(0,false);
  }
  /* A chip in "What eats your week?" can open the AI employee who does that job */
  $$('[data-st-tab]').forEach(function(a){a.addEventListener('click',function(){var id=a.getAttribute('data-st-tab');tabs.forEach(function(t,i){if(t.id===id)sel(i,false)})})});

  if(!ticks.length)return;
  var queued=false;
  function frame(){queued=false;ticks.forEach(function(f){f()})}
  function onScroll(){if(!queued){queued=true;requestAnimationFrame(frame)}}
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
  frame();
})();

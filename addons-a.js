/* Add-on cards under the two plans: borderless BRAND.md filled cards + unified live summary bar
   connected to Business seats and selected add-ons. */
(function(){
  var K=window.FERDINAND_ADDON_KIT;if(!K)return;
  var css='\
.ao-a{margin-top:34px;text-align:left}\
.ao-a-head{text-align:center;margin-bottom:24px}\
.ao-a-head h3{margin:0;font-size:clamp(24px,3.2vw,34px);font-weight:500;letter-spacing:-.025em;color:var(--fg)}\
.ao-a-head p{margin:8px auto 0;max-width:52ch;font-size:15.5px;color:var(--muted)}\
.ao-a-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}\
@media (max-width:920px){.ao-a-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\
@media (max-width:600px){.ao-a-grid{grid-template-columns:1fr}}\
.ao-a-card{--c:#0091ff;position:relative;box-sizing:border-box;display:flex;flex-direction:column;gap:11px;padding:22px;border-radius:16px;\
background:var(--card);border:0;box-shadow:inset 0 0 0 1.5px transparent;transition:box-shadow .2s var(--ease),background-color .2s var(--ease)}\
.ao-a-card:not(.soon){cursor:pointer}\
.ao-a-card.on{box-shadow:inset 0 0 0 1.5px var(--accent)}\
.ao-a-ic{width:46px;height:46px;border-radius:50%;background:var(--c);display:grid;place-items:center}\
.ao-a-ic svg{width:62%;height:62%;fill:#fff;color:#fff}\
.ao-a-plus{position:absolute;top:20px;right:20px;width:38px;height:38px;border-radius:50%;border:0;background:var(--card2);color:var(--fg);display:grid;place-items:center;cursor:pointer;padding:0;\
transition:background-color .2s var(--ease),color .2s var(--ease),transform .2s}\
.ao-a-plus:active{transform:scale(.92)}\
.ao-a-plus svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;transition:transform .35s cubic-bezier(.2,.9,.25,1)}\
.ao-a-card.on .ao-a-plus{background:var(--accent);color:#fff}.ao-a-card.on .ao-a-plus svg{transform:rotate(135deg)}\
.ao-a-plus:focus-visible{outline:2px solid var(--accent);outline-offset:3px}\
.ao-a-name{margin:4px 0 0;font-size:19px;font-weight:600;letter-spacing:-.01em;color:var(--fg)}\
.ao-a-line{margin:0;font-size:14.5px;line-height:1.45;color:var(--muted)}\
.ao-a-pts{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:13.5px;color:var(--fg)}\
.ao-a-pts li{display:flex;gap:8px;align-items:baseline}.ao-a-pts li::before{content:"";flex:none;width:5px;height:5px;border-radius:50%;background:var(--muted2);transform:translateY(-2px)}\
.ao-a-price{margin-top:auto;padding-top:12px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px}\
.ao-a-price b{font-size:20px;font-weight:600;letter-spacing:-.02em;color:var(--fg);font-variant-numeric:tabular-nums}.ao-a-price span{font-size:13.5px;color:var(--muted)}\
.ao-a-price small{flex:0 0 100%;font-size:12.5px;color:var(--muted2)}\
.ao-a-card.soon{opacity:.72}.ao-a-card.soon .ao-a-ic{background:#636366}.ao-a-card.soon .ao-a-name{color:var(--muted)}\
.ao-a-soon{position:absolute;top:24px;right:20px;font-size:12px;font-weight:600;color:var(--muted);background:var(--card2);padding:5px 10px;border-radius:999px}\
.ao-a-bar{display:flex;align-items:center;justify-content:space-between;gap:16px 24px;flex-wrap:wrap;margin:18px auto 0;padding:20px 24px;border-radius:16px;background:var(--card);text-align:left}\
.ao-a-tot{display:grid;gap:3px;min-width:0}\
.ao-a-tot b{font-size:clamp(24px,3vw,30px);font-weight:600;letter-spacing:-.03em;color:var(--fg);font-variant-numeric:tabular-nums}\
.ao-a-tot span{font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums}\
.ao-a-bar .btn{flex:none;white-space:nowrap}\
@media (max-width:600px){.ao-a-bar{padding:18px}.ao-a-bar .btn{width:100%;text-align:center}}\
@media (prefers-reduced-motion:reduce){.ao-a-card,.ao-a-plus svg{transition:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var D=K.data,plus='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
  var html='<div class="ao-a"><div class="ao-a-head"><h3>Add what your team needs.</h3><p>'+K.money(D.price)+' a month each for the company, plus one month to set up.</p></div><div class="ao-a-grid">';
  D.items.forEach(function(it){
    html+='<article class="ao-a-card'+(it.soon?' soon':'')+'" style="--c:'+K.esc(it.color)+'" data-id="'+K.esc(it.id)+'">'+
      '<span class="ao-a-ic">'+K.icon(it)+'</span>'+
      (it.soon?'<span class="ao-a-soon">Coming soon</span>':'<button type="button" class="ao-a-plus" aria-pressed="false" aria-label="Add '+K.esc(it.name)+'">'+plus+'</button>')+
      '<h4 class="ao-a-name">'+K.esc(it.name)+'</h4><p class="ao-a-line">'+K.esc(it.line)+'</p>'+
      (it.points.length?'<ul class="ao-a-pts">'+it.points.map(function(p){return '<li>'+K.esc(p)+'</li>'}).join('')+'</ul>':'')+
      (it.soon?'':'<div class="ao-a-price"><b>'+K.money(D.price)+'</b><span>a month for the company</span><small>'+K.setupLine+'</small></div>')+
      '</article>';
  });
  var bookHref=window.FERDINAND_BOOK_URL||'mailto:hello@heyferdinand.com?subject=Book%20an%20online%20meeting%20with%20Jared';
  html+='</div><div class="ao-a-bar" aria-live="polite"><div class="ao-a-tot"><b id="ao-live-mo"></b><span id="ao-live-sub"></span></div><a data-book class="btn" href="'+K.esc(bookHref)+'">Book setup →</a></div></div>';
  K.slot.innerHTML=html;
  var moEl=K.slot.querySelector('#ao-live-mo'),subEl=K.slot.querySelector('#ao-live-sub');
  function paint(t){
    t=t||K.total();
    var ps=window.FERDINAND_PRICING_STATE||{people:1,managers:0,month:1199};
    var totalMo=ps.month+t.month;
    moEl.textContent=K.money(totalMo)+' a month';
    var seatTxt=ps.people+(ps.people===1?' seat':' seats')+(ps.managers?' ('+ps.managers+(ps.managers===1?' manager':' managers')+')':'');
    var aoTxt=t.count?' + '+t.count+(t.count===1?' add-on':' add-ons')+' ('+t.names.join(', ')+')':' · tap + on any add-on to include it';
    var setupTxt=t.setup?' · '+K.money(t.setup)+' once-off set-up':'';
    subEl.textContent='Business: '+seatTxt+aoTxt+setupTxt;
    [].forEach.call(K.slot.querySelectorAll('.ao-a-card'),function(c){
      var on=K.isOn(c.dataset.id);c.classList.toggle('on',on);
      var b=c.querySelector('.ao-a-plus');
      if(b){b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Remove ':'Add ')+c.querySelector('.ao-a-name').textContent)}
    });
  }
  K.slot.addEventListener('click',function(e){
    var card=e.target.closest('.ao-a-card');
    if(!card||card.classList.contains('soon'))return;
    K.toggle(card.dataset.id);
  });
  K.onChange(paint);
  window.addEventListener('ferdinand:pricing-change',function(){paint(K.total())});
  paint(K.total());
})();

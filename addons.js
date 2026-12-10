/* Add-on cards under the two plans (9 Dec 2026, preview).
   Reads the list from addons-data.js, then loads design A (addons-a.js: tiles with a plus and a running total)
   into the slot in index.html (#addons). Design A is the chosen design (Jared, 9 Dec 2026). The ?addons= switch
   to designs B and C is gone; addons-b.js and addons-c.js stay on disk and still work with this kit.
   This file holds what the designs share: which add-ons are picked, the totals and the icons. */
(function(){
  var D=window.FERDINAND_ADDONS,slot=document.querySelector('[data-addons-slot]');
  if(!D||!slot)return;
  var v='a';
  var chosen={},subs=[];
  function money(n){var f=window.FERDINAND_MONEY;return f?f(n):'R'+Math.round(n).toLocaleString('en-US')}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function icon(it,cls){
    if(it.icon==='box')return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" style="fill:none!important;stroke:#fff;stroke-width:1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10M8 5l8 4"/></svg>';
    return '<svg class="'+(cls||'')+'" aria-hidden="true"><use href="#'+esc(it.icon)+'"/></svg>';
  }
  function total(){
    var on=D.items.filter(function(it){return chosen[it.id]&&!it.soon});
    var month=on.length*D.price;
    return {items:on,count:on.length,names:on.map(function(it){return it.name}),month:month,setup:month*D.setupMonths};
  }
  function toggle(id){chosen[id]=!chosen[id];var t=total();subs.forEach(function(f){f(t)})}
  function summary(t){
    if(!t.count)return 'Tap + to add one. Each is '+money(D.price)+' a month for the company, plus one month to set up.';
    return t.names.join(' + ')+': '+money(t.month)+' a month, plus '+money(t.setup)+' to set up, once.';
  }
  window.FERDINAND_ADDON_KIT={data:D,slot:slot,variant:v,money:money,esc:esc,icon:icon,total:total,toggle:toggle,summary:summary,
    isOn:function(id){return !!chosen[id]},onChange:function(f){subs.push(f)},
    setupLine:'Plus one month to set up, '+money(D.price*D.setupMonths)+' once'};
  var s=document.createElement('script');s.src='addons-'+v+'.js';document.body.appendChild(s);
})();

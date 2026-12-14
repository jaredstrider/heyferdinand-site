/* Site funnel counts (board item 4, 14 Dec 2026). No cookies, no names, no IP: a random id for this tab only. */
(function(){
  var URL='https://ugjefntptgncvhvlmdpr.supabase.co/rest/v1/rpc/site_event_add';
  var KEY='sb_publishable_mJaloA9gMQFvqANGkvybCQ_5RI8qM6R';
  if(navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl)return;
  if(!/heyferdinand\.com$/.test(location.hostname))return;
  var v;try{v=sessionStorage.getItem('fv');if(!v){v=(crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,function(c){return(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)}));sessionStorage.setItem('fv',v)}}catch(e){return}
  var path=location.pathname.replace(/\/index\.html$/,'/')||'/';
  var ref='';try{if(document.referrer){var h=new URL(document.referrer).hostname;if(h!==location.hostname)ref=h}}catch(e){}
  var utm=(location.search.match(/[?&]utm_source=([^&]+)/)||[])[1]||'';
  function send(ev){
    var body=JSON.stringify({p_visit:v,p_event:ev,p_path:path,p_ref:ref||null,p_utm:utm?decodeURIComponent(utm):null});
    try{fetch(URL,{method:'POST',keepalive:true,headers:{'apikey':KEY,'Content-Type':'application/json'},body:body}).catch(function(){})}catch(e){}
  }
  window.ferdTrack=send;
  send('visit');
  var pr=document.getElementById('pricing');
  if(pr&&window.IntersectionObserver){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){send('pricing_view');io.disconnect()}},{threshold:.35});io.observe(pr)}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(/app\.heyferdinand\.com\/start/.test(h))send('start_click');
    else if(a.hasAttribute('data-book')||a.hasAttribute('data-call')||a.hasAttribute('data-start')||/\/book\//.test(h))send('book_click');
  },true);
  [].forEach.call(document.querySelectorAll('video'),function(vd){
    vd.addEventListener('play',function(){send('watch_play')},{once:true});
    vd.addEventListener('ended',function(){send('watch_end')},{once:true});
  });
})();

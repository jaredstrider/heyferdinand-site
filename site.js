/* Shared by every page of heyferdinand.com.
   1. Mobile menu (.nav-more): closes on tap, Escape, outside tap, and scroll.
   2. Booking links: routes a[data-book], a[data-start], a[data-call] to BOOK_URL while preserving any ?a= assessment token.
   3. Scroll-spy on the home page: highlights the active section link in the top nav. */
(function(){
  var BOOK_URL='https://app.heyferdinand.com/book/jared';
  window.FERDINAND_BOOK_URL=BOOK_URL;
  window.FERDINAND_BOOK_LINK=function(tok){
    if(!BOOK_URL)return 'https://app.heyferdinand.com/start'+(tok?'?a='+encodeURIComponent(tok):'');
    return tok?BOOK_URL+(BOOK_URL.indexOf('?')>-1?'&':'?')+'a='+encodeURIComponent(tok):BOOK_URL;
  };

  var more=document.querySelector('.nav-more');
  if(more){
    var shut=function(){more.removeAttribute('open')};
    more.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.nav-sheet a'))shut()});
    var top0=0;
    more.addEventListener('toggle',function(){top0=window.scrollY});
    document.addEventListener('pointerdown',function(e){if(more.open&&!more.contains(e.target))shut()});
    window.addEventListener('scroll',function(){if(more.open&&Math.abs(window.scrollY-top0)>40)shut()},{passive:true});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&more.open){shut();more.querySelector('summary').focus()}});
  }

  /* Top bar: turns to glass after the first scroll; the phone menu closes on a link, outside and on Escape. */
  var nav=document.getElementById('nav'),menu=document.querySelector('details.menu');
  if(nav){var glass=function(){nav.classList.toggle('scrolled',window.scrollY>8)};window.addEventListener('scroll',glass,{passive:true});glass()}
  if(menu){
    document.addEventListener('click',function(e){if(menu.open&&(!menu.contains(e.target)||e.target.closest('a')))menu.removeAttribute('open')});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.open){menu.removeAttribute('open');menu.querySelector('summary').focus()}});
  }

  if(BOOK_URL){
    [].forEach.call(document.querySelectorAll('a[data-book],a[data-start],a[data-call]'),function(a){
      var m=(a.getAttribute('href')||'').match(/[?&]a=([0-9a-f-]{36})/i);
      a.href=window.FERDINAND_BOOK_LINK(m?m[1]:'');
    });
    [].forEach.call(document.querySelectorAll('[data-call-mail]'),function(e){e.remove()});
  }

  /* Scroll-spy for home page section links */
  var spyLinks=[].slice.call(document.querySelectorAll('.nav .menu a[href^="#"]'));
  if(spyLinks.length && 'IntersectionObserver' in window){
    var pairs=spyLinks.map(function(a){return {a:a,el:document.querySelector(a.getAttribute('href'))}}).filter(function(p){return p.el});
    if(pairs.length){
      var setActive=function(active){
        pairs.forEach(function(p){p.a.classList.toggle('is-active',p===active)});
      };
      var io=new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){
            var hit=pairs.find(function(p){return p.el===en.target});
            if(hit)setActive(hit);
          }
        });
      },{rootMargin:'-22% 0px -65% 0px',threshold:0});
      pairs.forEach(function(p){io.observe(p.el)});
    }
  }
})();

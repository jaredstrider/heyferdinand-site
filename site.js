/* Shared by every page of heyferdinand.com (30 Nov 2026).
   1. The phone menu: the Menu button in the top bar opens the same links as the desktop menu (v2.css, .nav-more).
      It closes when a link is tapped, on Escape, on a tap anywhere else, and when the page scrolls.
   2. The call button: CALL_LINK is the page where a visitor picks a time for the 30-minute call. While it is empty,
      every "Book a 30-minute call" button opens an email with the details to fill in. Put the booking link here and
      every button opens it instead, and the line that explains the email goes away. */
(function(){
  var CALL_LINK='';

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

  if(CALL_LINK){
    [].forEach.call(document.querySelectorAll('a[data-call]'),function(a){a.href=CALL_LINK});
    [].forEach.call(document.querySelectorAll('[data-call-mail]'),function(e){e.remove()});
  }
})();

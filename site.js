/* Learn Over v4 — theme toggle, category filter, hero slider */
(function(){
  'use strict';

  /* ---------- Theme toggle ---------- */
  var toggle = document.getElementById('theme-toggle');
  function setTheme(t){
    document.documentElement.setAttribute('data-theme', t);
    try{ localStorage.setItem('lo-theme', t); }catch(e){}
  }
  if(toggle){
    toggle.addEventListener('click', function(){
      var cur = document.documentElement.getAttribute('data-theme') || 'light';
      setTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- Hero slider (homepage) ---------- */
  var slider = document.getElementById('hero-slider');
  if(slider){
    var slides = slider.querySelectorAll('.slide');
    var dots = slider.querySelectorAll('.slider-dots button');
    var idx = 0, timer = null;
    function go(i){
      idx = (i + slides.length) % slides.length;
      for(var s=0;s<slides.length;s++){
        slides[s].classList.toggle('active', s === idx);
        if(dots[s]) dots[s].classList.toggle('active', s === idx);
      }
      var count = document.getElementById('slider-count');
      if(count) count.textContent = (idx + 1) + ' / ' + slides.length;
    }
    function next(){ go(idx + 1); }
    function prev(){ go(idx - 1); }
    function start(){ stop(); timer = setInterval(function(){ if(!document.hidden) next(); }, 6000); }
    function stop(){ if(timer){ clearInterval(timer); timer = null; } }
    var prevBtn = slider.querySelector('.slider-arrow.prev');
    var nextBtn = slider.querySelector('.slider-arrow.next');
    if(prevBtn) prevBtn.addEventListener('click', function(){ prev(); start(); });
    if(nextBtn) nextBtn.addEventListener('click', function(){ next(); start(); });
    for(var d=0; d<dots.length; d++){
      (function(k){ dots[k].addEventListener('click', function(){ go(k); start(); }); })(d);
    }
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('touchstart', stop, {passive:true});
    slider.addEventListener('touchend', start, {passive:true});
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', start);
    start();
  }
})();

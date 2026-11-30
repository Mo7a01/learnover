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

  /* ---------- Category filter (homepage) ---------- */
  var filters = document.getElementById('filters');
  if(filters){
    filters.addEventListener('click', function(e){
      var btn = e.target.closest ? e.target.closest('.filter-btn') : null;
      if(!btn) return;
      var btns = filters.querySelectorAll('.filter-btn');
      for(var i=0;i<btns.length;i++) btns[i].classList.remove('active');
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      var cards = document.querySelectorAll('#grid .card');
      for(var j=0;j<cards.length;j++){
        var c = cards[j];
        c.style.display = (f === 'all' || c.getAttribute('data-cat') === f) ? '' : 'none';
      }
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

/* 삼포화학공업(주) — v2 draft  ·  site.js */
(function () {
  'use strict';

  var header = document.querySelector('.header');
  var toggle = document.querySelector('.navtoggle');
  var body = document.body;

  /* header state on scroll */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    var top = document.querySelector('.totop');
    if (top) top.classList.toggle('is-on', y > 600);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile drawer */
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('is-navopen');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('.drawer a').forEach(function (a) {
      a.addEventListener('click', function () {
        body.classList.remove('is-navopen');
        toggle.setAttribute('aria-expanded', 'false');
        body.style.overflow = '';
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('is-navopen')) {
        body.classList.remove('is-navopen');
        toggle.setAttribute('aria-expanded', 'false');
        body.style.overflow = '';
      }
    });
  }

  /* reveal on scroll */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* year in footer */
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();

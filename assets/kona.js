/* Kona storefront behaviour.
   Plain JavaScript port of the effects the original React page ran in the browser:
   nav shrink on scroll, scroll reveal, sparkle cursor, hero video autoplay.
   Adds: waitlist "saving" state, and a safe fallback for in-page links whose
   section is switched off. No third-party code, no network calls. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var inEditor = !!(window.Shopify && window.Shopify.designMode);

  /* Nav: add is-scrolled after 40px, as before */
  function initNav() {
    var nav = document.querySelector('.kona-nav');
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Scroll reveal: top-level page sections fade up once, as before */
  function initReveal(root) {
    var sections = (root || document).querySelectorAll('.kona-main > .shopify-section > section');
    if (inEditor || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    sections.forEach(function (s) {
      if (s.classList.contains('is-in')) return;
      s.classList.add('kona-reveal');
      io.observe(s);
    });
  }

  /* Sparkle cursor, same colours and timing as before */
  function initSparkle() {
    if (reduceMotion || document.body.getAttribute('data-sparkle') === 'off') return;
    var last = 0;
    var colors = ['#F5B731', '#C97356', '#0F8B6E', '#FFE9A8'];
    var path = 'M7 0 L8.4 5.6 L14 7 L8.4 8.4 L7 14 L5.6 8.4 L0 7 L5.6 5.6 Z';
    var NS = 'http://www.w3.org/2000/svg';
    window.addEventListener('mousemove', function (e) {
      var now = Date.now();
      if (now - last < 80) return;
      last = now;
      var s = document.createElement('div');
      s.className = 'kona-sparkle';
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 14 14');
      svg.setAttribute('fill', colors[Math.floor(Math.random() * colors.length)]);
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', path);
      svg.appendChild(p);
      s.appendChild(svg);
      s.style.left = (e.clientX - 7 + (Math.random() * 12 - 6)) + 'px';
      s.style.top = (e.clientY - 7 + (Math.random() * 12 - 6)) + 'px';
      document.body.appendChild(s);
      setTimeout(function () { s.remove(); }, 1100);
    });
  }

  /* Hero video: start playing where autoplay is blocked */
  function initVideo(root) {
    (root || document).querySelectorAll('.kona-hero__video').forEach(function (v) {
      var p = v.play && v.play();
      if (p && p.catch) p.catch(function () {});
    });
  }

  /* Waitlist + contact: show the saving state while Shopify takes the form */
  function initForms(root) {
    (root || document).querySelectorAll('form[data-kona-saving]').forEach(function (form) {
      if (form.dataset.konaBound) return;
      form.dataset.konaBound = '1';
      form.addEventListener('submit', function () {
        var btn = form.querySelector('button[type="submit"]');
        if (!btn) return;
        btn.disabled = true;
        var label = btn.querySelector('[data-label]');
        if (label) label.textContent = form.getAttribute('data-kona-saving');
        var icon = btn.querySelector('svg');
        if (icon) icon.style.display = 'none';
      });
    });
  }

  /* In-page links (#section): if that section is switched off on this page,
     follow the link's data-fallback instead, so no button goes nowhere */
  function initAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a) return;
      var url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash || url.hash === '#') return;
      var id = decodeURIComponent(url.hash.slice(1));
      if (document.getElementById(id)) return;
      var fallback = a.getAttribute('data-fallback');
      if (fallback && document.getElementById(fallback.replace('#', ''))) {
        e.preventDefault();
        document.getElementById(fallback.replace('#', '')).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        history.replaceState(null, '', fallback);
      }
    });
  }

  function init() {
    initNav();
    initReveal();
    initSparkle();
    initVideo();
    initForms();
    initAnchors();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* Theme editor: re-run per-section behaviour when a section reloads */
  document.addEventListener('shopify:section:load', function (e) {
    initVideo(e.target);
    initForms(e.target);
  });
})();

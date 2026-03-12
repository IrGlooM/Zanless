/**
 * DIGITAL CODING SOLUTIONS — main.js
 * Handles: page transitions, navbar, scroll reveal, filter buttons
 */

(function () {
  'use strict';

  /* ── 1. PAGE TRANSITION ── */
  function initPageTransitions() {
    var links = document.querySelectorAll('a[href]');
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      // Only internal same-folder HTML links
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
      if (!href.endsWith('.html') && href.indexOf('.html') === -1) return;

      link.addEventListener('click', function (e) {
        e.preventDefault();
        var overlay = document.getElementById('page-overlay');
        if (overlay) {
          overlay.classList.add('leaving');
          setTimeout(function () { window.location.href = href; }, 380);
        } else {
          window.location.href = href;
        }
      });
    });
  }

  /* ── 2. HAMBURGER ── */
  function initHamburger() {
    var ham = document.getElementById('hamburger');
    var mob = document.getElementById('mobileMenu');
    if (!ham || !mob) return;
    ham.addEventListener('click', function () { mob.classList.toggle('open'); });
    mob.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { mob.classList.remove('open'); });
    });
  }

  /* ── 3. ACTIVE NAV ── */
  function initActiveNav() {
    var page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function (a) {
      if (a.getAttribute('href') === page) a.classList.add('active');
    });
  }

  /* ── 4. SCROLL REVEAL ── */
  function initReveal() {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.09 });
    document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });
  }

  /* ── 5. FILTER BUTTONS ── */
  function initFilters() {
    document.querySelectorAll('.fbtn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.fbtn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      });
    });
  }

  /* ── INIT ── */
  document.addEventListener('DOMContentLoaded', function () {
    initPageTransitions();
    initHamburger();
    initActiveNav();
    initReveal();
    initFilters();
  });

})();

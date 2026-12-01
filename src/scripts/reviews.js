/* ==========================================================================
   SAV3GROUP — Section « Avis clients » : amélioration progressive (design docs/sav3-avis-clients/, D40).
   Sans ce fichier, tout fonctionne : les avis défilent au clavier ou au doigt.
   Ce script ajoute seulement les boutons précédent / suivant du défilement (jamais automatique)
   et le défilement fluide après le chargement (voir enableSmoothScroll).
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Défilement des avis ---------- */

  function initWall(wall) {
    var viewport = wall.querySelector('[data-reviews-viewport]');
    var nav = wall.querySelector('[data-reviews-nav]');
    if (!viewport || !nav) return;

    var items = Array.prototype.slice.call(viewport.querySelectorAll('[data-review]'));
    if (items.length < 2) {
      var index1 = wall.querySelector('.sav3-wall__index');
      if (index1 && items.length === 1 && wall.querySelector('[data-reviews-goto]')) index1.hidden = true;
      return;
    }

    var prev = nav.querySelector('[data-reviews-prev]');
    var next = nav.querySelector('[data-reviews-next]');
    var current = nav.querySelector('[data-reviews-current]');
    var total = nav.querySelector('[data-reviews-total]');
    var hexes = Array.prototype.slice.call(wall.querySelectorAll('[data-reviews-goto]'));
    var last = -1;
    var frame = 0;

    if (total) total.textContent = String(items.length);

    function step() {
      return items[1].offsetLeft - items[0].offsetLeft || viewport.clientWidth;
    }

    function index() {
      var i = Math.round(viewport.scrollLeft / step());
      return Math.min(items.length - 1, Math.max(0, i));
    }

    // Plusieurs avis visibles à la fois (3 sur ordinateur, 2 sur tablette) : le compteur affiche « 1–3 ».
    function visible() {
      return Math.max(1, Math.round(viewport.clientWidth / step()));
    }

    function update() {
      var i = index();
      var shown = visible();
      var atEnd = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 4;
      // Tous les avis tiennent à l'écran : pas de boutons.
      nav.hidden = viewport.scrollWidth <= viewport.clientWidth + 4;
      if (i === last && !atEnd) return;
      last = i;
      var lastShown = atEnd ? items.length : Math.min(items.length, i + shown);
      var first = atEnd ? Math.max(1, items.length - shown + 1) : i + 1;
      if (current) current.textContent = shown > 1 ? first + '–' + lastShown : String(first);
      if (prev) prev.disabled = viewport.scrollLeft <= 4;
      if (next) next.disabled = atEnd;
      hexes.forEach(function (a, k) {
        if (k === i) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    function scrollToIndex(target) {
      viewport.scrollTo({
        left: items[target].offsetLeft - items[0].offsetLeft,
        behavior: reduceMotion.matches ? 'auto' : 'smooth'
      });
    }

    function go(delta) {
      scrollToIndex(Math.min(items.length - 1, Math.max(0, index() + delta * visible())));
    }

    // Les hexagones sont des liens d'ancre (#avis-2) : ils marchent sans JS.
    // Avec JS, on fait défiler la zone seulement, sans faire sauter la page.
    hexes.forEach(function (a) {
      a.addEventListener('click', function (e) {
        var k = parseInt(a.getAttribute('data-reviews-goto'), 10);
        if (isNaN(k) || !items[k]) return;
        e.preventDefault();
        scrollToIndex(k);
      });
    });

    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });

    viewport.addEventListener('scroll', function () {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    }, { passive: true });

    window.addEventListener('resize', function () {
      last = -1;
      update();
    });

    update();
  }

  // Défilement fluide en CSS seulement une fois la page chargée et affichée (voir reviews.css, .is-smooth) :
  // plus tôt, le calage initial du carrousel serait animé et arrêterait la mesure du LCP dans Chrome.
  function enableSmoothScroll() {
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        Array.prototype.forEach.call(document.querySelectorAll('[data-reviews-viewport]'), function (viewport) {
          viewport.classList.add('is-smooth');
        });
      });
    });
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-reviews-wall]'), initWall);
    if (document.readyState === 'complete') enableSmoothScroll();
    else window.addEventListener('load', enableSmoothScroll, { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

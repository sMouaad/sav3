/* ==========================================================================
   SAV3GROUP — Section « Avis clients » : amélioration progressive.
   Sans ce fichier, tout fonctionne : les avis défilent au clavier ou au doigt,
   et le formulaire s'envoie en POST classique avec la validation du navigateur.
   Ce script ajoute seulement :
   - la validation avec messages en français / anglais reliés aux champs ;
   - le compteur de caractères du commentaire ;
   - les boutons précédent / suivant du défilement des avis (jamais automatique).
   Les messages sont lus dans les attributs data-msg-* du HTML (pas de texte ici).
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
    nav.hidden = false;

    function step() {
      return items[1].offsetLeft - items[0].offsetLeft || viewport.clientWidth;
    }

    function index() {
      var i = Math.round(viewport.scrollLeft / step());
      return Math.min(items.length - 1, Math.max(0, i));
    }

    function update() {
      var i = index();
      if (i === last) return;
      last = i;
      if (current) current.textContent = String(i + 1);
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === items.length - 1;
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
      scrollToIndex(Math.min(items.length - 1, Math.max(0, index() + delta)));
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

  /* ---------- Formulaire ---------- */

  function initForm(form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('[data-field]'));
    var alertBox = form.querySelector('[data-review-alert]');
    var text = form.querySelector('[data-review-text]');
    var counter = form.querySelector('[data-review-counter]');
    var submitted = false;

    // La validation du navigateur reste active sans JS ; ici on prend le relais.
    form.noValidate = true;

    function msg(wrapper, key) {
      return wrapper.getAttribute('data-msg-' + key) || form.getAttribute('data-msg-' + key) || '';
    }

    function controlsOf(wrapper) {
      return Array.prototype.slice.call(wrapper.querySelectorAll('input, select, textarea'));
    }

    function errorOf(wrapper) {
      var id = wrapper.getAttribute('data-error');
      return id ? document.getElementById(id) : null;
    }

    function problem(wrapper) {
      var kind = wrapper.getAttribute('data-field');
      var controls = controlsOf(wrapper);
      var control = controls[0];
      if (!control) return '';

      if (kind === 'rating') {
        var chosen = controls.some(function (c) { return c.checked; });
        return chosen ? '' : msg(wrapper, 'rating');
      }
      if (kind === 'consent') {
        return control.checked ? '' : msg(wrapper, 'consent');
      }

      var value = control.value.trim();
      if (control.required && value === '') return msg(wrapper, 'required');

      if (kind === 'email' && value !== '') {
        // Même règle que le navigateur, plus un point dans le domaine.
        if (control.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return msg(wrapper, 'email');
        }
      }
      if (kind === 'comment') {
        var min = parseInt(control.getAttribute('minlength'), 10) || 0;
        var max = parseInt(control.getAttribute('maxlength'), 10) || Infinity;
        if (value.length < min) return msg(wrapper, 'short').replace('{min}', String(min));
        if (value.length > max) return msg(wrapper, 'long').replace('{max}', String(max));
      }
      return '';
    }

    function show(wrapper, message) {
      var error = errorOf(wrapper);
      var invalid = message !== '';
      var target = wrapper.getAttribute('data-field') === 'rating' ? [wrapper] : controlsOf(wrapper);

      target.forEach(function (el) {
        if (invalid) el.setAttribute('aria-invalid', 'true');
        else el.removeAttribute('aria-invalid');
      });
      if (error) {
        error.textContent = message;
        error.hidden = !invalid;
      }
      return invalid;
    }

    function validate(wrapper) {
      return show(wrapper, problem(wrapper));
    }

    function firstFocusable(wrapper) {
      var controls = controlsOf(wrapper);
      if (wrapper.getAttribute('data-field') === 'rating') {
        return controls.filter(function (c) { return c.checked; })[0] || controls[0];
      }
      return controls[0];
    }

    // Compteur de caractères
    function updateCounter() {
      if (!text || !counter) return;
      var len = text.value.length;
      var min = parseInt(text.getAttribute('minlength'), 10) || 0;
      var max = parseInt(text.getAttribute('maxlength'), 10) || 0;
      counter.textContent = len + ' / ' + max;
      counter.classList.toggle('is-invalid', len > 0 && len < min);
    }

    if (text) {
      text.addEventListener('input', updateCounter);
      updateCounter();
    }

    // Validation au fil de la saisie, une fois le champ quitté ou après un envoi
    fields.forEach(function (wrapper) {
      var kind = wrapper.getAttribute('data-field');
      var touched = false;
      var event = (kind === 'rating' || kind === 'consent' || kind === 'select') ? 'change' : 'blur';

      controlsOf(wrapper).forEach(function (control) {
        control.addEventListener(event, function () {
          if (event === 'blur' && control.value.trim() === '' && !submitted) return;
          touched = true;
          validate(wrapper);
        }, event === 'blur');
        control.addEventListener('input', function () {
          if (touched || submitted) validate(wrapper);
        });
      });
    });

    form.addEventListener('submit', function (e) {
      submitted = true;
      var firstInvalid = null;

      fields.forEach(function (wrapper) {
        if (validate(wrapper) && !firstInvalid) firstInvalid = wrapper;
      });

      if (firstInvalid) {
        e.preventDefault();
        if (alertBox) {
          alertBox.hidden = false;
        }
        var target = firstFocusable(firstInvalid);
        if (target) target.focus();
      } else if (alertBox) {
        alertBox.hidden = true;
      }
    });
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-reviews-wall]'), initWall);
    Array.prototype.forEach.call(document.querySelectorAll('[data-review-form]'), initForm);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

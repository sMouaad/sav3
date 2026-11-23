/**
 * Bandeau des logos collaborateurs (PartnerLogos.astro).
 *
 * Amélioration progressive : sans ce script, ou avec prefers-reduced-motion: reduce, les logos
 * restent en grille statique. Sinon, la zone devient un défilement horizontal natif :
 * - avance automatique lente (SPEED px/s), en boucle sans saut grâce aux copies de la liste ;
 * - défilement à la main : doigt, pavé tactile, souris (cliquer-glisser), clavier (Tab puis ← →) ;
 * - l'avance automatique s'arrête au survol, au focus, pendant un geste, et reprend RESUME_DELAY ms après ;
 * - le bouton Pause/Lecture l'arrête durablement (WCAG 2.2.2, décision D18) ; le défilement à la main reste possible.
 */
const SPEED = 35;
const RESUME_DELAY = 2000;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((marquee) => {
  const viewport = marquee.querySelector<HTMLElement>('[data-marquee-viewport]');
  const firstList = marquee.querySelector<HTMLElement>('.marquee__list');
  const toggle = marquee.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
  const toggleLabel = toggle?.querySelector<HTMLElement>('[data-marquee-toggle-label]');
  if (!viewport || !firstList) return;

  let loop = 0; // largeur d'une copie de la liste (logos + espaces)
  let pos = 0; // position voulue, en virgule flottante (scrollLeft est arrondi par le navigateur)
  let lastSet = 0; // dernière valeur écrite par le script, pour repérer un défilement manuel
  let frame = 0;
  let lastTime = 0;
  let hovering = false;
  let focused = false;
  let touching = false;
  let dragging = false;
  let visible = false;
  let stopped = false; // bouton Pause : arrêt jusqu'au clic sur Lecture
  let resumeAt = 0;

  const holdFor = (ms = RESUME_DELAY) => {
    resumeAt = performance.now() + ms;
  };

  const write = (value: number) => {
    pos = value;
    viewport.scrollLeft = value;
    lastSet = viewport.scrollLeft;
  };

  // Garde la position dans la 2e copie : il reste toujours une copie entière à gauche et à droite.
  const wrap = () => {
    if (!loop) return;
    if (pos >= loop * 2) write(pos - loop);
    else if (pos < loop) write(pos + loop);
  };

  const measure = () => {
    const offset = loop ? pos - loop : 0;
    loop = firstList.offsetWidth;
    write(loop + Math.max(0, Math.min(offset, loop)));
  };

  const tick = (time: number) => {
    const dt = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;
    const paused = stopped || hovering || focused || touching || dragging || time < resumeAt;
    if (visible && !paused && loop) {
      write(pos + SPEED * dt);
      wrap();
    }
    frame = requestAnimationFrame(tick);
  };

  // Défilement manuel (doigt, pavé tactile, clavier, élan après un geste)
  viewport.addEventListener(
    'scroll',
    () => {
      if (!marquee.classList.contains('is-animated')) return;
      if (Math.abs(viewport.scrollLeft - lastSet) > 1) {
        pos = viewport.scrollLeft;
        lastSet = pos;
        holdFor();
        wrap();
      }
    },
    { passive: true },
  );

  // Souris : survol (pause) et cliquer-glisser
  let dragStartX = 0;
  let dragStartPos = 0;
  viewport.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') hovering = true;
  });
  viewport.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') hovering = false;
  });
  viewport.addEventListener('pointerdown', (e) => {
    if (!marquee.classList.contains('is-animated')) return;
    if (e.pointerType === 'mouse' && e.button === 0) {
      dragging = true;
      dragStartX = e.clientX;
      dragStartPos = pos;
      viewport.setPointerCapture(e.pointerId);
      marquee.classList.add('is-dragging');
    } else if (e.pointerType !== 'mouse') {
      touching = true;
    }
  });
  viewport.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    write(dragStartPos - (e.clientX - dragStartX));
    if (loop && (pos >= loop * 2 || pos < loop)) {
      const before = pos;
      wrap();
      dragStartPos += pos - before;
    }
  });
  const endPointer = () => {
    if (dragging) marquee.classList.remove('is-dragging');
    if (dragging || touching) holdFor();
    dragging = false;
    touching = false;
  };
  viewport.addEventListener('pointerup', endPointer);
  viewport.addEventListener('pointercancel', endPointer);
  viewport.addEventListener('dragstart', (e) => e.preventDefault());

  // Bouton Pause/Lecture
  const setStopped = (value: boolean) => {
    stopped = value;
    marquee.classList.toggle('is-stopped', value);
    if (!toggle) return;
    const label = (value ? toggle.dataset.labelPlay : toggle.dataset.labelPause) ?? '';
    toggle.title = label;
    if (toggleLabel) toggleLabel.textContent = label;
  };
  toggle?.addEventListener('click', () => {
    setStopped(!stopped);
    if (!stopped) resumeAt = 0; // Lecture : reprise immédiate
  });

  // Clavier : la zone reçoit le focus (Tab) et se fait défiler avec les flèches
  viewport.addEventListener('focusin', () => {
    // Seulement le focus clavier : un clic de souris donne aussi le focus, sans vouloir tout figer.
    focused = viewport.matches(':focus-visible');
  });
  viewport.addEventListener('focusout', () => {
    focused = false;
    holdFor();
  });

  // Les logos restent en loading="lazy" tant que le bandeau est loin de l'écran. Une fois le
  // défilement actif, ceux qui attendent hors champ (et les copies) sont rognés par overflow :
  // le navigateur ne les chargerait qu'à leur entrée, ils apparaîtraient vides. À l'approche du
  // bandeau, on les charge donc tous (2 à 7 Ko chacun en AVIF). On ne fait avancer le bandeau
  // que lorsqu'il est à l'écran.
  if ('IntersectionObserver' in window) {
    let loaded = false;
    new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !loaded) {
          loaded = true;
          marquee.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
            img.loading = 'eager';
          });
        }
      },
      { rootMargin: '400px 0px' },
    ).observe(marquee);
  } else {
    visible = true;
  }

  const enable = () => {
    marquee.classList.add('is-animated');
    viewport.tabIndex = 0;
    viewport.setAttribute('role', 'group');
    viewport.setAttribute('aria-label', viewport.dataset.label ?? '');
    if (toggle) toggle.hidden = false;
    loop = 0;
    measure();
    lastTime = performance.now();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  };

  const disable = () => {
    cancelAnimationFrame(frame);
    marquee.classList.remove('is-animated', 'is-dragging');
    viewport.removeAttribute('tabindex');
    viewport.removeAttribute('role');
    viewport.removeAttribute('aria-label');
    if (toggle) toggle.hidden = true;
    viewport.scrollLeft = 0;
    loop = 0;
  };

  const sync = () => (reduceMotion.matches ? disable() : enable());
  reduceMotion.addEventListener('change', sync);
  window.addEventListener('resize', () => {
    if (marquee.classList.contains('is-animated')) measure();
  });
  sync();
});

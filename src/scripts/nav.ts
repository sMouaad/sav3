/**
 * Menu mobile. Le panneau s'appuie sur l'API Popover native (ouverture, Échap, clic extérieur).
 * Ce script ajoute seulement : fermeture après un clic sur un lien d'ancre de la même page,
 * fermeture au passage en affichage bureau, et un repli pour les navigateurs sans Popover.
 */
const menu = document.getElementById('site-menu');
const supportsPopover = typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype;

if (menu) {
  const close = () => {
    if (supportsPopover) {
      if (menu.matches(':popover-open')) menu.hidePopover();
    } else {
      menu.classList.remove('is-open');
    }
  };

  menu.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) close();
  });

  window.matchMedia('(min-width: 80em)').addEventListener('change', (event) => {
    if (event.matches) close();
  });

  if (!supportsPopover) {
    // Repli : bascule d'une classe et gestion d'Échap.
    menu.removeAttribute('popover');
    document.querySelectorAll<HTMLButtonElement>('[popovertarget="site-menu"]').forEach((button) => {
      button.addEventListener('click', () => {
        const hide = button.getAttribute('popovertargetaction') === 'hide';
        menu.classList.toggle('is-open', hide ? false : !menu.classList.contains('is-open'));
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });
  }
}

/**
 * Menu déroulant « Services » (bureau, D36). Sans ce script, le panneau s'ouvre au survol et au focus (CSS).
 * Ouverture : clic, clavier (Entrée/Espace) ou survol à la souris. Fermeture : Échap (le focus revient
 * au bouton), clic ou focus hors du menu, fin du survol, passage en affichage mobile.
 */
document.querySelectorAll<HTMLElement>('[data-subnav]').forEach((subnav) => {
  const toggle = subnav.querySelector<HTMLButtonElement>('.subnav__toggle');
  if (!toggle) return;
  subnav.dataset.ready = '';
  const desktop = window.matchMedia('(min-width: 80em)');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  let leaveTimer: number | undefined;
  // Ouvert par le survol : le clic qui suit (souvent réflexe) ne doit pas le refermer.
  let openedByHover = false;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setOpen = (open: boolean) => {
    if (!open) openedByHover = false;
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    if (openedByHover) openedByHover = false;
    else setOpen(!isOpen());
  });

  subnav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      event.stopPropagation();
      setOpen(false);
      toggle.focus();
    }
  });
  subnav.addEventListener('focusout', (event) => {
    if (!subnav.contains(event.relatedTarget as Node | null)) setOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (isOpen() && !subnav.contains(event.target as Node)) setOpen(false);
  });

  subnav.addEventListener('mouseenter', () => {
    if (!desktop.matches || !canHover.matches) return;
    window.clearTimeout(leaveTimer);
    if (!isOpen()) openedByHover = true;
    setOpen(true);
  });
  subnav.addEventListener('mouseleave', () => {
    if (!desktop.matches || !canHover.matches) return;
    leaveTimer = window.setTimeout(() => setOpen(false), 200);
  });

  desktop.addEventListener('change', () => setOpen(false));
});

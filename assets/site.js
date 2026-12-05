/* Altis navigation and small progressive enhancements. No pop-ups or unsolicited overlays. */
(() => {
  'use strict';

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navlinks');

  if (toggle && nav) {
    if (!nav.id) nav.id = 'primary-navigation';
    toggle.setAttribute('aria-controls', nav.id);

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    const setToggleLabel = (open) => {
      toggle.textContent = open ? '×' : '☰';
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    };
    const closeMenu = ({ restoreFocus = false } = {}) => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      setToggleLabel(false);
      document.body.classList.remove('nav-open');
      if (restoreFocus) toggle.focus();
    };
    const openMenu = () => {
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      setToggleLabel(true);
      document.body.classList.add('nav-open');
    };

    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (isOpen()) closeMenu(); else openMenu();
    });

    nav.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (link) closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) closeMenu({ restoreFocus: true });
    });

    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 1241px)').matches) closeMenu();
    }, { passive: true });
  }

  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const form = document.querySelector('[data-mail-form]');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const recipient = form.dataset.email || 'YOUR-EMAIL@example.com';
      const subject = encodeURIComponent('Altis website enquiry – ' + (data.get('Service') || 'Commercial cleaning'));
      const body = encodeURIComponent(Array.from(data.entries()).map(([key, value]) => key + ': ' + value).join('\n'));
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
})();

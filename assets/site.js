/* Altis site interactions v10. No pop-ups, alert boxes or unsolicited overlays. */
(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navlinks');
  if (toggle && nav) {
    if (!nav.id) nav.id = 'primary-navigation';
    toggle.setAttribute('aria-controls', nav.id);
    const open = () => toggle.getAttribute('aria-expanded') === 'true';
    const label = state => {
      toggle.textContent = state ? '×' : '☰';
      toggle.setAttribute('aria-label', state ? 'Close navigation' : 'Open navigation');
    };
    const close = (restore=false) => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      label(false);
      document.body.classList.remove('nav-open');
      if (restore) toggle.focus();
    };
    const show = () => {
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded','true');
      label(true);
      document.body.classList.add('nav-open');
    };
    toggle.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); open() ? close() : show(); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('click', e => { if (open() && !nav.contains(e.target) && !toggle.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && open()) close(true); });
    window.addEventListener('resize', () => { if (window.matchMedia('(min-width: 1241px)').matches) close(); }, {passive:true});
  }
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });

  const form = document.querySelector('[data-ajax-form]');
  if (form) {
    const status = document.getElementById('form-status');
    const button = form.querySelector('[type="submit"]');
    const endpoint = (window.ALTIS_CONFIG && window.ALTIS_CONFIG.formEndpoint || '').trim();
    const setStatus = (message, kind='info') => {
      if (!status) return;
      status.textContent = message;
      status.className = 'form-status ' + kind;
    };
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const trap = form.querySelector('[name="_gotcha"]');
      if (trap && trap.value) return;
      if (!endpoint || !/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint)) {
        setStatus('The online enquiry form is not connected yet. Please contact Altis directly using its confirmed business contact details. The site owner must add the Formspree endpoint in assets/site-config.js before accepting online enquiries.', 'error');
        return;
      }
      if (button) { button.disabled = true; button.textContent = 'Sending enquiry…'; }
      setStatus('Sending your enquiry securely…','info');
      try {
        const response = await fetch(endpoint, { method:'POST', body:new FormData(form), headers:{'Accept':'application/json'} });
        if (!response.ok) throw new Error('Submission failed');
        form.reset();
        setStatus('Thank you. Your enquiry has been submitted. Altis will review the details and respond using the contact information supplied.','success');
      } catch (_) {
        setStatus('We could not submit your enquiry just now. Please try again later or contact Altis directly. Your form details have not been sent.','error');
      } finally {
        if (button) { button.disabled = false; button.textContent = 'Submit cleaning enquiry →'; }
      }
    });
  }
})();

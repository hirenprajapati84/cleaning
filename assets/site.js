/* Altis site interactions v14: stable navigation and predictable multi-step enquiry. */
(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navlinks');
  if (toggle && nav) {
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    const setOpen = (open, restoreFocus=false) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '×' : '☰';
      document.body.classList.toggle('nav-open', open);
      if (restoreFocus) toggle.focus();
    };
    toggle.setAttribute('aria-controls', nav.id || 'primary-navigation');
    toggle.addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); setOpen(!isOpen()); });
    nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('click', event => { if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && isOpen()) setOpen(false, true); });
    const desktop = window.matchMedia('(min-width: 1201px)');
    const resetForViewport = () => { if (desktop.matches) setOpen(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', resetForViewport); else desktop.addListener(resetForViewport);
  }
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });

  const form = document.querySelector('[data-ajax-form]');
  if (!form) return;
  const steps = Array.from(form.querySelectorAll('.form-step'));
  const back = form.querySelector('.wizard-back');
  const next = form.querySelector('.wizard-next');
  const consent = form.querySelector('.form-consent');
  const submit = form.querySelector('.form-submit');
  const status = form.querySelector('#form-status');
  const endpoint = (window.ALTIS_CONFIG && window.ALTIS_CONFIG.formEndpoint || '').trim();
  let active = 0;
  const setStatus = (message, kind='info') => { if (status) { status.textContent = message; status.className = 'form-status ' + kind; } };
  const showStep = index => {
    active = Math.max(0, Math.min(index, steps.length - 1));
    steps.forEach((step, i) => { step.hidden = i !== active; });
    if (back) back.hidden = active === 0;
    if (next) next.hidden = active === steps.length - 1;
    if (consent) consent.hidden = active !== steps.length - 1;
    if (submit) submit.hidden = active !== steps.length - 1;
  };
  const validateStep = index => {
    const controls = Array.from(steps[index].querySelectorAll('input,select,textarea')).filter(el => el.willValidate && !el.disabled && el.type !== 'checkbox' && el.type !== 'hidden');
    for (const el of controls) {
      if (!el.checkValidity()) { el.reportValidity(); el.focus(); return false; }
    }
    const grid = steps[index].querySelector('.check-grid');
    if (grid && !grid.querySelector('input[name="job_types[]"]:checked')) {
      let note = steps[index].querySelector('.job-type-error');
      if (!note) { note = document.createElement('p'); note.className = 'job-type-error'; note.setAttribute('role','alert'); note.textContent = 'Please select at least one service, or choose “Help me decide”.'; grid.insertAdjacentElement('beforebegin', note); }
      grid.querySelector('input')?.focus(); return false;
    }
    steps[index].querySelector('.job-type-error')?.remove();
    return true;
  };
  if (steps.length) {
    showStep(0);
    back?.addEventListener('click', () => { showStep(active - 1); form.scrollIntoView({behavior:'smooth',block:'start'}); });
    next?.addEventListener('click', () => {
      if (!validateStep(active)) return;
      showStep(active + 1);
      form.scrollIntoView({behavior:'smooth',block:'start'});
      const first = steps[active].querySelector('input:not([type="hidden"]),select,textarea,button');
      first?.focus({preventScroll:true});
    });
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (steps.length && active !== steps.length - 1) {
      if (validateStep(active)) { showStep(active + 1); form.scrollIntoView({behavior:'smooth',block:'start'}); }
      return;
    }
    if (steps.length && !validateStep(active)) return;
    const consentInput = consent?.querySelector('input[type="checkbox"]');
    if (consentInput && !consentInput.checkValidity()) { consentInput.reportValidity(); consentInput.focus(); return; }
    if (!form.reportValidity()) return;
    if (form.querySelector('[name="_gotcha"]')?.value) return;
    if (!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint)) {
      setStatus('The online enquiry form is not connected yet. Please try again later or use the confirmed Altis contact details.','error'); return;
    }
    if (submit) { submit.disabled = true; submit.textContent = 'Sending enquiry…'; }
    setStatus('Sending your enquiry securely…','info');
    try {
      const response = await fetch(endpoint,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
      if (!response.ok) throw new Error('Submission failed');
      form.reset(); if (steps.length) showStep(0);
      setStatus('Thank you. Your enquiry has been submitted. Altis will review the details and respond using the contact information supplied.','success');
    } catch (_) { setStatus('We could not submit your enquiry just now. Your details have not been sent. Please try again later.','error'); }
    finally { if (submit) { submit.disabled = false; submit.textContent = 'Send my cleaning enquiry →'; } }
  });
})();

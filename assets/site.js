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
    window.addEventListener('resize', () => { if (window.matchMedia('(min-width: 1361px)').matches) close(); }, {passive:true});
  }
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });

  const form = document.querySelector('[data-ajax-form]');
  if (form) {
    const steps = Array.from(form.querySelectorAll('.form-step'));
    const backButton = form.querySelector('.wizard-back');
    const nextButton = form.querySelector('.wizard-next');
    const consent = form.querySelector('.form-consent');
    const submitButton = form.querySelector('.form-submit');
    let activeStep = 0;
    const showStep = index => {
      activeStep = Math.max(0, Math.min(index, steps.length - 1));
      steps.forEach((step, i) => { step.hidden = i !== activeStep; });
      if (consent) consent.hidden = activeStep !== steps.length - 1;
      if (backButton) backButton.hidden = activeStep === 0;
      if (nextButton) nextButton.hidden = activeStep === steps.length - 1;
      if (submitButton) submitButton.hidden = activeStep !== steps.length - 1;
    };
    const validateStep = index => {
      const controls = Array.from(steps[index].querySelectorAll('input,select,textarea')).filter(el => el.willValidate && !el.disabled && el.type !== 'checkbox');
      for (const control of controls) {
        if (!control.checkValidity()) { control.reportValidity(); control.focus(); return false; }
      }
      if (steps[index].querySelector('.check-grid')) {
        const selected = steps[index].querySelectorAll('input[name="job_types[]"]:checked');
        const grid = steps[index].querySelector('.check-grid');
        if (!selected.length) {
          let note = steps[index].querySelector('.job-type-error');
          if (!note) { note = document.createElement('p'); note.className = 'job-type-error'; note.setAttribute('role','alert'); note.textContent = 'Please select at least one service, or choose “Help me decide”.'; grid.insertAdjacentElement('beforebegin', note); }
          const first = grid.querySelector('input'); if (first) first.focus();
          return false;
        }
        const note = steps[index].querySelector('.job-type-error'); if (note) note.remove();
      }
      return true;
    };
    if (steps.length) {
      showStep(0);
      if (backButton) backButton.addEventListener('click', () => { showStep(activeStep - 1); form.scrollIntoView({behavior:'smooth',block:'start'}); });
      if (nextButton) nextButton.addEventListener('click', () => {
        if (!validateStep(activeStep)) return;
        showStep(activeStep + 1);
        form.scrollIntoView({behavior:'smooth',block:'start'});
        const first = steps[activeStep].querySelector('input:not([type="hidden"]),select,textarea,button');
        if (first) first.focus({preventScroll:true});
      });
    }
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
      if (steps.length) {
        for (let i = 0; i < steps.length; i++) { showStep(i); if (!validateStep(i)) { form.scrollIntoView({behavior:'smooth',block:'start'}); return; } }
        if (consent) { const consentInput = consent.querySelector('input'); if (consentInput && !consentInput.checkValidity()) { consentInput.reportValidity(); consentInput.focus(); return; } }
      } else if (!form.reportValidity()) return;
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
        if (steps.length) showStep(0);
        setStatus('Thank you. Your enquiry has been submitted. Altis will review the details and respond using the contact information supplied.','success');
      } catch (_) {
        setStatus('We could not submit your enquiry just now. Please try again later or contact Altis directly. Your form details have not been sent.','error');
      } finally {
        if (button) { button.disabled = false; button.textContent = 'Send my cleaning enquiry →'; }
      }
    });
  }
})();

/* =========================================================
   JOB HUNT – auth.js
   Login, registration and forgot-password interactions.
   IMPORTANT: this is a FRONT-END DEMO. No real authentication
   happens. The PHP backend must handle: password hashing,
   sessions, role checks, rate limiting, CSRF and email.
   ========================================================= */
(function () {
  'use strict';
  const JH = window.JH, $ = JH.$;

  document.addEventListener('DOMContentLoaded', () => {
    const login = $('#login-form'), reg = $('#register-form'), forgot = $('#forgot-form');
    if (login) initLogin(login);
    if (reg) initRegister(reg);
    if (forgot) initForgot(forgot);
  });

  /* ---------- Login ---------- */
  function initLogin(form) {
    form.setAttribute('novalidate', '');
    const rules = {
      email: (v) => (!v.trim() ? 'Enter your email address.' : JH.validate.email(v) ? '' : 'Enter a valid email address.'),
      password: (v) => (v ? '' : 'Enter your password.')
    };
    JH.liveValidate(form, rules);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!JH.validateForm(form, rules)) return;
      const btn = $('[type="submit"]', form); btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-2"></i> Signing in…'; JH.icons();
      JH.api.request('login', { email: form.email.value, remember: form.remember.checked }).then(() => {
        // DEMO ONLY: an email starting with "admin" opens the admin console preview.
        const isAdmin = form.email.value.trim().toLowerCase().startsWith('admin');
        JH.store.set('welcome', true);
        JH.store.set('session', { demo: true, role: isAdmin ? 'admin' : 'user', email: form.email.value.trim() });
        JH.toast('Demo sign-in successful. Redirecting…', 'success');
        setTimeout(() => { window.location.href = JH.root + (isAdmin ? 'admin/dashboard.html' : 'user/dashboard.html'); }, 700);
      });
    });
  }

  /* ---------- Registration ---------- */
  function initRegister(form) {
    form.setAttribute('novalidate', '');
    const params = new URLSearchParams(location.search);
    if (params.get('ref') && form.referral) form.referral.value = params.get('ref');

    const rules = {
      fullname: (v) => (v.trim().split(/\s+/).length >= 2 && v.trim().length >= 5 ? '' : 'Enter your full name (first and last name).'),
      email: (v) => (JH.validate.email(v) ? '' : 'Enter a valid email address.'),
      phone: (v) => (JH.validate.phone(v) ? '' : 'Enter a valid phone number.'),
      password: (v) => (JH.validate.password(v) ? '' : 'Use at least 8 characters with letters and numbers.'),
      confirm: (v, f) => (v && v === f.password.value ? '' : 'Passwords do not match.'),
      referral: (v) => (!v.trim() || /^[A-Za-z0-9\-]{4,20}$/.test(v.trim()) ? '' : 'Referral codes use 4–20 letters, numbers or hyphens.'),
      terms: (checked) => (checked ? '' : 'You must agree to the Terms and Conditions.')
    };
    JH.liveValidate(form, rules);

    // Password strength meter
    const meter = $('.strength', form), text = $('.strength-text', form);
    form.password.addEventListener('input', () => {
      const lvl = JH.validate.strength(form.password.value);
      meter.dataset.level = lvl; text.textContent = ['', 'Weak', 'Fair', 'Good', 'Strong'][lvl] || '';
      if (form.confirm.value) JH.setFieldState(form.confirm, rules.confirm(form.confirm.value, form));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!JH.validateForm(form, rules)) { JH.toast('Please correct the highlighted fields.', 'error'); return; }
      const btn = $('[type="submit"]', form); btn.disabled = true; btn.innerHTML = '<i data-lucide="loader-2"></i> Creating account…'; JH.icons();
      const payload = { fullname: form.fullname.value, email: form.email.value, phone: form.phone.value, plan: form.plan ? form.plan.value : '', referral: form.referral.value };
      JH.api.request('register', payload).then(() => {
        JH.store.set('demo_user', { fullname: payload.fullname.trim(), email: payload.email.trim(), phone: payload.phone.trim(), plan: payload.plan });
        JH.toast('Demo account created. No data was saved to a server.', 'success', 'Welcome to JOB HUNT');
        setTimeout(() => { window.location.href = JH.root + 'auth/login.html'; }, 1200);
      });
    });
  }

  /* ---------- Forgot password ---------- */
  function initForgot(form) {
    form.setAttribute('novalidate', '');
    const rules = { email: (v) => (JH.validate.email(v) ? '' : 'Enter the email address you registered with.') };
    JH.liveValidate(form, rules);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!JH.validateForm(form, rules)) return;
      JH.api.request('forgotPassword', { email: form.email.value }).then(() => {
        $('#forgot-success').hidden = false; form.hidden = true;
      });
    });
  }
})();

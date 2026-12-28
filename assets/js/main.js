/* =========================================================
   JOB HUNT – main.js
   Shared by EVERY page (public, auth, member, admin).
   Provides the global `JH` namespace:
     JH.config   – editable site settings & placeholder content
     JH.api      – backend contract (stubbed; swap for PHP endpoints)
     JH.toast / JH.modal / JH.icons / JH.validate … UI helpers
   All data here is DEMO data. Nothing is sent to a server.
   ========================================================= */
(function () {
  'use strict';

  const JH = (window.JH = window.JH || {});

  /* ---------------------------------------------------------
     1. CONFIG – edit placeholders here, not in the HTML
     --------------------------------------------------------- */
  JH.config = {
    siteName: 'JOB HUNT',
    currency: '₦',
    contact: {
      email: 'support@jobhunt.example',
      phone: '+234 000 000 0000',
      address: '[Office address placeholder], City, Country'
    },
    // Placeholder statistics – replace with real figures from the backend.
    stats: {
      members: 0, interviews: 0, employers: 0, placements: 0
    },
    // Placeholder prices – replace with real pricing. Rendered into [data-plan-price].
    plans: {
      basic:   { name: 'Basic',   price: 'XX,XXX', interviews: 1, priority: false },
      pro:     { name: 'Pro',     price: 'XX,XXX', interviews: 2, priority: true  },
      advance: { name: 'Advance', price: 'XX,XXX', interviews: 3, priority: true  }
    },
    socials: [
      { icon: 'facebook',  label: 'Facebook',  href: '#' },
      { icon: 'twitter',   label: 'X / Twitter', href: '#' },
      { icon: 'linkedin',  label: 'LinkedIn',  href: '#' },
      { icon: 'instagram', label: 'Instagram', href: '#' }
    ]
  };

  /* Base path so the same script works from /, /auth/, /user/, /admin/ */
  JH.root = document.body.dataset.root || '';
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  JH.$ = $; JH.$$ = $$;

  /* ---------------------------------------------------------
     2. Icons (Lucide) – call after injecting new markup
     --------------------------------------------------------- */
  JH.icons = function () {
    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
  };

  /* ---------------------------------------------------------
     3. Small utilities
     --------------------------------------------------------- */
  JH.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  JH.money = (n) => JH.config.currency + Number(n).toLocaleString('en-NG');
  JH.store = {
    get(key, fallback = null) { try { const v = localStorage.getItem('jh_' + key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
    set(key, val) { try { localStorage.setItem('jh_' + key, JSON.stringify(val)); } catch (e) { /* storage blocked – ignore */ } },
    del(key) { try { localStorage.removeItem('jh_' + key); } catch (e) { /* ignore */ } }
  };
  JH.badge = function (status) {
    const map = {
      active: 'success', confirmed: 'success', completed: 'success', approved: 'success', paid: 'success', shortlisted: 'success', offered: 'success', success: 'success', successful: 'success', subscribed: 'success',
      pending: 'warning', 'under review': 'warning', submitted: 'warning', registered: 'warning', 'awaiting payment': 'warning',
      cancelled: 'danger', rejected: 'danger', suspended: 'danger', expired: 'danger', failed: 'danger',
      scheduled: 'info', interview: 'info', open: 'info', draft: 'neutral', closed: 'neutral', 'not subscribed': 'neutral'
    };
    const cls = map[String(status).toLowerCase()] || 'neutral';
    return `<span class="badge badge-${cls}">${JH.esc(status)}</span>`;
  };

  /* ---------------------------------------------------------
     4. Toast notifications
     --------------------------------------------------------- */
  JH.toast = function (message, type = 'info', title) {
    let stack = $('.toast-stack');
    if (!stack) { stack = document.createElement('div'); stack.className = 'toast-stack'; stack.setAttribute('aria-live', 'polite'); document.body.appendChild(stack); }
    const icon = { success: 'check-circle-2', error: 'alert-circle', warning: 'alert-triangle', info: 'info' }[type] || 'info';
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.innerHTML = `<i data-lucide="${icon}"></i><div>${title ? `<strong>${JH.esc(title)}</strong>` : ''}${JH.esc(message)}</div>`;
    stack.appendChild(el); JH.icons();
    setTimeout(() => { el.classList.add('hide'); setTimeout(() => el.remove(), 300); }, 4200);
  };
  /* Used wherever a feature would need a real server */
  JH.demoNotice = (what) => JH.toast((what || 'This action') + ' is a front-end demo only. It will be connected to the PHP/MySQL backend later.', 'warning', 'Demo mode');

  /* ---------------------------------------------------------
     5. Modals  (markup: .modal-backdrop#id > .modal)
        open:  <button data-modal-open="id">
        close: <button data-modal-close>, backdrop click, Esc
     --------------------------------------------------------- */
  JH.modal = {
    open(id) { const m = document.getElementById(id); if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; const f = $('input,select,textarea,button.btn', m); f && setTimeout(() => f.focus(), 50); } },
    close(m) { (m ? [m] : $$('.modal-backdrop.open')).forEach((x) => x.classList.remove('open')); document.body.style.overflow = ''; }
  };
  /* Build and open a one-off details modal from a title and key/value rows */
  JH.detailsModal = function (title, rows, footerHtml) {
    let m = $('#jh-dynamic-modal');
    if (!m) { m = document.createElement('div'); m.className = 'modal-backdrop'; m.id = 'jh-dynamic-modal'; document.body.appendChild(m); }
    m.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${JH.esc(title)}">
      <div class="modal-head"><h3>${JH.esc(title)}</h3><button class="modal-close" data-modal-close aria-label="Close"><i data-lucide="x"></i></button></div>
      <div class="modal-body"><dl class="detail-list">${rows.map((r) => `<dt>${JH.esc(r[0])}</dt><dd>${r[2] ? r[1] : JH.esc(r[1])}</dd>`).join('')}</dl></div>
      <div class="modal-foot">${footerHtml || '<button class="btn btn-outline" data-modal-close>Close</button>'}</div></div>`;
    JH.icons(); JH.modal.open('jh-dynamic-modal');
  };
  /* Simple confirm dialog -> callback */
  JH.confirm = function (title, text, okLabel, onOk, danger) {
    let m = $('#jh-confirm-modal');
    if (!m) { m = document.createElement('div'); m.className = 'modal-backdrop'; m.id = 'jh-confirm-modal'; document.body.appendChild(m); }
    m.innerHTML = `<div class="modal" role="alertdialog" aria-modal="true"><div class="modal-head"><h3>${JH.esc(title)}</h3><button class="modal-close" data-modal-close aria-label="Close"><i data-lucide="x"></i></button></div>
      <div class="modal-body"><p class="mb-0">${JH.esc(text)}</p></div>
      <div class="modal-foot"><button class="btn btn-outline" data-modal-close>Cancel</button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="jh-confirm-ok">${JH.esc(okLabel || 'Confirm')}</button></div></div>`;
    JH.icons(); JH.modal.open('jh-confirm-modal');
    $('#jh-confirm-ok').addEventListener('click', () => { JH.modal.close(); onOk && onOk(); });
  };

  /* ---------------------------------------------------------
     6. Backend contract (JH.api)
        Every frontend action that will later need PHP goes through
        here. Today each call resolves with demo data / localStorage.
        To go live: replace the body of `request()` with fetch() to
        the listed endpoint. See README.md for the full table.
     --------------------------------------------------------- */
  JH.api = {
    endpoints: {
      login:            { method: 'POST', url: '/api/auth/login.php' },
      register:         { method: 'POST', url: '/api/auth/register.php' },
      forgotPassword:   { method: 'POST', url: '/api/auth/forgot-password.php' },
      contact:          { method: 'POST', url: '/api/contact.php' },
      subscribe:        { method: 'POST', url: '/api/subscriptions/create.php' },
      updateProfile:    { method: 'POST', url: '/api/user/profile.php' },
      uploadCV:         { method: 'POST', url: '/api/user/cv-upload.php' },
      requestWithdrawal:{ method: 'POST', url: '/api/user/withdrawals.php' },
      adminSaveJob:     { method: 'POST', url: '/api/admin/jobs.php' },
      adminSaveInterview:{ method: 'POST', url: '/api/admin/interviews.php' },
      adminSetMemberStatus: { method: 'POST', url: '/api/admin/members-status.php' },
      adminDecideCommission:{ method: 'POST', url: '/api/admin/commissions.php' },
      adminDecideWithdrawal:{ method: 'POST', url: '/api/admin/withdrawals.php' }
    },
    /** Placeholder transport – always resolves; nothing leaves the browser. */
    request(name, payload) {
      const ep = this.endpoints[name];
      if (window.console) console.info('[JH.api demo]', name, ep && ep.method, ep && ep.url, payload);
      return new Promise((resolve) => setTimeout(() => resolve({ ok: true, demo: true, endpoint: ep, payload }), 450));
    }
  };

  /* ---------------------------------------------------------
     7. Form validation helpers
     --------------------------------------------------------- */
  JH.validate = {
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    phone: (v) => /^\+?[0-9\s\-()]{7,18}$/.test(v.trim()),
    password: (v) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v),
    strength(v) {
      let s = 0; if (v.length >= 8) s++; if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v)) s++;
      return v ? Math.max(1, s) : 0;
    }
  };
  /* Mark a field valid/invalid and show its message */
  JH.setFieldState = function (input, message) {
    const group = input.closest('.form-group') || input.parentElement;
    let err = group.querySelector('.field-error');
    if (!err) { err = document.createElement('div'); err.className = 'field-error'; err.setAttribute('role', 'alert'); group.appendChild(err); }
    if (message) { input.classList.add('is-invalid'); input.classList.remove('is-valid'); group.classList.add('has-error'); err.textContent = message; input.setAttribute('aria-invalid', 'true'); }
    else { input.classList.remove('is-invalid'); group.classList.remove('has-error'); err.textContent = ''; input.removeAttribute('aria-invalid'); if (input.value) input.classList.add('is-valid'); }
    return !message;
  };
  /**
   * Validate a form from rules: { fieldName: (value, form) => 'error message' | '' }
   * Returns true when everything passes; focuses the first invalid field.
   */
  JH.validateForm = function (form, rules) {
    let first = null, ok = true;
    Object.keys(rules).forEach((name) => {
      const input = form.elements[name]; if (!input) return;
      const msg = input.type === 'checkbox' ? rules[name](input.checked, form) : rules[name](input.value, form);
      if (!JH.setFieldState(input, msg) && ok) { ok = false; first = input; }
      if (msg) ok = false;
    });
    if (first) first.focus();
    return ok;
  };
  /* Live-clear errors as the user types */
  JH.liveValidate = function (form, rules) {
    Object.keys(rules).forEach((name) => {
      const input = form.elements[name]; if (!input) return;
      const run = () => { const v = input.type === 'checkbox' ? input.checked : input.value; JH.setFieldState(input, rules[name](v, form)); };
      input.addEventListener('blur', run);
      input.addEventListener('input', () => { if (input.classList.contains('is-invalid')) run(); });
      input.addEventListener('change', () => { if (input.type === 'checkbox' || input.tagName === 'SELECT') run(); });
    });
  };
  JH.required = (label) => (v) => (String(v).trim() ? '' : `${label} is required.`);

  /* Generic demo form: <form data-demo-form data-success="Saved!" data-api="contact"> – validates [required] fields. */
  function initDemoForms() {
    $$('form[data-demo-form]').forEach((form) => {
      form.setAttribute('novalidate', '');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let ok = true;
        $$('[required]', form).forEach((f) => {
          let msg = '';
          if (f.type === 'checkbox' ? !f.checked : !String(f.value).trim()) msg = 'This field is required.';
          else if (f.type === 'email' && !JH.validate.email(f.value)) msg = 'Enter a valid email address.';
          if (!JH.setFieldState(f, msg)) ok = false;
        });
        if (!ok) { JH.toast('Please fix the highlighted fields.', 'error'); return; }
        const btn = $('[type="submit"]', form); if (btn) btn.disabled = true;
        JH.api.request(form.dataset.api || 'contact', Object.fromEntries(new FormData(form))).then(() => {
          if (btn) btn.disabled = false;
          JH.toast(form.dataset.success || 'Saved (demo).', 'success');
          const modal = form.closest('.modal-backdrop'); if (modal) JH.modal.close(modal);
          if (form.dataset.reset !== 'false') form.reset();
          $$('.is-valid', form).forEach((x) => x.classList.remove('is-valid'));
          form.dispatchEvent(new CustomEvent('jh:saved', { bubbles: true }));
        });
      });
    });
  }

  /* ---------------------------------------------------------
     8. Global delegated UI behaviours
     --------------------------------------------------------- */
  function initGlobalEvents() {
    document.addEventListener('click', (e) => {
      const t = e.target;
      // Modal open / close
      const open = t.closest('[data-modal-open]'); if (open) { e.preventDefault(); JH.modal.open(open.dataset.modalOpen); return; }
      if (t.closest('[data-modal-close]')) { JH.modal.close(t.closest('.modal-backdrop')); return; }
      if (t.classList.contains('modal-backdrop')) { JH.modal.close(t); return; }
      // Dropdowns
      const dd = t.closest('[data-dropdown-toggle]');
      if (!dd && t.closest('[data-keep-open]')) return;
      $$('.dropdown.open').forEach((d) => { if (!dd || d !== dd.closest('.dropdown')) d.classList.remove('open'); });
      if (dd) { dd.closest('.dropdown').classList.toggle('open'); e.preventDefault(); }
      // Password visibility
      const pw = t.closest('[data-toggle-password]');
      if (pw) {
        const input = pw.parentElement.querySelector('input'); const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        pw.innerHTML = `<i data-lucide="${show ? 'eye-off' : 'eye'}"></i>`; pw.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); JH.icons();
      }
      // FAQ accordion
      const fq = t.closest('.faq-q'); if (fq) { const item = fq.parentElement; const was = item.classList.contains('open'); $$('.faq-item.open').forEach((i) => i.classList.remove('open')); if (!was) item.classList.add('open'); fq.setAttribute('aria-expanded', String(!was)); }
      // Copy to clipboard
      const cp = t.closest('[data-copy]');
      if (cp) {
        const src = document.querySelector(cp.dataset.copy); const text = src ? (src.value || src.textContent) : '';
        const done = () => JH.toast('Copied to clipboard.', 'success');
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(src, done));
        else fallbackCopy(src, done);
      }
      // Tabs
      const tb = t.closest('.tab-btn[data-tab]');
      if (tb) { const wrap = tb.closest('[data-tabs]'); $$('.tab-btn', wrap).forEach((b) => b.classList.toggle('active', b === tb)); $$('.tab-panel', wrap).forEach((p) => p.classList.toggle('active', p.id === tb.dataset.tab)); }
      // Plan selection (public pricing buttons)
      const plan = t.closest('[data-plan]');
      if (plan) { e.preventDefault(); JH.store.set('selected_plan', plan.dataset.plan); window.location.href = JH.root + 'auth/register.html?plan=' + encodeURIComponent(plan.dataset.plan); }
      // Anything that is a demo-only action
      const demo = t.closest('[data-demo]'); if (demo) { e.preventDefault(); JH.demoNotice(demo.dataset.demo); }
      // Mobile public nav
      if (t.closest('.nav-toggle')) { const links = $('.nav-links'); const o = links.classList.toggle('open'); t.closest('.nav-toggle').setAttribute('aria-expanded', String(o)); }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { JH.modal.close(); $$('.dropdown.open').forEach((d) => d.classList.remove('open')); } });
  }
  function fallbackCopy(src, done) { if (!src) return; src.select && src.select(); try { document.execCommand('copy'); done(); } catch (err) { JH.toast('Press Ctrl/Cmd + C to copy.', 'warning'); } }

  /* ---------------------------------------------------------
     9. Search + filter for tables / card lists
        <input data-filter-input="#tableId">
        <select data-filter-select="#tableId" data-col="3">   (matches text of that column)
        For card lists, rows are any element with [data-filter-row].
     --------------------------------------------------------- */
  JH.initFilters = function () {
    const targets = new Set([...$$('[data-filter-input]'), ...$$('[data-filter-select]')].map((el) => el.dataset.filterInput || el.dataset.filterSelect));
    targets.forEach((sel) => {
      const root = document.querySelector(sel); if (!root) return;
      const inputs = $$(`[data-filter-input="${sel}"]`); const selects = $$(`[data-filter-select="${sel}"]`);
      const rows = () => $$('tbody tr:not(.empty-row), [data-filter-row]', root);
      const apply = () => {
        const q = inputs.map((i) => i.value.trim().toLowerCase()).join(' ').trim(); let shown = 0;
        rows().forEach((row) => {
          let ok = !q || row.textContent.toLowerCase().includes(q);
          selects.forEach((s) => {
            if (!s.value) return;
            const col = s.dataset.col;
            const cell = col !== undefined && row.children[col] ? row.children[col] : null;
            const hay = (cell ? cell.textContent : (row.dataset[s.dataset.attr] || row.textContent)).toLowerCase();
            if (!hay.includes(s.value.toLowerCase())) ok = false;
          });
          row.style.display = ok ? '' : 'none'; if (ok) shown++;
        });
        const empty = $('.empty-row', root); if (empty) empty.style.display = shown ? 'none' : '';
        const counter = document.querySelector(`[data-filter-count="${sel}"]`); if (counter) counter.textContent = shown;
      };
      inputs.forEach((i) => i.addEventListener('input', apply)); selects.forEach((s) => s.addEventListener('change', apply)); apply();
    });
  };

  /* ---------------------------------------------------------
     10. Count-up animation for [data-count]
     --------------------------------------------------------- */
  function initCountUp() {
    const els = $$('[data-count]'); if (!els.length) return;
    const run = (el) => {
      const end = Number(el.dataset.count) || 0; const suffix = el.dataset.suffix || ''; if (!end) { el.textContent = '0' + suffix; return; }
      const dur = 1200; const t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3))).toLocaleString() + suffix; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } }), { threshold: .4 });
    els.forEach((el) => io.observe(el));
  }


  /* ---------------------------------------------------------
     10b. Personalisation – current user, greeting, theme menu
          JH.user()      -> { name, first, initials, email, phone, signedIn, role }
          Data comes from the demo session/registration saved in
          localStorage. In production, render it from the PHP session.
     --------------------------------------------------------- */
  const titleCase = (str) => String(str).replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).trim();
  JH.user = function () {
    const sess = JH.store.get('session'), reg = JH.store.get('demo_user');
    let name = 'Amina Okafor', email = 'amina.okafor@example.com', phone = '+234 801 000 0000', role = 'user';
    if (reg && reg.fullname) { name = reg.fullname; email = reg.email || email; phone = reg.phone || phone; }
    if (sess && sess.email) {
      role = sess.role || 'user';
      if (!reg || String(reg.email).toLowerCase() !== sess.email.toLowerCase()) { name = titleCase(sess.email.split('@')[0]) || name; phone = ''; }
      email = sess.email;
    }
    const parts = name.trim().split(/\s+/);
    return { name, first: parts[0], initials: ((parts[0] || '')[0] + ((parts[1] || '')[0] || '')).toUpperCase(), email, phone, signedIn: !!sess, role };
  };
  JH.greeting = function () { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
  /* Demo member id for the signed-in user (matches admin.js MEMBERS). */
  JH.memberId = function () {
    const map = { 'Amina Okafor': 'm1', 'Tunde Bakare': 'm2', 'Grace Eze': 'm3', 'Ibrahim Musa': 'm4', 'Chioma Nwosu': 'm5', 'David Adeyemi': 'm6', 'Halima Yusuf': 'm7', 'Peter Obi-James': 'm8' };
    return map[JH.user().name] || null;
  };
  /* Fill any element marked data-user-name / -first / -initials / -email, data-greeting, data-today
     and form inputs marked data-user-field="fullname|email|phone" */
  JH.applyUser = function () {
    const u = JH.user();
    $$('[data-user-name]').forEach((e) => { e.textContent = u.name; });
    $$('[data-user-first]').forEach((e) => { e.textContent = u.first; });
    $$('[data-user-initials]').forEach((e) => { e.textContent = u.initials; });
    $$('[data-user-email]').forEach((e) => { e.textContent = u.email; });
    $$('[data-greeting]').forEach((e) => { e.textContent = JH.greeting(); });
    $$('[data-today]').forEach((e) => { e.textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); });
    $$('[data-user-field]').forEach((e) => { const v = u[{ fullname: 'name', email: 'email', phone: 'phone' }[e.dataset.userField]]; if (v !== undefined && v !== '') e.value = v; });
  };

  /* Theme + accent preferences (persisted; applied before paint by theme.js) */
  const ACCENTS = { gold: '#c9a24a', blue: '#2563eb', emerald: '#059669', rose: '#e11d48', violet: '#7c3aed' };
  const prefersDark = () => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  JH.applyTheme = function () {
    const t = JH.store.get('theme', 'auto'), a = JH.store.get('accent', 'gold');
    const dark = t === 'dark' || (t === 'auto' && prefersDark());
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-accent', a);
    $$('.seg [data-theme-set]').forEach((b) => b.classList.toggle('on', b.dataset.themeSet === t));
    $$('.swatch').forEach((b) => b.classList.toggle('on', b.dataset.accentSet === a));
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? '#08102a' : '#0a1a3a';
  };
  JH.personalizeMenu = function () {
    const t = JH.store.get('theme', 'auto');
    return `<div class="dropdown nav-pers" data-pers><button class="pers-btn" data-dropdown-toggle aria-label="Personalise appearance" title="Personalise"><i data-lucide="palette"></i></button>
      <div class="dropdown-menu pers-menu" data-keep-open><h4>Theme</h4>
        <div class="seg" role="group" aria-label="Theme">
          <button type="button" data-theme-set="light" class="${t === 'light' ? 'on' : ''}"><i data-lucide="sun"></i>Light</button>
          <button type="button" data-theme-set="dark" class="${t === 'dark' ? 'on' : ''}"><i data-lucide="moon"></i>Dark</button>
          <button type="button" data-theme-set="auto" class="${t === 'auto' ? 'on' : ''}"><i data-lucide="monitor"></i>Auto</button></div>
        <h4>Accent colour</h4>
        <div class="swatches" role="group" aria-label="Accent colour">${Object.keys(ACCENTS).map((k) => `<button type="button" class="swatch" data-accent-set="${k}" style="background:${ACCENTS[k]}" aria-label="${k}" title="${titleCase(k)}"></button>`).join('')}</div>
        <p class="pers-hint">Saved on this device.</p></div></div>`;
  };
  /* Insert the menu into public header, dashboard top bar, or (auth pages) a floating corner button */
  JH.mountPersonalize = function () {
    if ($('[data-pers]')) return;
    const host = $('.topbar-right') || $('.nav') || $('.auth-page');
    if (!host) return;
    const wrap = document.createElement('div'); wrap.innerHTML = JH.personalizeMenu(); const el = wrap.firstElementChild;
    if (host.classList.contains('topbar-right')) { el.classList.remove('nav-pers'); host.insertBefore(el, host.firstChild); }
    else if (host.classList.contains('nav')) host.appendChild(el);
    else { el.classList.remove('nav-pers'); el.classList.add('pers-float'); document.body.appendChild(el); }
    JH.applyTheme(); JH.icons();
  };
  function initPersonalizeEvents() {
    document.addEventListener('click', (e) => {
      const tb = e.target.closest('[data-theme-set]'); const sb = e.target.closest('[data-accent-set]');
      if (!tb && !sb) return;
      if (tb) JH.store.set('theme', tb.dataset.themeSet);
      if (sb) JH.store.set('accent', sb.dataset.accentSet);
      JH.applyTheme();
      // charts bake their colours in at creation, so redraw them for the new theme
      if (tb && document.querySelector('canvas')) setTimeout(() => location.reload(), 150);
    });
    if (window.matchMedia) { const mq = matchMedia('(prefers-color-scheme: dark)'); const on = () => { if (JH.store.get('theme', 'auto') === 'auto') JH.applyTheme(); }; mq.addEventListener ? mq.addEventListener('change', on) : mq.addListener && mq.addListener(on); }
  }

  /* ---------------------------------------------------------
     11. Public header & footer (injected so every page stays
         in sync; in PHP replace with include 'header.php')
     --------------------------------------------------------- */
  function renderPublicChrome() {
    const R = JH.root; const page = document.body.dataset.page || '';
    const link = (href, label, key) => `<a class="nav-link ${page === key ? 'active' : ''}" href="${href}">${label}</a>`;
    const me = JH.user(), home = R + (me.role === 'admin' ? 'admin' : 'user') + '/dashboard.html';
    const deskActions = me.signedIn ? `<a class="nav-user" href="${home}" title="Go to your dashboard"><span class="nav-avatar">${me.initials}</span><span class="btn btn-primary btn-sm">Dashboard</span></a>` : `<a class="btn btn-ghost btn-sm" href="${R}auth/login.html">Login</a><a class="btn btn-primary btn-sm" href="${R}auth/register.html">Get Started</a>`;
    const mobActions = me.signedIn ? `<a class="btn btn-primary btn-block" href="${home}">Go to dashboard</a>` : `<a class="btn btn-outline btn-block" href="${R}auth/login.html">Login</a><a class="btn btn-primary btn-block" href="${R}auth/register.html">Get Started</a>`;
    const logo = `<a class="logo" href="${R}index.html" aria-label="JOB HUNT home"><span class="logo-mark"><i data-lucide="briefcase-business"></i></span><span>JOB<em>HUNT</em></span></a>`;
    const header = $('#site-header');
    if (header) {
      header.className = 'site-header';
      header.innerHTML = `<div class="container nav">${logo}
        <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false"><i data-lucide="menu"></i></button>
        <nav class="nav-links" aria-label="Main">
          ${link(R + 'index.html', 'Home', 'home')}${link(R + 'about.html', 'About Us', 'about')}${link(R + 'index.html#how-it-works', 'How It Works', 'how')}${link(R + 'plans.html', 'Subscription Plans', 'plans')}${link(R + 'contact.html', 'Contact', 'contact')}
          <div class="nav-mobile-actions">${mobActions}</div>
        </nav>
        <div class="nav-actions nav-actions-desktop">${deskActions}</div></div>`;
    }
    const footer = $('#site-footer');
    if (footer) {
      const c = JH.config.contact;
      footer.className = 'site-footer';
      footer.innerHTML = `<div class="container"><div class="footer-grid">
        <div>${logo}<p style="margin-top:1rem;max-width:300px">A subscription-based job placement and interview assistance platform helping job seekers reach genuine opportunities.</p>
          <div class="socials">${JH.config.socials.map((s) => `<a href="${s.href}" aria-label="${s.label}" data-demo="Social links"><i data-lucide="${s.icon}"></i></a>`).join('')}</div></div>
        <div><h4>Platform</h4><ul><li><a href="${R}index.html">Home</a></li><li><a href="${R}about.html">About Us</a></li><li><a href="${R}index.html#how-it-works">How It Works</a></li><li><a href="${R}plans.html">Subscription Plans</a></li></ul></div>
        <div><h4>Account</h4><ul><li><a href="${R}auth/login.html">Login</a></li><li><a href="${R}auth/register.html">Create Account</a></li><li><a href="${R}auth/forgot-password.html">Forgot Password</a></li><li><a href="${R}contact.html">Contact Support</a></li></ul></div>
        <div><h4>Contact</h4><ul><li><i data-lucide="mail"></i> ${c.email}</li><li><i data-lucide="phone"></i> ${c.phone}</li><li><i data-lucide="map-pin"></i> ${c.address}</li></ul></div></div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} JOB HUNT. All rights reserved.</span><span>Job Hunt provides placement assistance and interview access. Outcomes are not guaranteed.</span></div></div>`;
    }
  }

  /* Fill editable placeholders: plan prices + stats */
  function fillPlaceholders() {
    $$('[data-plan-price]').forEach((el) => { const p = JH.config.plans[el.dataset.planPrice]; if (p) el.textContent = JH.config.currency + p.price; });
    const s = JH.config.stats;
    $$('[data-stat]').forEach((el) => { el.dataset.count = s[el.dataset.stat] || 0; });
    const me = JH.user(), eb = $('.hero .eyebrow'); if (me.signedIn && eb) eb.textContent = JH.greeting() + ', ' + me.first;
    // Pre-select plan on register page
    const planParam = new URLSearchParams(location.search).get('plan');
    const sel = document.getElementById('plan'); if (sel && planParam && JH.config.plans[planParam]) sel.value = planParam;
  }

  /* ---------------------------------------------------------
     11b. Motion layer – scroll reveal, header state, progress
          bars, dashboard stat counters. Pure progressive
          enhancement: if JS/IntersectionObserver is unavailable
          everything is simply visible. Honors reduced motion.
     --------------------------------------------------------- */
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    // [selector, optional direction modifier]
    const targets = [
      ['.section-head'], ['.steps .step'], ['.pricing .plan', 'zoom'], ['.grid > .card'], ['.faq .faq-item'], ['.stat-item'],
      ['.referral > div:first-child', 'left'], ['.referral > div:last-child', 'right'], ['.cta-band', 'zoom'],
      ['.contact-grid > div:first-child', 'left'], ['.contact-grid > div:last-child', 'right'], ['.contact-item'],
      ['.compare', 'zoom'], ['.notice'], ['.grid-2 > div']
    ];
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(([sel, dir]) => {
      // only on public pages (dashboards have their own load animation)
      if (document.body.classList.contains('dash') || document.querySelector('.auth-page')) return;
      $$(sel).forEach((el, i) => {
        if (el.closest('.hero') || el.classList.contains('reveal')) return;
        el.classList.add('reveal'); if (dir) el.classList.add('reveal--' + dir);
        el.style.setProperty('--d', Math.min(i % 4, 3)); io.observe(el);
      });
    });
  }

  function initHeaderState() {
    const h = $('#site-header'); if (!h) return;
    const on = () => h.classList.toggle('scrolled', window.scrollY > 12);
    on(); window.addEventListener('scroll', on, { passive: true });
  }

  /* Progress bars start at 0 and grow to their inline width once visible */
  function initProgressBars() {
    const bars = $$('.progress > span'); if (!bars.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    bars.forEach((b) => { b.dataset.w = b.style.width; b.style.width = '0'; });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const b = e.target; setTimeout(() => { b.style.width = b.dataset.w; }, 150); io.unobserve(b); } }), { threshold: .3 });
    bars.forEach((b) => io.observe(b));
  }

  /* Count up numbers inside dashboard stat cards ("₦9,000", "342", "39%") */
  function initStatCounters() {
    if (reduceMotion) return;
    $$('.stat-card .val').forEach((el) => {
      const m = el.textContent.trim().match(/^(\D*?)([\d,]+(?:\.\d+)?)(\D*)$/); if (!m) return;
      const prefix = m[1], raw = m[2], suffix = m[3]; const end = parseFloat(raw.replace(/,/g, '')); if (!isFinite(end) || end === 0) return;
      const useComma = raw.includes(','); const t0 = performance.now(), dur = 1100, delay = 250;
      const fmt = (n) => (useComma ? Math.round(n).toLocaleString('en-US') : String(Math.round(n)));
      el.textContent = prefix + fmt(0) + suffix;
      const tick = (t) => { const p = Math.min(1, Math.max(0, (t - t0 - delay) / dur)); el.textContent = prefix + fmt(end * (1 - Math.pow(1 - p, 3))) + suffix; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }


  /* Responsive tables: copy each column heading onto its cells (data-label)
     so CSS can stack rows into labelled cards on phones. Re-run after any
     JS-rendered table body via JH.labelTables(). */
  JH.labelTables = function (root) {
    $$('table.table:not(.compare)', root || document).forEach((t) => {
      const heads = $$('thead th', t).map((th) => th.textContent.trim());
      $$('tbody tr', t).forEach((tr) => { $$('td', tr).forEach((td, i) => { if (heads[i] && !td.hasAttribute('colspan')) td.setAttribute('data-label', heads[i]); }); });
      t.classList.add('table--stack');
    });
  };
  // keep labels current when rows are added dynamically (admin jobs/interviews, withdrawals)
  function watchTables() {
    JH.labelTables();
    if (!('MutationObserver' in window)) return;
    $$('table.table tbody').forEach((tb) => new MutationObserver(() => JH.labelTables(tb.closest('table').parentElement)).observe(tb, { childList: true }));
  }

  /* ---------------------------------------------------------
     12. Boot
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderPublicChrome(); fillPlaceholders(); initGlobalEvents(); initDemoForms(); JH.initFilters(); initCountUp(); JH.icons();
    JH.applyUser(); JH.mountPersonalize(); initPersonalizeEvents(); JH.applyTheme(); initHeaderState(); watchTables(); initReveal(); initProgressBars(); initStatCounters();
    document.dispatchEvent(new CustomEvent('jh:ready'));
  });
})();

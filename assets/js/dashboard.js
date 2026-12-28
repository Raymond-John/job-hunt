/* =========================================================
   JOB HUNT – dashboard.js
   Shared dashboard shell (sidebar + top bar) for BOTH the member
   area (body[data-area="user"]) and admin console
   (body[data-area="admin"]), plus member-page interactions.
   Admin-specific logic lives in admin.js.
   All numbers/records are sample data.
   ========================================================= */
(function () {
  'use strict';
  const JH = window.JH, $ = JH.$, $$ = JH.$$;

  /* ---------------------------------------------------------
     1. Navigation definitions (edit here to change menus)
     --------------------------------------------------------- */
  const NAV = {
    user: [
      ['dashboard.html', 'layout-dashboard', 'Overview', 'overview'],
      ['subscription.html', 'badge-check', 'My Subscription', 'subscription'],
      ['jobs.html', 'briefcase-business', 'Job Opportunities', 'jobs'],
      ['interviews.html', 'calendar-check', 'Interview Opportunities', 'interviews'],
      ['applications.html', 'file-text', 'Job Applications', 'applications'],
      ['referrals.html', 'users', 'My Referrals', 'referrals'],
      ['earnings.html', 'wallet', 'Earnings', 'earnings'],
      ['withdrawals.html', 'banknote', 'Withdrawal Requests', 'withdrawals'],
      ['profile.html', 'user-round', 'My Profile', 'profile'],
      ['settings.html', 'settings', 'Settings', 'settings']
    ],
    admin: [
      ['dashboard.html', 'layout-dashboard', 'Overview', 'overview'],
      ['members.html', 'users', 'Members', 'members'],
      ['subscriptions.html', 'badge-check', 'Subscription Plans', 'subscriptions'],
      ['payments.html', 'credit-card', 'Payments', 'payments'],
      ['jobs.html', 'briefcase-business', 'Job Opportunities', 'jobs'],
      ['interviews.html', 'calendar-check', 'Interview Management', 'interviews'],
      ['applications.html', 'file-text', 'Applications', 'applications'],
      ['referrals.html', 'share-2', 'Referral Management', 'referrals'],
      ['commissions.html', 'percent', 'Commission Management', 'commissions'],
      ['withdrawals.html', 'banknote', 'Withdrawal Requests', 'withdrawals'],
      ['reports.html', 'chart-column', 'Reports and Analytics', 'reports'],
      ['settings.html', 'sliders-horizontal', 'Website Settings', 'settings']
    ]
  };
  const PROFILE = {
    user: { name: 'Amina Okafor', role: 'Member', initials: 'AO', menu: [['profile.html', 'user-round', 'My Profile'], ['settings.html', 'settings', 'Settings']] },
    admin: { name: 'Admin User', role: 'Administrator', initials: 'AD', menu: [['settings.html', 'sliders-horizontal', 'Website Settings'], ['../index.html', 'globe', 'View public site']] }
  };
  const NOTIFS = {
    user: [
      ['calendar-check', 'Interview details updated', 'Your interview with Northgate Logistics now shows a confirmed date.', '2h ago', true],
      ['users', 'New referral registered', 'A person you referred created an account.', 'Yesterday', true],
      ['file-text', 'Application status changed', 'Your application at Brightwave Bank is under review.', '2 days ago', false]
    ],
    admin: [
      ['banknote', '3 withdrawal requests pending', 'Review and approve or reject requests.', '1h ago', true],
      ['percent', '3 commissions awaiting review', 'Qualifying referral subscriptions need approval.', '3h ago', true],
      ['user-plus', 'New member registrations', '12 new members registered today.', 'Today', false]
    ]
  };

  /* ---------------------------------------------------------
     2. Render sidebar + top bar
     --------------------------------------------------------- */
  function renderShell() {
    const area = document.body.dataset.area; if (!NAV[area]) return;
    const page = document.body.dataset.page;
    const u = JH.user();
    const p = area === 'user' ? Object.assign({}, PROFILE.user, { name: u.name, initials: u.initials }) : PROFILE[area];
    const logo = `<a class="logo" href="dashboard.html"><span class="logo-mark"><i data-lucide="briefcase-business"></i></span><span>JOB<em>HUNT</em></span></a>`;

    const side = $('#sidebar');
    if (side) {
      side.className = 'sidebar'; side.setAttribute('aria-label', area === 'admin' ? 'Admin navigation' : 'Member navigation');
      const items = NAV[area].map(([href, icon, label, key]) => {
        const badge = (area === 'admin' && key === 'withdrawals') ? '<span class="count">3</span>' : (area === 'admin' && key === 'commissions') ? '<span class="count">3</span>' : '';
        return `<a class="side-link ${page === key ? 'active' : ''}" href="${href}" ${page === key ? 'aria-current="page"' : ''}><i data-lucide="${icon}"></i><span>${label}</span>${badge}</a>`;
      }).join('');
      side.innerHTML = `${logo}${area === 'admin' ? '<span class="admin-tag"><i data-lucide="shield-check"></i> Admin Console</span>' : ''}
        <span class="side-label">${area === 'admin' ? 'Management' : 'Menu'}</span><nav class="side-nav">${items}</nav>
        <div class="side-foot">
          ${area === 'user' ? `<div class="side-card"><b>Need help?</b>Our team can assist with your applications.<br><a href="../contact.html" style="color:var(--gold-400);font-weight:600">Contact support →</a></div>` : ''}
          <nav class="side-nav"><button class="side-link" id="logout-btn" style="width:100%;border:0;background:none;text-align:left"><i data-lucide="log-out"></i><span>Logout</span></button></nav>
        </div>`;
    }

    const top = $('#topbar');
    if (top) {
      top.className = 'topbar';
      const notifs = NOTIFS[area];
      top.innerHTML = `<button class="menu-btn" id="menu-btn" aria-label="Open menu"><i data-lucide="menu"></i></button>
        <div class="search-box"><i data-lucide="search"></i><input class="form-control" type="search" placeholder="${area === 'admin' ? 'Search members, jobs, payments…' : 'Search your dashboard…'}" aria-label="Search" data-demo="Global search"></div>
        <div class="topbar-right">
          <div class="dropdown"><button class="icon-btn" data-dropdown-toggle aria-label="Notifications"><i data-lucide="bell"></i><span class="dot" id="notif-dot"></span></button>
            <div class="dropdown-menu notif-menu"><div class="dropdown-head flex between items-center">Notifications <button class="btn btn-ghost btn-sm" id="mark-read">Mark all read</button></div>
              ${notifs.map((n) => `<div class="notif-item ${n[4] ? 'unread' : ''}"><i data-lucide="${n[0]}"></i><div><b>${n[1]}</b><small>${n[2]}</small><small>${n[3]}</small></div></div>`).join('')}</div></div>
          <div class="dropdown"><button class="user-chip" data-dropdown-toggle aria-label="Account menu"><span class="avatar" id="top-avatar">${p.initials}</span><span class="who"><b>${p.name}</b><small>${p.role}</small></span><i data-lucide="chevron-down"></i></button>
            <div class="dropdown-menu"><div class="dropdown-head">${p.name}</div>${p.menu.map((m) => `<a href="${m[0]}"><i data-lucide="${m[1]}"></i>${m[2]}</a>`).join('')}<button class="dropdown-item" id="logout-btn-2"><i data-lucide="log-out"></i>Logout</button></div></div>
        </div>`;
    }

    // Mobile bottom navigation: the most-used links + "More" (opens full sidebar)
    const BOTTOM = {
      user: ['overview', 'interviews', 'referrals', 'earnings'],
      admin: ['overview', 'members', 'interviews', 'withdrawals']
    };
    const SHORT = { overview: 'Home', interviews: 'Interviews', referrals: 'Referrals', earnings: 'Earnings', members: 'Members', withdrawals: 'Payouts' };
    if (!$('#bottom-nav')) {
      const bn = document.createElement('nav'); bn.id = 'bottom-nav'; bn.className = 'bottom-nav'; bn.setAttribute('aria-label', 'Quick navigation');
      const links = BOTTOM[area].map((key) => { const n = NAV[area].find((x) => x[3] === key); return `<a href="${n[0]}" class="${page === key ? 'active' : ''}" ${page === key ? 'aria-current="page"' : ''}><i data-lucide="${n[1]}"></i><span>${SHORT[key]}</span></a>`; }).join('');
      bn.innerHTML = links + `<button type="button" id="bottom-more" aria-label="More menu"><i data-lucide="layout-grid"></i><span>More</span></button>`;
      document.body.appendChild(bn);
    }

    // Mobile sidebar behaviour
    const toggle = (open) => document.body.classList.toggle('sidebar-open', open);
    document.addEventListener('click', (e) => {
      if (e.target.closest('#menu-btn, #bottom-more')) toggle(true);
      if (e.target.classList.contains('side-backdrop') || e.target.closest('.side-link')) toggle(false);
      if (e.target.closest('#mark-read')) { $$('.notif-item.unread').forEach((n) => n.classList.remove('unread')); const d = $('#notif-dot'); d && d.remove(); JH.toast('All notifications marked as read.', 'success'); }
      if (e.target.closest('#logout-btn, #logout-btn-2')) {
        JH.confirm('Log out?', 'You will return to the login page.', 'Logout', () => { JH.store.del('session'); window.location.href = '../auth/login.html'; });
      }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 960) toggle(false); });

    // Show a persistent "demo" reminder in the sidebar footer area of the page header
    const content = $('.dash-content');
    if (content && !$('.alert-demo', content) && document.body.dataset.demoBanner !== 'off') {
      const note = document.createElement('div'); note.className = 'alert-demo';
      note.innerHTML = '<i data-lucide="info"></i><span><b>Front-end preview.</b> All figures and records on this page are sample data. Saving, payments, commissions and withdrawals are not connected to a backend yet.</span>';
      content.prepend(note);
    }
    JH.mountPersonalize(); JH.applyUser();
    if (area === 'user' && JH.store.get('welcome')) { JH.store.del('welcome'); setTimeout(() => JH.toast('Great to see you, ' + u.first + '. Your dashboard is ready.', 'success', JH.greeting()), 600); }
    // Restore demo profile name/photo if saved
    const saved = JH.store.get('profile_photo'); if (saved) { const a = $('#top-avatar'); if (a) a.outerHTML = `<img class="avatar" id="top-avatar" src="${saved}" alt="Profile photo">`; }
  }

  /* ---------------------------------------------------------
     3. Chart.js helpers (graceful if CDN is blocked)
     --------------------------------------------------------- */
  const DARK = document.documentElement.getAttribute('data-theme') === 'dark';
  const css = (v, f) => (getComputedStyle(document.documentElement).getPropertyValue(v).trim() || f);
  const COLORS = { navy: DARK ? '#8fb0ff' : '#102a5c', blue: '#2563eb', gold: css('--gold-500', '#c9a24a'), green: DARK ? '#4ade80' : '#15803d', grey: DARK ? '#33477a' : '#cbd5e1', red: '#b91c1c' };
  JH.COLORS = COLORS;
  JH.chart = function (id, config) {
    const canvas = document.getElementById(id); if (!canvas) return null;
    if (!window.Chart) { canvas.parentElement.innerHTML = '<p class="muted text-center" style="padding:3rem 0">Chart could not load (check your internet connection).</p>'; return null; }
    Chart.defaults.font.family = '"Inter", system-ui, sans-serif'; Chart.defaults.color = DARK ? '#94a5ca' : '#64748b';
    config.options = Object.assign({ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } } } }, config.options || {});
    return new Chart(canvas, config);
  };
  const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const gridless = { scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { color: DARK ? '#1f3160' : '#eef2f7' } } } };

  /* ---------------------------------------------------------
     4. Member page logic (keyed by body[data-page])
     --------------------------------------------------------- */
  const pages = {};

  pages.overview = function () {
    JH.chart('applicationsChart', { type: 'line', data: { labels: MONTHS, datasets: [
      { label: 'Applications', data: [1, 2, 4, 3, 5, 6], borderColor: COLORS.navy, backgroundColor: DARK ? 'rgba(143,176,255,.12)' : 'rgba(16,42,92,.08)', fill: true, tension: .35 },
      { label: 'Interview invites', data: [0, 0, 1, 1, 2, 2], borderColor: COLORS.gold, tension: .35 }] }, options: gridless });
    JH.chart('interviewUseChart', { type: 'doughnut', data: { labels: ['Used', 'Remaining'], datasets: [{ data: [1, 1], backgroundColor: [COLORS.navy, COLORS.gold], borderWidth: 0 }] }, options: { cutout: '72%' } });
  };

  pages.subscription = function () {
    const form = $('#upgrade-form'); if (!form) return;
    $$('.plan-option').forEach((opt) => opt.addEventListener('click', () => { $$('.plan-option').forEach((o) => o.classList.remove('selected')); opt.classList.add('selected'); form.newplan.value = opt.dataset.value; $('#upgrade-confirm').disabled = false; }));
    $('#upgrade-confirm').addEventListener('click', () => {
      JH.api.request('subscribe', { plan: form.newplan.value }).then(() => { JH.modal.close(); JH.toast('Upgrade to ' + JH.config.plans[form.newplan.value].name + ' requested (demo). Payment is not processed in this preview.', 'warning', 'Demo mode'); });
    });
  };

  /* Job Opportunities: only jobs the admin assigned to this member */
  pages.jobs = function () {
    const tbody = $('#assigned-jobs'); if (!tbody) return;
    const mid = JH.memberId && JH.memberId();
    const adminJobs = JH.store.get('admin_jobs') || [];
    const remoteMeta = JH.store.get('remote_jobs') || {};
    const list = [];
    adminJobs.forEach((j) => { if ((j.assigned || []).includes(mid)) list.push(Object.assign({ source: 'Job Hunt' }, j)); });
    Object.keys(remoteMeta).forEach((id) => {
      const m = remoteMeta[id];
      if (m && m.job && !m.dismissed && (m.assigned || []).includes(mid)) list.push(m.job);
    });
    const esc = JH.esc;
    tbody.innerHTML = list.length ? list.map((j) => `<tr>
      <td><b>${esc(j.title)}</b><br><small class="muted">${esc(j.id || '')}</small></td><td>${esc(j.company)}</td><td>${esc(j.location)}</td><td>${esc(j.type)}</td><td>${esc(j.salary || '—')}</td><td>${esc(j.source || 'Job Hunt')}</td>
      <td><button class="btn btn-outline btn-sm" data-view-job="${esc(j.id || '')}">View details</button></td></tr>`).join('')
      : '<tr class="empty-row"><td colspan="7">No jobs assigned to you yet. The team reviews live job boards and assigns the best matches — check back soon.</td></tr>';
    JH.icons();
    document.querySelectorAll('[data-filter-input="#jobs-table"], [data-filter-select="#jobs-table"]').forEach((el) => el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input')));
    tbody.addEventListener('click', (e) => {
      const b = e.target.closest('[data-view-job]'); if (!b) return;
      const job = list.find((j) => String(j.id) === b.dataset.viewJob); if (!job) return;
      JH.detailsModal(job.title, [['Company', job.company], ['Location', job.location], ['Job type', job.type], ['Salary range', job.salary || '—'], ['Source', job.source || 'Job Hunt'], ['Description', job.description || '—'], ['Requirements', job.requirements || '—']].concat(job.url ? [['Original posting', `<a href="${esc(job.url)}" target="_blank" rel="noopener">Open listing</a>`, true]] : []));
    });
  };

  /* Interviews: filter by status tabs + view details */
  pages.interviews = function () {
    const cards = $$('.interview-card');
    $$('[data-status-filter]').forEach((btn) => btn.addEventListener('click', () => {
      $$('[data-status-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      const f = btn.dataset.statusFilter; cards.forEach((c) => { c.style.display = (f === 'all' || c.dataset.status === f) ? '' : 'none'; });
    }));
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-view-interview]'); if (!b) return;
      const c = b.closest('.interview-card'), d = c.dataset;
      JH.detailsModal(d.title, [['Company', d.company], ['Location', d.location], ['Interview date', d.date], ['Interview type', d.type], ['Status', JH.badge(d.statusLabel), true], ['Instructions', d.instructions]]);
    });
  };

  /* Generic "view details" for any table row: builds modal from headers + cells */
  function initRowDetails() {
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-view-row]'); if (!b) return;
      const tr = b.closest('tr'), table = tr.closest('table');
      const heads = $$('thead th', table).map((th) => th.textContent.trim());
      const rows = [];
      $$('td', tr).forEach((td, i) => { if (!heads[i] || /^action/i.test(heads[i])) return; rows.push([heads[i], td.innerHTML.trim(), true]); });
      JH.detailsModal(b.dataset.viewRow || 'Details', rows);
    });
  }

  pages.referrals = function () {
    const code = 'AMINA-7K2P'; let link; try { link = new URL('../auth/register.html?ref=' + code, location.href).href; } catch (e) { link = '../auth/register.html?ref=' + code; } // built from the page's real address, so it works wherever the site is hosted
    const input = $('#ref-link'); if (input) input.value = link;
    JH.chart('referralChart', { type: 'bar', data: { labels: MONTHS, datasets: [
      { label: 'Link clicks', data: [2, 4, 6, 7, 9, 13], backgroundColor: DARK ? '#2c4a8f' : '#dbe7ff', borderRadius: 6 },
      { label: 'Registrations', data: [0, 1, 1, 2, 2, 2], backgroundColor: COLORS.navy, borderRadius: 6 },
      { label: 'Subscriptions', data: [0, 0, 1, 1, 1, 1], backgroundColor: COLORS.gold, borderRadius: 6 }] }, options: gridless });
    // Totals match the stat cards: 41 clicks, 8 registrations, 4 subscriptions
    JH.chart('referralFunnel', { type: 'doughnut', data: { labels: ['Subscribed', 'Registered only', 'Clicked only'], datasets: [{ data: [4, 4, 33], backgroundColor: [COLORS.gold, COLORS.navy, COLORS.grey], borderWidth: 0 }] }, options: { cutout: '68%' } });
  };

  pages.earnings = function () {
    JH.chart('earningsChart', { type: 'line', data: { labels: MONTHS, datasets: [{ label: 'Commission earned', data: [0, 0, 3000, 3000, 0, 3000], borderColor: COLORS.gold, backgroundColor: 'rgba(201,162,74,.15)', fill: true, tension: .35 }] }, options: Object.assign({}, gridless, { plugins: { legend: { display: false } } }) });
  };

  pages.withdrawals = function () {
    const form = $('#withdraw-form'); if (!form) return;
    const available = Number(form.dataset.available || 0);
    form.setAttribute('novalidate', '');
    const rules = {
      amount: (v) => { const n = Number(v); if (!v) return 'Enter an amount.'; if (!(n > 0)) return 'Amount must be greater than zero.'; if (n < 5000) return 'Minimum withdrawal is ' + JH.money(5000) + '.'; if (n > available) return 'Amount exceeds your available balance (' + JH.money(available) + ').'; return ''; },
      bank: JH.required('Bank name'), accname: JH.required('Account name'),
      accnum: (v) => (/^\d{10}$/.test(v.trim()) ? '' : 'Account number must be 10 digits.')
    };
    JH.liveValidate(form, rules);
    form.addEventListener('submit', (e) => {
      e.preventDefault(); if (!JH.validateForm(form, rules)) return;
      JH.api.request('requestWithdrawal', Object.fromEntries(new FormData(form))).then(() => {
        const tb = $('#withdraw-history tbody'); const d = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>WD-${Math.floor(1000 + Math.random() * 9000)}</td><td>${d}</td><td>${JH.money(form.amount.value)}</td><td>${JH.esc(form.bank.value)} · ****${form.accnum.value.slice(-4)}</td><td>${JH.badge('Pending')}</td>`;
        tb.prepend(tr); form.reset(); $$('.is-valid', form).forEach((x) => x.classList.remove('is-valid'));
        JH.toast('Withdrawal request added to the demo history. No real request was sent.', 'warning', 'Demo mode');
      });
    });
  };

  pages.profile = function () {
    // Profile photo preview
    const photoInput = $('#photo-input'), photo = $('#profile-photo');
    photoInput && photoInput.addEventListener('change', () => {
      const f = photoInput.files[0]; if (!f) return;
      if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) { JH.toast('Choose a PNG, JPG or WEBP image.', 'error'); photoInput.value = ''; return; }
      if (f.size > 2 * 1024 * 1024) { JH.toast('Image must be smaller than 2 MB.', 'error'); photoInput.value = ''; return; }
      const r = new FileReader(); r.onload = () => { photo.outerHTML = `<img class="avatar avatar--lg" id="profile-photo" src="${r.result}" alt="Profile photo preview">`; JH.store.set('profile_photo', r.result); const a = $('#top-avatar'); if (a) a.outerHTML = `<img class="avatar" id="top-avatar" src="${r.result}" alt="Profile photo">`; JH.toast('Photo preview updated (demo).', 'success'); }; r.readAsDataURL(f);
    });
    // CV preview
    const cv = $('#cv-input'), prev = $('#cv-preview');
    cv && cv.addEventListener('change', () => {
      const f = cv.files[0]; if (!f) return;
      if (!/\.(pdf|docx?)$/i.test(f.name)) { JH.toast('Upload a PDF or Word document.', 'error'); cv.value = ''; return; }
      if (f.size > 5 * 1024 * 1024) { JH.toast('CV must be smaller than 5 MB.', 'error'); cv.value = ''; return; }
      prev.innerHTML = `<i data-lucide="file-check-2"></i><span><b>${JH.esc(f.name)}</b> · ${(f.size / 1024).toFixed(0)} KB · ready to upload</span>`; prev.classList.add('show'); JH.icons();
    });
    // Skills tag editor
    const list = $('#skill-list'), add = $('#skill-input');
    const addSkill = (v) => { v = v.trim(); if (!v) return; const t = document.createElement('span'); t.className = 'tag'; t.innerHTML = `${JH.esc(v)} <button type="button" aria-label="Remove ${JH.esc(v)}"><i data-lucide="x"></i></button>`; list.appendChild(t); JH.icons(); };
    add && add.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(add.value); add.value = ''; } });
    $('#skill-add') && $('#skill-add').addEventListener('click', () => { addSkill(add.value); add.value = ''; add.focus(); });
    list && list.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) b.parentElement.remove(); });
  };

  pages.settings = function () {
    const pw = $('#password-form'); if (!pw) return;
    pw.setAttribute('novalidate', '');
    const rules = { current: JH.required('Current password'), next: (v) => (JH.validate.password(v) ? '' : 'Use at least 8 characters with letters and numbers.'), again: (v, f) => (v === f.next.value && v ? '' : 'Passwords do not match.') };
    JH.liveValidate(pw, rules);
    pw.addEventListener('submit', (e) => { e.preventDefault(); if (!JH.validateForm(pw, rules)) return; JH.demoNotice('Changing your password'); pw.reset(); });
    $$('.switch input').forEach((s) => s.addEventListener('change', () => JH.toast((s.dataset.label || 'Preference') + (s.checked ? ' enabled' : ' disabled') + ' (demo).', 'info')));
  };

  /* ---------------------------------------------------------
     5. Boot
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderShell(); initRowDetails();
    const area = document.body.dataset.area, page = document.body.dataset.page;
    if (area === 'user' && pages[page]) pages[page]();
    JH.icons();
  });
})();

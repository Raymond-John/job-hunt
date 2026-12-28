/* =========================================================
   JOB HUNT – admin.js
   Admin console interactions (body[data-area="admin"]).
   Requires main.js and dashboard.js (shell + JH.chart).
   Jobs and interviews are kept in localStorage purely so the
   add/edit/delete UI can be demonstrated. Replace the
   `Store` helpers with JH.api calls when the PHP backend exists.
   ========================================================= */
(function () {
  'use strict';
  const JH = window.JH, $ = JH.$, $$ = JH.$$;
  const C = () => JH.COLORS;
  const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const gridless = { scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { color: document.documentElement.getAttribute('data-theme') === 'dark' ? '#1f3160' : '#eef2f7' } } } };

  /* ---------- Demo data ---------- */
  const MEMBERS = [
    ['m1', 'Amina Okafor'], ['m2', 'Tunde Bakare'], ['m3', 'Grace Eze'], ['m4', 'Ibrahim Musa'], ['m5', 'Chioma Nwosu'],
    ['m6', 'David Adeyemi'], ['m7', 'Halima Yusuf'], ['m8', 'Peter Obi-James']
  ];
  const SEED_JOBS = [
    { id: 'J-101', title: 'Customer Success Associate', company: 'Brightwave Bank', location: 'Lagos', type: 'Full-time', salary: '₦180,000 – ₦250,000', deadline: '2027-01-15', description: 'Support retail banking customers and resolve account queries.', requirements: 'OND/HND/BSc; 1+ year customer service; strong communication.', assigned: ['m1', 'm3'] },
    { id: 'J-102', title: 'Logistics Coordinator', company: 'Northgate Logistics', location: 'Port Harcourt', type: 'Full-time', salary: '₦200,000 – ₦280,000', deadline: '2027-01-22', description: 'Coordinate dispatch schedules and track deliveries.', requirements: 'BSc in a related field; MS Excel; organised.', assigned: ['m1'] },
    { id: 'J-103', title: 'Junior Data Analyst', company: 'Meridian Analytics', location: 'Remote', type: 'Contract', salary: '₦300,000 – ₦420,000', deadline: '2027-02-05', description: 'Clean datasets and prepare weekly dashboards.', requirements: 'SQL, Excel; Power BI is an advantage.', assigned: [] },
    { id: 'J-104', title: 'Front Desk Officer', company: 'Harbor View Hotels', location: 'Abuja', type: 'Part-time', salary: '₦90,000 – ₦130,000', deadline: '2027-01-10', description: 'Welcome guests and manage reservations.', requirements: 'Good presentation and communication skills.', assigned: ['m5'] }
  ];
  const SEED_INTERVIEWS = [
    { id: 'I-201', member: 'm1', job: 'Customer Success Associate', company: 'Brightwave Bank', location: 'Lagos', date: '2027-01-12T10:00', type: 'In-person', status: 'Confirmed', instructions: 'Arrive 20 minutes early with a valid ID and printed CV.' },
    { id: 'I-202', member: 'm3', job: 'Logistics Coordinator', company: 'Northgate Logistics', location: 'Port Harcourt', date: '2027-01-18T14:00', type: 'Video call', status: 'Pending', instructions: 'Link will be shared once the employer confirms.' },
    { id: 'I-203', member: 'm2', job: 'Junior Data Analyst', company: 'Meridian Analytics', location: 'Remote', date: '2026-11-20T11:00', type: 'Video call', status: 'Completed', instructions: 'Completed. Feedback requested from employer.' },
    { id: 'I-204', member: 'm5', job: 'Front Desk Officer', company: 'Harbor View Hotels', location: 'Abuja', date: '2026-12-02T09:30', type: 'In-person', status: 'Cancelled', instructions: 'Cancelled by employer; reschedule requested.' }
  ];
  const Store = {
    load(key, seed) { const v = JH.store.get(key); if (v) return v; JH.store.set(key, seed); return JSON.parse(JSON.stringify(seed)); },
    save(key, v) { JH.store.set(key, v); }
  };
  const memberName = (id) => (MEMBERS.find((m) => m[0] === id) || [id, 'Unassigned'])[1];
  const fmtDate = (s) => { if (!s) return '—'; const d = new Date(s); return isNaN(d) ? s : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + (s.includes('T') ? ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : ''); };
  const nextId = (prefix, list) => prefix + '-' + (Math.max(...list.map((x) => parseInt(x.id.split('-')[1], 10)), prefix === 'J' ? 100 : 200) + 1);

  const pages = {};

  /* ---------- Overview ---------- */
  pages.overview = function () {
    JH.chart('revenueChart', { type: 'bar', data: { labels: MONTHS, datasets: [{ label: 'Revenue (₦)', data: [420000, 560000, 610000, 740000, 820000, 905000], backgroundColor: C().navy, borderRadius: 6 }] }, options: Object.assign({}, gridless, { plugins: { legend: { display: false } } }) });
    JH.chart('planChart', { type: 'doughnut', data: { labels: ['Basic', 'Pro', 'Advance'], datasets: [{ data: [46, 38, 16], backgroundColor: [C().grey, C().navy, C().gold], borderWidth: 0 }] }, options: { cutout: '68%' } });
    JH.chart('signupChart', { type: 'line', data: { labels: MONTHS, datasets: [{ label: 'New members', data: [34, 48, 61, 55, 79, 92], borderColor: C().blue, backgroundColor: 'rgba(37,99,235,.08)', fill: true, tension: .35 }] }, options: Object.assign({}, gridless, { plugins: { legend: { display: false } } }) });
  };

  /* ---------- Generic status actions on table rows ----------
     <button data-row-action="approve|reject|paid|suspend|activate" data-label="…">
     Rows keep their state in .status-cell; the action cell is re-rendered.  */
  const FLOWS = {
    commission: { Pending: ['approve', 'reject'], Approved: [], Rejected: [] },
    withdrawal: { Pending: ['approve', 'reject'], Approved: ['paid'], Paid: [], Rejected: [] },
    member: { Active: ['suspend'], Suspended: ['activate'] }
  };
  const ACTION_META = {
    approve: { icon: 'check', cls: 'ok', title: 'Approve', result: 'Approved', verb: 'approve' },
    reject: { icon: 'x', cls: 'danger', title: 'Reject', result: 'Rejected', verb: 'reject' },
    paid: { icon: 'banknote', cls: 'ok', title: 'Mark as paid', result: 'Paid', verb: 'mark as paid' },
    suspend: { icon: 'user-x', cls: 'danger', title: 'Suspend', result: 'Suspended', verb: 'suspend' },
    activate: { icon: 'user-check', cls: 'ok', title: 'Activate', result: 'Active', verb: 'activate' }
  };
  function actionButtons(kind, status) {
    return (FLOWS[kind][status] || []).map((a) => `<button class="icon-action ${ACTION_META[a].cls}" data-row-action="${a}" title="${ACTION_META[a].title}" aria-label="${ACTION_META[a].title}"><i data-lucide="${ACTION_META[a].icon}"></i></button>`).join('');
  }
  function initRowActions() {
    // Initial render of action buttons from each row's current status
    $$('tr[data-kind]').forEach((tr) => { const cell = $('.row-actions-dyn', tr); if (cell) cell.innerHTML = actionButtons(tr.dataset.kind, $('.status-cell', tr).textContent.trim()) + (cell.dataset.keep ? '' : ''); });
    JH.icons();
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-row-action]'); if (!b) return;
      const tr = b.closest('tr'), kind = tr.dataset.kind, act = b.dataset.rowAction, meta = ACTION_META[act];
      const who = tr.dataset.name || 'this record';
      JH.confirm(meta.title + '?', `Do you want to ${meta.verb} ${who}? This only changes the demo display.`, meta.title, () => {
        $('.status-cell', tr).innerHTML = JH.badge(meta.result);
        const cell = $('.row-actions-dyn', tr); cell.innerHTML = actionButtons(kind, meta.result); JH.icons();
        tr.dataset.status = meta.result;
        JH.api.request(kind === 'member' ? 'adminSetMemberStatus' : kind === 'commission' ? 'adminDecideCommission' : 'adminDecideWithdrawal', { id: tr.dataset.id, action: act });
        JH.toast(`${who}: ${meta.result.toLowerCase()} (demo).`, 'success');
        // re-apply filters if a status filter is active
        document.querySelectorAll('[data-filter-select]').forEach((s) => s.dispatchEvent(new Event('change')));
      }, act === 'reject' || act === 'suspend');
    });
  }

  /* ---------- Jobs ---------- */
  pages.jobs = function () {
    let jobs = Store.load('admin_jobs', SEED_JOBS);
    let remote = {};                                   // id -> normalized live job (this session)
    let remoteMeta = JH.store.get('remote_jobs', {});  // id -> { job?, assigned: [], dismissed }
    const tbody = $('#jobs-table tbody'), form = $('#job-form'), title = $('#job-modal-title');
    const statusEl = $('#jobs-feed-status');
    let assignTarget = null;                           // { kind:'local'|'remote', job }

    const remoteMetaFor = (id) => remoteMeta[id] || { assigned: [] };
    const remoteRow = (j) => {
      const m = remoteMetaFor(j.id), n = (m.assigned || []).length;
      return `<tr data-id="${JH.esc(j.id)}" data-remote="1">
        <td><b>${JH.esc(j.title)}</b><br><small class="muted">${JH.esc(j.id)} · ${JH.esc(j.source || 'live')}</small></td><td>${JH.esc(j.company)}</td><td>${JH.esc(j.location)}</td><td>${JH.esc(j.type)}</td><td>${JH.esc(j.salary)}</td><td>—</td><td>${n}</td>
        <td><div class="row-actions"><button class="icon-action" data-job="view" title="View"><i data-lucide="eye"></i></button><button class="icon-action" data-job="assign" title="Assign to members"><i data-lucide="user-plus"></i></button><button class="icon-action danger" data-job="dismiss" title="Remove from list"><i data-lucide="trash-2"></i></button></div></td></tr>`;
    };
    const localRow = (j) => `<tr data-id="${j.id}">
        <td><b>${JH.esc(j.title)}</b><br><small class="muted">${j.id}</small></td><td>${JH.esc(j.company)}</td><td>${JH.esc(j.location)}</td><td>${JH.esc(j.type)}</td><td>${JH.esc(j.salary)}</td><td>${fmtDate(j.deadline)}</td><td>${j.assigned.length}</td>
        <td><div class="row-actions"><button class="icon-action" data-job="view" title="View"><i data-lucide="eye"></i></button><button class="icon-action" data-job="assign" title="Assign to members"><i data-lucide="user-plus"></i></button><button class="icon-action" data-job="edit" title="Edit"><i data-lucide="pencil"></i></button><button class="icon-action danger" data-job="delete" title="Delete"><i data-lucide="trash-2"></i></button></div></td></tr>`;

    const render = () => {
      const live = Object.keys(remote).filter((id) => !(remoteMeta[id] && remoteMeta[id].dismissed)).map((id) => remote[id]);
      tbody.innerHTML = jobs.map(localRow).concat(live.map(remoteRow)).join('')
        || '<tr class="empty-row"><td colspan="8">No job opportunities yet. Click “Add Job”.</td></tr>';
      JH.icons();
      $$('[data-filter-input="#jobs-wrap"], [data-filter-select="#jobs-wrap"]').forEach((el) => el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input')));
    };
    render();

    /* Pull live listings from the public job feeds (never throws) */
    if (window.JHJobs) {
      statusEl.textContent = 'Loading live jobs…';
      JHJobs.fetchRemote().then(({ jobs: list, report }) => {
        remote = {}; list.forEach((j) => { remote[j.id] = j; });
        const ok = report.filter((r) => r.ok);
        statusEl.textContent = list.length
          ? `${list.length} live listings · ${ok.map((r) => r.name + ' ' + r.count).join(', ')}`
          : 'Live feeds unreachable – showing saved jobs only';
        render();
      }).catch(() => { statusEl.textContent = 'Live feeds unreachable – showing saved jobs only'; });
    }

    const openForm = (job) => {
      form.reset(); form.dataset.editing = job ? job.id : ''; title.textContent = job ? 'Edit Job Opportunity' : 'Add Job Opportunity';
      $$('.is-invalid', form).forEach((x) => JH.setFieldState(x, ''));
      if (job) { ['title', 'company', 'location', 'type', 'salary', 'deadline', 'description', 'requirements'].forEach((k) => { form.elements[k].value = job[k]; }); }
      JH.modal.open('job-modal');
    };
    $('#add-job-btn').addEventListener('click', () => openForm(null));
    const rules = { title: JH.required('Job title'), company: JH.required('Company'), location: JH.required('Location'), deadline: JH.required('Application deadline'), description: JH.required('Job description'), requirements: JH.required('Requirements') };
    JH.liveValidate(form, rules); form.setAttribute('novalidate', '');
    form.addEventListener('submit', (e) => {
      e.preventDefault(); if (!JH.validateForm(form, rules)) return;
      const data = Object.fromEntries(new FormData(form)); const editing = form.dataset.editing;
      JH.api.request('adminSaveJob', data).then(() => {
        if (editing) { jobs = jobs.map((j) => (j.id === editing ? Object.assign({}, j, data) : j)); JH.toast('Job updated (demo).', 'success'); }
        else { jobs.unshift(Object.assign({ id: nextId('J', jobs), assigned: [] }, data)); JH.toast('Job added (demo).', 'success'); }
        Store.save('admin_jobs', jobs); render(); JH.modal.close();
      });
    });
    tbody.addEventListener('click', (e) => {
      const b = e.target.closest('[data-job]'); if (!b) return;
      const tr = b.closest('tr'), isRemote = tr.dataset.remote === '1';
      const job = isRemote ? remote[tr.dataset.id] : jobs.find((j) => j.id === tr.dataset.id);
      if (!job) return;
      const a = b.dataset.job;
      if (a === 'edit' && !isRemote) openForm(job);
      if (a === 'view') {
        const rows = [['Job ID', job.id], ['Company', job.company], ['Location', job.location], ['Job type', job.type], ['Salary range', job.salary], ['Deadline', isRemote ? '—' : fmtDate(job.deadline)], ['Description', job.description || '—'], ['Requirements', job.requirements || '—'], ['Assigned to', (isRemote ? remoteMetaFor(job.id).assigned : job.assigned).map(memberName).join(', ') || 'No one yet']];
        if (job.source) rows.push(['Source', job.source]);
        if (job.url) rows.push(['Original posting', `<a href="${JH.esc(job.url)}" target="_blank" rel="noopener">Open listing</a>`, true]);
        JH.detailsModal(job.title, rows);
      }
      if (a === 'delete' && !isRemote) JH.confirm('Delete job?', `“${job.title}” will be removed from the demo list.`, 'Delete', () => { jobs = jobs.filter((j) => j.id !== job.id); Store.save('admin_jobs', jobs); render(); JH.toast('Job deleted (demo).', 'success'); }, true);
      if (a === 'dismiss' && isRemote) JH.confirm('Remove live job?', `“${job.title}” will be hidden from this list. You can restore it by reloading after clearing saved data.`, 'Remove', () => {
        remoteMeta[job.id] = Object.assign({}, remoteMeta[job.id], { dismissed: true });
        JH.store.set('remote_jobs', remoteMeta); render(); JH.toast('Live job removed from the list.', 'success');
      }, true);
      if (a === 'assign') {
        const assigned = isRemote ? (remoteMetaFor(job.id).assigned || []) : job.assigned;
        assignTarget = { kind: isRemote ? 'remote' : 'local', job };
        $('#assign-job-id').value = job.id; $('#assign-job-title').textContent = job.title;
        $('#assign-list').innerHTML = MEMBERS.map((m) => `<label class="check"><input type="checkbox" name="members" value="${m[0]}" ${assigned.includes(m[0]) ? 'checked' : ''}> ${m[1]}</label>`).join('');
        JH.modal.open('assign-modal');
      }
    });
    $('#assign-save').addEventListener('click', () => {
      if (!assignTarget) return;
      const picked = $$('#assign-list input:checked').map((i) => i.value);
      if (assignTarget.kind === 'remote') {
        remoteMeta[assignTarget.job.id] = Object.assign({}, remoteMeta[assignTarget.job.id], { job: assignTarget.job, assigned: picked, dismissed: false });
        JH.store.set('remote_jobs', remoteMeta);
      } else {
        jobs = jobs.map((j) => (j.id === assignTarget.job.id ? Object.assign({}, j, { assigned: picked }) : j)); Store.save('admin_jobs', jobs);
      }
      assignTarget = null; render(); JH.modal.close();
      JH.toast(`Job assigned to ${picked.length} member(s) (demo).`, 'success');
    });
    $('#reset-demo') && $('#reset-demo').addEventListener('click', () => { JH.store.del('admin_jobs'); JH.store.del('remote_jobs'); remoteMeta = {}; jobs = Store.load('admin_jobs', SEED_JOBS); render(); JH.toast('Sample jobs restored.', 'info'); });
  };

  /* ---------- Interviews ---------- */
  pages.interviews = function () {
    let list = Store.load('admin_interviews', SEED_INTERVIEWS);
    const tbody = $('#interviews-table tbody'), form = $('#interview-form');
    $('#iv-member').innerHTML = '<option value="">Select member…</option>' + MEMBERS.map((m) => `<option value="${m[0]}">${m[1]}</option>`).join('');
    const render = () => {
      tbody.innerHTML = list.length ? list.map((i) => `<tr data-id="${i.id}"><td>${i.id}</td><td><b>${JH.esc(memberName(i.member))}</b></td><td>${JH.esc(i.job)}<br><small class="muted">${JH.esc(i.company)} · ${JH.esc(i.location)}</small></td><td>${fmtDate(i.date)}</td><td>${JH.esc(i.type)}</td><td>${JH.badge(i.status)}</td>
        <td><div class="row-actions"><button class="icon-action" data-iv="view" title="View"><i data-lucide="eye"></i></button><button class="icon-action" data-iv="edit" title="Edit / update status"><i data-lucide="pencil"></i></button>${i.status === 'Confirmed' ? '<button class="icon-action ok" data-iv="complete" title="Record as completed"><i data-lucide="check-check"></i></button>' : ''}</div></td></tr>`).join('')
        : '<tr class="empty-row"><td colspan="7">No interview records yet.</td></tr>';
      JH.icons(); document.querySelectorAll('[data-filter-select]').forEach((s) => s.dispatchEvent(new Event('change')));
    };
    render();
    const rules = { member: JH.required('Member'), job: JH.required('Job title'), company: JH.required('Company'), date: JH.required('Interview date'), instructions: JH.required('Instructions') };
    JH.liveValidate(form, rules); form.setAttribute('novalidate', '');
    const openForm = (iv) => {
      form.reset(); form.dataset.editing = iv ? iv.id : ''; $('#iv-title').textContent = iv ? 'Edit Interview' : 'Create Interview Record';
      if (iv) ['member', 'job', 'company', 'location', 'date', 'type', 'status', 'instructions'].forEach((k) => { form.elements[k].value = iv[k]; });
      JH.modal.open('interview-modal');
    };
    $('#add-iv-btn').addEventListener('click', () => openForm(null));
    form.addEventListener('submit', (e) => {
      e.preventDefault(); if (!JH.validateForm(form, rules)) return;
      const data = Object.fromEntries(new FormData(form)); const editing = form.dataset.editing;
      JH.api.request('adminSaveInterview', data).then(() => {
        if (editing) list = list.map((i) => (i.id === editing ? Object.assign({}, i, data) : i)); else list.unshift(Object.assign({ id: nextId('I', list) }, data));
        Store.save('admin_interviews', list); render(); JH.modal.close(); JH.toast(editing ? 'Interview updated (demo).' : 'Interview created and assigned (demo).', 'success');
      });
    });
    tbody.addEventListener('click', (e) => {
      const b = e.target.closest('[data-iv]'); if (!b) return; const iv = list.find((i) => i.id === b.closest('tr').dataset.id);
      if (b.dataset.iv === 'edit') openForm(iv);
      if (b.dataset.iv === 'view') JH.detailsModal(iv.job, [['Interview ID', iv.id], ['Member', memberName(iv.member)], ['Company', iv.company], ['Location', iv.location], ['Date', fmtDate(iv.date)], ['Type', iv.type], ['Status', JH.badge(iv.status), true], ['Instructions', iv.instructions]]);
      if (b.dataset.iv === 'complete') JH.confirm('Record as completed?', `Mark ${memberName(iv.member)}'s interview at ${iv.company} as completed?`, 'Mark completed', () => { iv.status = 'Completed'; Store.save('admin_interviews', list); render(); JH.toast('Interview recorded as completed (demo).', 'success'); });
    });
  };

  /* ---------- Reports ---------- */
  pages.reports = function () {
    JH.chart('repRevenue', { type: 'line', data: { labels: MONTHS, datasets: [{ label: 'Revenue (₦)', data: [420000, 560000, 610000, 740000, 820000, 905000], borderColor: C().navy, backgroundColor: 'rgba(120,150,230,.12)', fill: true, tension: .35 }] }, options: Object.assign({}, gridless, { plugins: { legend: { display: false } } }) });
    JH.chart('repInterviews', { type: 'bar', data: { labels: MONTHS, datasets: [{ label: 'Interviews arranged', data: [8, 11, 15, 14, 19, 24], backgroundColor: C().gold, borderRadius: 6 }, { label: 'Completed', data: [6, 9, 12, 12, 15, 18], backgroundColor: C().navy, borderRadius: 6 }] }, options: gridless });
    JH.chart('repReferral', { type: 'bar', data: { labels: MONTHS, datasets: [{ label: 'Referral sign-ups', data: [10, 14, 20, 18, 26, 31], backgroundColor: C().blue, borderRadius: 6 }, { label: 'Converted to paid', data: [3, 5, 8, 7, 11, 13], backgroundColor: C().green, borderRadius: 6 }] }, options: gridless });
    $$('[data-export]').forEach((b) => b.addEventListener('click', () => JH.demoNotice('Exporting ' + b.dataset.export)));
  };

  /* ---------- Subscriptions: open manage modal pre-filled from the row ---------- */
  pages.subscriptions = function () {
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-manage-sub]'); if (!b) return;
      const d = b.closest('tr').dataset;
      $('#ms-member').textContent = d.member; $('#ms-plan').value = d.plan; $('#ms-status').value = d.status;
      JH.modal.open('manage-sub-modal');
    });
  };

  /* ---------- Settings ---------- */
  pages.settings = function () {
    $$('.switch input').forEach((s) => s.addEventListener('change', () => JH.toast((s.dataset.label || 'Setting') + (s.checked ? ' on' : ' off') + ' (demo).', 'info')));
  };

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.dataset.area !== 'admin') return;
    initRowActions();
    const p = document.body.dataset.page; if (pages[p]) pages[p]();
    JH.icons();
  });
})();

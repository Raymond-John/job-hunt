/* =========================================================
   JOB HUNT – jobs-api.js
   Live job-board feeds for the admin console.
   Fetches free public job APIs, normalizes them into the same
   shape as the admin job records, and never throws — failed
   sources are reported so the UI can degrade gracefully.
   ========================================================= */
(function () {
  'use strict';
  const JH = window.JH;
  const TIMEOUT = 8000;

  async function fetchJson(url, opts) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), TIMEOUT);
    try {
      const res = await fetch(url, Object.assign({ signal: ctrl.signal, headers: { Accept: 'application/json' } }, opts || {}));
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally { clearTimeout(t); }
  }
  const stripHtml = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  /* Normalized shape matches admin job records:
     { id, title, company, location, type, salary, deadline,
       description, requirements, source, url, remote }        */
  const base = (o) => ({
    id: o.id, title: o.title, company: o.company,
    location: o.location || 'Remote', type: o.type || 'Remote',
    salary: o.salary || '—', deadline: '',
    description: o.description || '', requirements: o.requirements || '',
    source: o.source || 'API', url: o.url || '', remote: true
  });

  async function fromArbeitnow() {
    const data = await fetchJson('https://www.arbeitnow.com/api/job-board-api');
    return (data.data || []).slice(0, 25).map((j) => base({
      id: 'AW-' + j.slug, title: j.title, company: j.company_name,
      location: j.location || 'Remote', type: j.remote ? 'Remote' : 'Full-time',
      description: stripHtml(j.description).slice(0, 600),
      requirements: (j.tags || []).join(', '),
      url: j.url, source: 'Arbeitnow'
    }));
  }
  async function fromRemotive() {
    const data = await fetchJson('https://remotive.com/api/remote-jobs?limit=40');
    return (data.jobs || []).slice(0, 30).map((j) => base({
      id: 'RM-' + j.id, title: j.title, company: j.company_name,
      location: 'Remote', type: 'Remote', salary: j.salary || '—',
      description: stripHtml(j.description).slice(0, 600),
      requirements: (j.tags || []).join(', '),
      url: j.url, source: 'Remotive'
    }));
  }
  async function fromJobicy() {
    const data = await fetchJson('https://jobicy.com/api/v2/remote-jobs?count=30&geo=worldwide');
    return (data.jobs || []).slice(0, 25).map((j) => base({
      id: 'JY-' + j.id, title: j.jobTitle, company: j.companyName,
      location: 'Remote', type: j.jobType || 'Remote',
      description: stripHtml(j.jobDescription).slice(0, 600),
      requirements: (j.jobIndustry || []).join(', '),
      url: j.url, source: 'Jobicy'
    }));
  }
  async function fromRemoteOK() {
    const data = await fetchJson('https://remoteok.com/api');
    return (Array.isArray(data) ? data.slice(1, 26) : []).map((j) => base({
      id: 'RO-' + j.id, title: j.position, company: j.company,
      location: j.location || 'Remote', type: 'Remote',
      salary: j.salary_min ? '$' + j.salary_min + ' – $' + j.salary_max : '—',
      description: stripHtml(j.description).slice(0, 600),
      requirements: (j.tags || []).join(', '),
      url: j.url || j.apply_url, source: 'RemoteOK'
    }));
  }

  const SOURCES = [
    { name: 'Arbeitnow', fn: fromArbeitnow },
    { name: 'Remotive', fn: fromRemotive },
    { name: 'Jobicy', fn: fromJobicy },
    { name: 'RemoteOK', fn: fromRemoteOK }
  ];

  window.JHJobs = {
    /** Fetch all reachable sources. Returns { jobs, report } — never throws. */
    async fetchRemote() {
      const results = await Promise.allSettled(SOURCES.map((s) => s.fn()));
      const jobs = [], report = [];
      results.forEach((r, i) => {
        const name = SOURCES[i].name;
        if (r.status === 'fulfilled' && r.value.length) { jobs.push(...r.value); report.push({ name, count: r.value.length, ok: true }); }
        else report.push({ name, count: 0, ok: false });
      });
      const seen = new Set();
      const unique = jobs.filter((j) => {
        const k = (j.title + '|' + j.company).toLowerCase();
        if (seen.has(k)) return false; seen.add(k); return true;
      });
      return { jobs: unique, report };
    }
  };
})();

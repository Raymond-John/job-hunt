/* =========================================================
   jobsApi — live job-board integrations.
   Fetches from free public job APIs, normalizes to the
   platform job shape, and falls back to mock data.

   Future: keyed sources (Adzuna, Jooble, The Muse) slot in
   here via an API-key config — see src/pages/admin/Settings.jsx.
   ========================================================= */
import { JOBS as MOCK_JOBS } from '../data/mockJobs.js';
import { PROFILE } from '../data/mockUsers.js';

const TIMEOUT = 8000;

async function fetchJson(url, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(url, { ...opts, signal: ctrl.signal, headers: { 'Accept': 'application/json', ...(opts.headers || {}) } });
    if (!res.ok) throw new Error(`${res.status}`);
    return await res.json();
  } finally { clearTimeout(t); }
}

/* Simple skill-overlap match score vs the demo user's skills. */
function scoreMatch(job) {
  const skills = (PROFILE?.career?.skills || []).map((s) => s.toLowerCase());
  const hay = `${job.title} ${job.skills.join(' ')} ${job.desc}`.toLowerCase();
  const hits = skills.filter((s) => hay.includes(s.split(' ')[0])).length;
  return Math.min(97, 55 + hits * 9);
}

const base = (over) => ({
  id: over.id, title: over.title, company: over.company, category: over.category || 'Other',
  location: over.location || 'Remote', type: over.type || 'Remote', salary: over.salary || null,
  level: over.level || '—', skills: over.skills || [], desc: over.desc || '', req: over.req || '',
  match: over.match ?? scoreMatch(over), discovered: over.discovered || new Date().toISOString().slice(0, 10),
  status: 'New Match', url: over.url || '#', closing: over.closing || null,
  source: over.source || 'API', remote: over.remote,
});

/* ---------- Sources ---------- */
async function fromArbeitnow() {
  const data = await fetchJson('https://www.arbeitnow.com/api/job-board-api');
  return (data.data || []).slice(0, 25).map((j) => base({
    id: 'AW-' + j.slug, title: j.title, company: j.company_name,
    location: j.location || 'Remote', type: j.remote ? 'Remote' : 'On-site',
    skills: (j.tags || []).slice(0, 5), desc: j.description?.replace(/<[^>]+>/g, ' ').slice(0, 400) || '',
    url: j.url, source: 'Arbeitnow', discovered: (j.created_at || '').slice(0, 10),
  }));
}

async function fromRemotive() {
  const data = await fetchJson('https://remotive.com/api/remote-jobs?limit=40');
  return (data.jobs || []).slice(0, 30).map((j) => base({
    id: 'RM-' + j.id, title: j.title, company: j.company_name,
    location: 'Remote', type: 'Remote',
    salary: j.salary || null,
    skills: (j.tags || j.category ? [j.category, ...(j.tags || [])] : []).slice(0, 5),
    desc: j.description?.replace(/<[^>]+>/g, ' ').slice(0, 400) || '',
    url: j.url, source: 'Remotive', discovered: (j.publication_date || '').slice(0, 10),
    remote: true,
  }));
}

async function fromJobicy() {
  const data = await fetchJson('https://jobicy.com/api/v2/remote-jobs?count=30&geo=worldwide');
  return (data.jobs || []).slice(0, 25).map((j) => base({
    id: 'JY-' + j.id, title: j.jobTitle, company: j.companyName,
    location: 'Remote', type: 'Remote',
    skills: (j.jobIndustry || []).concat(j.jobType ? [j.jobType] : []).slice(0, 5),
    desc: (j.jobDescription || '').replace(/<[^>]+>/g, ' ').slice(0, 400),
    url: j.url, source: 'Jobicy', discovered: (j.pubDate || '').slice(0, 10), remote: true,
  }));
}

async function fromRemoteOK() {
  const data = await fetchJson('https://remoteok.com/api', { headers: { 'User-Agent': 'JobHuntDemo/1.0' } });
  return (Array.isArray(data) ? data.slice(1, 26) : []).map((j) => base({
    id: 'RO-' + j.id, title: j.position, company: j.company,
    location: j.location || 'Remote', type: 'Remote',
    salary: j.salary_min ? `₦ equiv. $${j.salary_min}–$${j.salary_max}` : null,
    skills: (j.tags || []).slice(0, 5),
    desc: (j.description || '').replace(/<[^>]+>/g, ' ').slice(0, 400),
    url: j.url || j.apply_url, source: 'RemoteOK', discovered: (j.date || '').slice(0, 10), remote: true,
  }));
}

const SOURCES = [
  { name: 'Arbeitnow', fn: fromArbeitnow },
  { name: 'Remotive', fn: fromRemotive },
  { name: 'Jobicy', fn: fromJobicy },
  { name: 'RemoteOK', fn: fromRemoteOK },
];

/**
 * Fetch live jobs from all reachable sources.
 * Returns { jobs, sources: [{name, count, ok, error}] }.
 * Never throws — failed sources are reported, not fatal.
 */
export async function fetchRemoteJobs() {
  const results = await Promise.allSettled(SOURCES.map((s) => s.fn()));
  const jobs = [];
  const report = [];
  results.forEach((r, i) => {
    const name = SOURCES[i].name;
    if (r.status === 'fulfilled' && r.value.length) {
      jobs.push(...r.value);
      report.push({ name, count: r.value.length, ok: true });
    } else {
      report.push({ name, count: 0, ok: false, error: r.status === 'rejected' ? String(r.reason?.message || r.reason) : 'no results' });
    }
  });
  // De-dupe by title+company
  const seen = new Set();
  const unique = jobs.filter((j) => {
    const k = `${j.title}|${j.company}`.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
  return { jobs: unique, sources: report };
}

/** Merge remote jobs with local mock + admin-added jobs. Remote first. */
export function mergeJobs(remoteJobs, adminJobs = []) {
  const local = [...adminJobs, ...MOCK_JOBS];
  const seen = new Set(remoteJobs.map((j) => `${j.title}|${j.company}`.toLowerCase()));
  const extras = local.filter((j) => !seen.has(`${j.title}|${j.company}`.toLowerCase()));
  return [...remoteJobs, ...extras];
}

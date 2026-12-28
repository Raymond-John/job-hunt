/* =========================================================
   Tiny localStorage-backed store for demo persistence:
   admin job assignments, admin-added jobs, and overrides.
   Swap for a real API client later — the interface stays.
   ========================================================= */

const KEY = 'jobhunt_store_v1';
const DEFAULTS = { assignments: [], adminJobs: [], jobStatus: {} };

function load() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { return { ...DEFAULTS }; }
}
function save(state) { localStorage.setItem(KEY, JSON.stringify(state)); }

export const store = {
  get: load,
  set(patch) { const s = { ...load(), ...patch }; save(s); window.dispatchEvent(new Event('jobhunt-store')); return s; },

  /* Assign a job to a user (admin action) */
  assignJob(job, user) {
    const s = load();
    if (s.assignments.some((a) => a.jobId === job.id && a.userId === user.id)) return s.assignments;
    const next = [...s.assignments, {
      id: 'ASG-' + Date.now(), jobId: job.id, userId: user.id,
      userName: user.name, userEmail: user.email,
      title: job.title, company: job.company,
      job: { id: job.id, title: job.title, company: job.company, category: job.category, location: job.location,
        type: job.type, salary: job.salary, level: job.level, skills: job.skills || [], desc: job.desc, req: job.req,
        match: job.match, discovered: job.discovered, status: 'Approved for Application', url: job.url, closing: job.closing,
        source: job.source, remote: job.remote },
      date: new Date().toISOString().slice(0, 10), status: 'Assigned',
    }];
    save({ ...s, assignments: next });
    window.dispatchEvent(new Event('jobhunt-store'));
    return next;
  },
  assignmentsFor(userId) { return load().assignments.filter((a) => a.userId === userId); },
  unassign(id) {
    const s = load();
    save({ ...s, assignments: s.assignments.filter((a) => a.id !== id) });
    window.dispatchEvent(new Event('jobhunt-store'));
  },

  /* Admin-added jobs */
  addJob(job) {
    const s = load();
    const next = [job, ...s.adminJobs];
    save({ ...s, adminJobs: next });
    window.dispatchEvent(new Event('jobhunt-store'));
    return next;
  },
  removeAdminJob(id) {
    const s = load();
    save({ ...s, adminJobs: s.adminJobs.filter((j) => j.id !== id) });
    window.dispatchEvent(new Event('jobhunt-store'));
  },
  subscribe(cb) {
    const h = () => cb(load());
    window.addEventListener('jobhunt-store', h);
    window.addEventListener('storage', h);
    return () => { window.removeEventListener('jobhunt-store', h); window.removeEventListener('storage', h); };
  },
};

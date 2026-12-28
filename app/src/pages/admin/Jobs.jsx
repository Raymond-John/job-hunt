import React, { useEffect, useMemo, useState } from 'react';
import { JOBS, JOB_SOURCES, AGENT_MATCHES, DEMO_USERS, CURRENT_USER } from '../../data/index.js';
import { store } from '../../store.js';
import { fetchRemoteJobs } from '../../services/jobsApi.js';
import { PageHeader, Card, CardTitle, DataTable, Badge, Modal, Field, Pagination, ConfirmDialog, useToast, Icon, StatCard, Avatar } from '../../components/ui.jsx';
import { Plus, Pencil, Trash2, Search, CheckCircle2, XCircle, Eye, UserPlus } from 'lucide-react';

const emptyJob = { title: '', company: '', location: '', type: 'Hybrid', salary: '', level: 'Entry', category: 'Other', url: '', closing: '', desc: '', req: '', source: 'Manual' };
const isRemoteJob = (j) => /^(AW|RM|JY|RO)-/.test(j.id);

/* ---------------- Job management ---------------- */
export function JobsPage() {
  const toast = useToast();
  const [jobs, setJobs] = useState(() => {
    const extra = store.get().adminJobs.map((j) => ({ ...j, adminStatus: 'Approved' }));
    return [...extra, ...JOBS.map((j) => ({ ...j, adminStatus: 'Approved' }))];
  });
  const [status, setStatus] = useState('All');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 6;
  const [modal, setModal] = useState(null); // 'add' | job
  const [form, setForm] = useState(emptyJob);
  const [view, setView] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const [assignTarget, setAssignTarget] = useState(null); // job being assigned
  const [assignUserId, setAssignUserId] = useState('');
  const [assignments, setAssignments] = useState(() => store.get().assignments);

  /* Live job-board feeds — shown as "Discovered" until approved */
  const [remote, setRemote] = useState([]);
  const [remoteStatus, setRemoteStatus] = useState({});   // jobId -> Approved/Rejected
  const [dismissed, setDismissed] = useState({});          // jobId -> true (deleted)
  const [feedInfo, setFeedInfo] = useState('');
  useEffect(() => {
    fetchRemoteJobs().then(({ jobs, sources }) => {
      setRemote(jobs);
      const ok = sources.filter((s) => s.ok).length;
      setFeedInfo(ok ? `${jobs.length} live listings from ${ok} source${ok === 1 ? '' : 's'}` : 'live feeds offline — showing sample listings');
    }).catch(() => setFeedInfo('live feeds offline'));
  }, []);

  const allJobs = useMemo(() => [
    ...remote.filter((j) => !dismissed[j.id]).map((j) => ({ ...j, adminStatus: remoteStatus[j.id] || 'Discovered' })),
    ...jobs,
  ], [remote, remoteStatus, dismissed, jobs]);

  const filtered = useMemo(() => allJobs.filter((j) =>
    (status === 'All' || j.adminStatus === status) &&
    (q === '' || `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(q.toLowerCase()))
  ), [allJobs, status, q]);
  const pages = Math.ceil(filtered.length / perPage);
  const rows = filtered.slice((page - 1) * perPage, page * perPage);

  const setAdmin = (j, s) => {
    if (isRemoteJob(j)) {
      setRemoteStatus((x) => ({ ...x, [j.id]: s }));
      store.set({ jobStatus: { ...(store.get().jobStatus || {}), [j.id]: s } });
    } else setJobs((x) => x.map((i) => i.id === j.id ? { ...i, adminStatus: s } : i));
    toast(`Job ${s.toLowerCase()}.`, s === 'Approved' ? 'success' : 'warning');
  };
  useEffect(() => store.subscribe(() => setAssignments(store.get().assignments)), []);

  const removeJob = (j) => {
    if (isRemoteJob(j)) { setDismissed((x) => ({ ...x, [j.id]: true })); return; }
    setJobs((s) => s.filter((i) => i.id !== j.id));
    store.removeAdminJob(j.id);
  };

  const assignedCount = (jobId) => assignments.filter((a) => a.jobId === jobId).length;

  const save = () => {
    if (!form.title || !form.company) { toast('Title and company are required.', 'warning'); return; }
    if (modal === 'add') {
      const newJob = { ...form, id: 'J-' + Date.now(), match: 0, discovered: new Date().toISOString().slice(0, 10), status: 'New Match', skills: [], adminStatus: 'Approved' };
      setJobs((s) => [newJob, ...s]);
      store.addJob(newJob);
      toast('Job added — now visible to candidates.', 'success');
    } else {
      setJobs((s) => s.map((j) => j.id === modal.id ? { ...j, ...form } : j));
      toast('Job updated.', 'success');
    }
    setModal(null);
  };

  return (
    <div>
      <PageHeader title="Job Management" subtitle={`Review discovered jobs, add listings, approve or reject. ${feedInfo}.`}
        actions={<button className="jh-btn jh-btn-primary jh-btn-sm" onClick={() => { setForm(emptyJob); setModal('add'); }}><Plus size={15} /> Add Job</button>} />
      <Card>
        <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
          <div className="jh-input-icon" style={{ flex: '1 1 240px' }}>
            <Search size={15} /><input className="jh-input" placeholder="Search jobs…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          </div>
          <select className="jh-select" style={{ width: 'auto' }} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            {['All', 'Discovered', 'Approved', 'Rejected', 'Matched'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <DataTable
          columns={[
            { key: 'title', label: 'Job', render: (r) => <div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.title}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{r.company} · {r.location}</div></div> },
            { key: 'type', label: 'Type' },
            { key: 'level', label: 'Level' },
            { key: 'salary', label: 'Salary' },
            { key: 'source', label: 'Source', render: (r) => <span className="jh-chip">{r.source || 'Manual'}</span> },
            { key: 'adminStatus', label: 'Status', render: (r) => <Badge status={r.adminStatus} /> },
            { key: 'actions', label: 'Actions', render: (r) => {
              const remote = isRemoteJob(r);
              return (
              <div className="d-flex gap-1">
                <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="View" onClick={() => setView(r)}><Eye size={13} /></button>
                {r.adminStatus === 'Discovered' && <>
                  <button className="jh-icon-btn" style={{ width: 30, height: 30, color: 'var(--jh-green)' }} title="Approve" onClick={() => setAdmin(r, 'Approved')}><CheckCircle2 size={13} /></button>
                  <button className="jh-icon-btn" style={{ width: 30, height: 30, color: 'var(--jh-red)' }} title="Reject" onClick={() => setAdmin(r, 'Rejected')}><XCircle size={13} /></button>
                </>}
                {!remote && r.adminStatus !== 'Discovered' && <button className="jh-icon-btn" style={{ width: 30, height: 30, color: 'var(--jh-red)' }} title="Delete" onClick={() => setConfirmDel(r)}><Trash2 size={13} /></button>}
                <button className="jh-icon-btn" style={{ width: 30, height: 30, color: 'var(--jh-blue)' }} title="Assign to candidate" onClick={() => { setAssignTarget(r); setAssignUserId(''); }}><UserPlus size={13} /></button>
                {!remote && <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="Edit" onClick={() => { setForm({ ...emptyJob, ...r }); setModal(r); }}><Pencil size={13} /></button>}
              </div>
              );
            }},
          ]}
          rows={rows}
        />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </Card>

      {/* Assign to candidate modal */}
      <Modal open={!!assignTarget} onClose={() => setAssignTarget(null)} title={`Assign — ${assignTarget?.title}`}
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setAssignTarget(null)}>Cancel</button>
          <button className="jh-btn jh-btn-primary" disabled={!assignUserId} onClick={() => {
            const u = DEMO_USERS.find((x) => x.id === assignUserId);
            store.assignJob(assignTarget, u);
            toast(`"${assignTarget.title}" assigned to ${u.name}. They'll see it under Find Jobs.`, 'success');
            setAssignTarget(null);
          }}><UserPlus size={15} /> Assign Job</button></>}>
        <p style={{ fontSize: '.86rem', color: 'var(--jh-text-2)' }}>Pick the candidate this opportunity is for. Assigned jobs appear at the top of their Find Jobs page.</p>
        <Field label="Candidate" required>
          <select className="jh-select" value={assignUserId} onChange={(e) => setAssignUserId(e.target.value)}>
            <option value="">Select a user…</option>
            {DEMO_USERS.map((u) => <option key={u.id} value={u.id}>{u.name} — {u.email} ({u.plan})</option>)}
          </select>
        </Field>
        {assignTarget && (
          <div className="jh-card" style={{ padding: '.9rem', background: 'var(--jh-surface-2)', fontSize: '.84rem' }}>
            <b style={{ color: 'var(--jh-navy)' }}>{assignTarget.title}</b> · {assignTarget.company} · {assignTarget.location}
            {assignedCount(assignTarget.id) > 0 && <div className="jh-muted" style={{ fontSize: '.76rem', marginTop: '.3rem' }}>Already assigned to {assignedCount(assignTarget.id)} candidate(s).</div>}
          </div>
        )}
      </Modal>

      {/* Add/Edit modal */}
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === 'add' ? 'Add job' : `Edit — ${form.title}`} size="lg"
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setModal(null)}>Cancel</button><button className="jh-btn jh-btn-primary" onClick={save}>Save Job</button></>}>
        <div className="row g-3">
          <div className="col-sm-8"><Field label="Job Title" required><input className="jh-input" value={form.title} onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))} /></Field></div>
          <div className="col-sm-4"><Field label="Company" required><input className="jh-input" value={form.company} onChange={(e) => setForm((s) => ({ ...s, company: e.target.value }))} /></Field></div>
          <div className="col-sm-4"><Field label="Location"><input className="jh-input" value={form.location} onChange={(e) => setForm((s) => ({ ...s, location: e.target.value }))} /></Field></div>
          <div className="col-sm-4"><Field label="Employment Type"><select className="jh-select" value={form.type} onChange={(e) => setForm((s) => ({ ...s, type: e.target.value }))}>{['Remote', 'Hybrid', 'On-site'].map((t) => <option key={t}>{t}</option>)}</select></Field></div>
          <div className="col-sm-4"><Field label="Experience Level"><select className="jh-select" value={form.level} onChange={(e) => setForm((s) => ({ ...s, level: e.target.value }))}>{['Entry', 'Mid', 'Senior'].map((t) => <option key={t}>{t}</option>)}</select></Field></div>
          <div className="col-sm-6"><Field label="Salary range"><input className="jh-input" value={form.salary} onChange={(e) => setForm((s) => ({ ...s, salary: e.target.value }))} placeholder="₦150,000 – ₦200,000" /></Field></div>
          <div className="col-sm-6"><Field label="Source"><select className="jh-select" value={form.source || 'Manual'} onChange={(e) => setForm((s) => ({ ...s, source: e.target.value }))}>{JOB_SOURCES.map((s) => <option key={s}>{s}</option>)}</select></Field></div>
          <div className="col-12"><Field label="Description"><textarea className="jh-textarea" rows={3} value={form.desc} onChange={(e) => setForm((s) => ({ ...s, desc: e.target.value }))} /></Field></div>
          <div className="col-12"><Field label="Requirements"><textarea className="jh-textarea" rows={2} value={form.req} onChange={(e) => setForm((s) => ({ ...s, req: e.target.value }))} /></Field></div>
          <div className="col-sm-6"><Field label="Application URL"><input className="jh-input" value={form.url} onChange={(e) => setForm((s) => ({ ...s, url: e.target.value }))} placeholder="https://…" /></Field></div>
          <div className="col-sm-6"><Field label="Closing date"><input type="date" className="jh-input" value={form.closing} onChange={(e) => setForm((s) => ({ ...s, closing: e.target.value }))} /></Field></div>
        </div>
      </Modal>

      {/* View modal */}
      <Modal open={!!view} onClose={() => setView(null)} title={view?.title} size="lg"
        footer={<button className="jh-btn jh-btn-ghost" onClick={() => setView(null)}>Close</button>}>
        {view && (
          <>
            <div className="d-flex gap-2 mb-3"><Badge status={view.adminStatus} /><span className="jh-chip">{view.company}</span><span className="jh-chip">{view.location}</span></div>
            <p style={{ fontSize: '.88rem', color: 'var(--jh-text-2)' }}>{view.desc}</p>
            <h4 style={{ fontSize: '.9rem' }}>Requirements</h4>
            <p style={{ fontSize: '.85rem', color: 'var(--jh-muted)' }}>{view.req}</p>
            <div className="mt-3"><b style={{ fontSize: '.85rem' }}>Matching candidates</b>
              <div className="mt-2">{AGENT_MATCHES.slice(0, 3).map((m) => (
                <div key={m.candidate} className="jh-file-row" style={{ marginBottom: '.4rem' }}>
                  <Avatar name={m.candidate} size={28} />
                  <span style={{ fontSize: '.82rem', flex: 1 }}>{m.candidate} — {m.job.split('—')[0].trim()}</span>
                  <span className="jh-match-badge" style={{ margin: 0 }}>{m.score}%</span>
                </div>
              ))}</div>
            </div>
          </>
        )}
      </Modal>

      <ConfirmDialog open={!!confirmDel} onClose={() => setConfirmDel(null)} onConfirm={() => { removeJob(confirmDel); toast('Job deleted.', 'info'); }} danger
        title="Delete job" text={`Delete "${confirmDel?.title}" at ${confirmDel?.company}? This cannot be undone.`} confirmLabel="Delete" />
    </div>
  );
}

/* ---------------- AI Job Matches ---------------- */
export function JobMatchesPage() {
  const toast = useToast();
  const [rows, setRows] = useState(AGENT_MATCHES);
  const setStatus = (r, status) => { setRows((s) => s.map((x) => x === r ? { ...x, status } : x)); toast(`Match ${status.toLowerCase()}.`, 'success'); };
  return (
    <div>
      <PageHeader title="AI Job Matches" subtitle="Candidate–job pairings proposed by the agent, awaiting review." />
      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3"><StatCard icon={Icon} label="Pending Review" value={rows.filter((r) => r.status === 'Pending').length} tone="amber" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={CheckCircle2} label="Approved" value={rows.filter((r) => r.status === 'Approved').length} tone="green" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={XCircle} label="Rejected" value={rows.filter((r) => r.status === 'Rejected').length} tone="red" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={Search} label="Avg Score" value={`${Math.round(rows.reduce((s, r) => s + r.score, 0) / rows.length)}%`} tone="blue" /></div>
      </div>
      <Card>
        <DataTable
          columns={[
            { key: 'candidate', label: 'Candidate', render: (r) => <div className="d-flex align-items-center gap-2"><Avatar name={r.candidate} size={30} /><b style={{ fontSize: '.83rem' }}>{r.candidate}</b></div> },
            { key: 'job', label: 'Job', render: (r) => <span style={{ fontSize: '.83rem' }}>{r.job}</span> },
            { key: 'score', label: 'Score', render: (r) => <span className="jh-match-badge" style={{ margin: 0 }}>{r.score}%</span> },
            { key: 'skills', label: 'Skills' },
            { key: 'exp', label: 'Experience' },
            { key: 'loc', label: 'Location' },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'actions', label: 'Actions', render: (r) => (
              <div className="d-flex gap-1">
                {r.status === 'Pending' && <>
                  <button className="jh-btn jh-btn-success jh-btn-sm" onClick={() => setStatus(r, 'Approved')}>Approve</button>
                  <button className="jh-btn jh-btn-danger jh-btn-sm" onClick={() => setStatus(r, 'Rejected')}>Reject</button>
                </>}
              </div>
            )},
          ]}
          rows={rows}
        />
      </Card>
    </div>
  );
}

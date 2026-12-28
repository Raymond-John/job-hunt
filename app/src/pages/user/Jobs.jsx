import React, { useEffect, useMemo, useState } from 'react';
import { MapPin, Briefcase, Search, Sparkles } from 'lucide-react';
import { JOBS as CURATED_JOBS, JOB_CATEGORIES, JOB_TYPES, JOB_LEVELS, CURRENT_USER } from '../../data/index.js';
import { store } from '../../store.js';
import { PageHeader, Card, Badge, Modal, Field, Icon, Note, useToast, EmptyState } from '../../components/ui.jsx';

function JobCard({ job, onOpen, assigned }) {
  return (
    <Card hover className="jh-job-card" style={{ cursor: 'pointer' }} onClick={() => onOpen(job)}>
      <div className="jh-job-head">
        <span className="jh-company-logo" style={{ background: `hsl(${(job.company.length * 47) % 360} 45% 38%)` }}>
          {job.company.split(' ').map((w) => w[0]).slice(0, 2).join('')}
        </span>
        <div className="min-w-0">
          <b style={{ fontSize: '.95rem', color: 'var(--jh-navy)', display: 'block' }}>{job.title}</b>
          <small className="jh-muted">{job.company} · {job.category}</small>
        </div>
        <span className="jh-match-badge">{job.match}%</span>
      </div>
      <p style={{ fontSize: '.84rem', color: 'var(--jh-text-2)', margin: '0 0 .8rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{job.desc}</p>
      <div className="jh-job-meta">
        <span><MapPin size={13} /> {job.location}</span>
        <span><Briefcase size={13} /> {job.type}</span>
        <span>{job.level}</span>
        {assigned && <Badge status="Approved for Application" />}
        {!assigned && <Badge status={job.status} />}
      </div>
      <div className="jh-muted" style={{ fontSize: '.74rem', marginTop: '.7rem', display: 'flex', justifyContent: 'space-between' }}>
        <span>Discovered {job.discovered}</span>
        {job.source && <span className="jh-chip" style={{ fontSize: '.68rem', padding: '.15rem .5rem' }}>{job.source}</span>}
      </div>
    </Card>
  );
}

function JobDetail({ job, onClose }) {
  return (
    <Modal open onClose={onClose} title={job.title} size="lg"
      footer={<>
        <button className="jh-btn jh-btn-ghost" onClick={onClose}>Close</button>
        {job.url?.startsWith('http') && <a className="jh-btn jh-btn-outline" href={job.url} target="_blank" rel="noreferrer">Original posting</a>}
        <button className="jh-btn jh-btn-primary" onClick={() => { onClose(); }}><Sparkles size={15} /> Request Application</button>
      </>}>
      {job.source && <div className="jh-muted" style={{ fontSize: '.76rem', marginBottom: '.8rem' }}>Source: <b>{job.source}</b>{job.remote ? ' · Remote-friendly' : ''}</div>}
      <div className="d-flex align-items-center gap-3 mb-3">
        <span className="jh-company-logo" style={{ background: `hsl(${(job.company.length * 47) % 360} 45% 38%)`, width: 52, height: 52, fontSize: '1rem' }}>
          {job.company.split(' ').map((w) => w[0]).slice(0, 2).join('')}
        </span>
        <div>
          <b style={{ fontSize: '1.1rem', color: 'var(--jh-navy)' }}>{job.company}</b>
          <div className="jh-job-meta" style={{ marginTop: '.2rem' }}>
            <span><MapPin size={13} /> {job.location}</span><span>{job.type}</span><span>{job.salary}</span>
          </div>
        </div>
        <span className="jh-match-badge" style={{ marginLeft: 'auto', fontSize: '.85rem', padding: '.35rem .8rem' }}>{job.match}% match</span>
      </div>
      <div className="row g-2 mb-3">
        <div className="col-12"><Badge status={job.status} /></div>
      </div>
      <h4 style={{ fontSize: '.95rem', marginBottom: '.4rem' }}>About the role</h4>
      <p style={{ fontSize: '.88rem', color: 'var(--jh-text-2)' }}>{job.desc}</p>
      <h4 style={{ fontSize: '.95rem', margin: '1rem 0 .4rem' }}>Requirements</h4>
      <p style={{ fontSize: '.88rem', color: 'var(--jh-text-2)' }}>{job.req}</p>
      <h4 style={{ fontSize: '.95rem', margin: '1rem 0 .5rem' }}>Skills</h4>
      <div className="d-flex flex-wrap gap-2 mb-3">{job.skills.map((s) => <span key={s} className="jh-chip">{s}</span>)}</div>
      <div className="row" style={{ fontSize: '.84rem' }}>
        <div className="col-6"><span className="jh-muted">Experience</span><br /><b style={{ color: 'var(--jh-navy)' }}>{job.level}</b></div>
        <div className="col-6"><span className="jh-muted">Closing date</span><br /><b style={{ color: 'var(--jh-navy)' }}>{job.closing}</b></div>
      </div>
      <Note tone="amber" >Our team prepares and submits applications on your behalf after admin review — requesting here notifies the team; it does not submit anything automatically.</Note>
    </Modal>
  );
}

export default function Jobs() {
  const toast = useToast();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [type, setType] = useState('All');
  const [level, setLevel] = useState('All');
  const [loc, setLoc] = useState('All');
  const [assignedOnly, setAssignedOnly] = useState(false);
  const [selected, setSelected] = useState(null);

  /* This page shows only admin-curated opportunities: jobs the admin
     assigned to this user, jobs the admin added manually, and the
     platform's curated listings. Live job-board feeds live in the
     admin dashboard only. */
  const [adminJobs, setAdminJobs] = useState(() => store.get().adminJobs);
  const [assignments, setAssignments] = useState(() => store.assignmentsFor(CURRENT_USER.id));

  useEffect(() => store.subscribe(() => {
    setAdminJobs(store.get().adminJobs);
    setAssignments(store.assignmentsFor(CURRENT_USER.id));
  }), []);

  const assignedIds = useMemo(() => new Set(assignments.map((a) => a.jobId)), [assignments]);

  const allJobs = useMemo(() => {
    const base = [...adminJobs, ...CURATED_JOBS];
    const seen = new Set(base.map((j) => j.id));
    const snaps = assignments.map((a) => a.job).filter((jb) => jb && !seen.has(jb.id));
    return [...snaps, ...base];
  }, [adminJobs, assignments]);

  const locations = useMemo(() => ['All', ...new Set(allJobs.map((j) => j.location).filter(Boolean))], [allJobs]);
  const filtered = useMemo(() => allJobs.filter((j) =>
    (!assignedOnly || assignedIds.has(j.id)) &&
    (cat === 'All' || j.category === cat) &&
    (type === 'All' || j.type === type) &&
    (level === 'All' || j.level === level) &&
    (loc === 'All' || j.location === loc) &&
    (q === '' || `${j.title} ${j.company} ${j.skills.join(' ')}`.toLowerCase().includes(q.toLowerCase()))
  ).sort((a, b) => (assignedIds.has(b.id) ? 1 : 0) - (assignedIds.has(a.id) ? 1 : 0) || b.match - a.match), [allJobs, q, cat, type, level, loc, assignedOnly, assignedIds]);

  return (
    <div>
      <PageHeader title="Find Jobs" subtitle={`${filtered.length} opportunities matched and assigned by our team`} />

      {/* Filters */}
      <Card className="mb-4">
        <div className="jh-input-icon" style={{ marginBottom: '1rem' }}>
          <Search size={16} />
          <input className="jh-input" placeholder="Search title, company or skills…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="row g-2">
          <div className="col-6 col-md-3">
            <select className="jh-select" value={cat} onChange={(e) => setCat(e.target.value)}>
              {JOB_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <select className="jh-select" value={type} onChange={(e) => setType(e.target.value)}>
              {JOB_TYPES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <select className="jh-select" value={level} onChange={(e) => setLevel(e.target.value)}>
              {JOB_LEVELS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <select className="jh-select" value={loc} onChange={(e) => setLoc(e.target.value)}>
              {locations.map((c) => <option key={c}>{c === 'All' ? 'All Locations' : c}</option>)}
            </select>
          </div>
        </div>
        <div className="d-flex gap-2 mt-3 align-items-center">
          <button className={`jh-btn jh-btn-sm ${assignedOnly ? 'jh-btn-primary' : 'jh-btn-outline'}`} onClick={() => setAssignedOnly((v) => !v)}>
            <Sparkles size={14} /> Assigned to me {assignments.length > 0 && `(${assignments.length})`}
          </button>
          {assignments.length > 0 && (
            <span className="jh-muted" style={{ fontSize: '.78rem' }}>Our team picked these specifically for your profile.</span>
          )}
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card><EmptyState title="No jobs match your filters" text="Try broadening your search or updating your profile preferences." /></Card>
      ) : (
        <div className="jh-jobs-grid">
          {filtered.map((j) => <JobCard key={j.id} job={j} onOpen={setSelected} assigned={assignedIds.has(j.id)} />)}
        </div>
      )}

      {selected && <JobDetail job={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { MapPin, Briefcase, Search, Filter, ArrowRight, Sparkles } from 'lucide-react';
import { JOBS, JOB_CATEGORIES, JOB_TYPES, JOB_LEVELS } from '../../data/index.js';
import { PageHeader, Card, Badge, Modal, Field, Icon, Note, useToast } from '../../components/ui.jsx';

function JobCard({ job, onOpen }) {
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
        <Badge status={job.status} />
      </div>
      <div className="jh-muted" style={{ fontSize: '.74rem', marginTop: '.7rem' }}>Discovered {job.discovered}</div>
    </Card>
  );
}

function JobDetail({ job, onClose }) {
  return (
    <Modal open onClose={onClose} title={job.title} size="lg"
      footer={<>
        <button className="jh-btn jh-btn-ghost" onClick={onClose}>Close</button>
        <button className="jh-btn jh-btn-primary" onClick={() => { onClose(); }}><Sparkles size={15} /> Request Application</button>
      </>}>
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
  const [selected, setSelected] = useState(null);

  const locations = useMemo(() => ['All', ...new Set(JOBS.map((j) => j.location))], []);
  const filtered = useMemo(() => JOBS.filter((j) =>
    (cat === 'All' || j.category === cat) &&
    (type === 'All' || j.type === type) &&
    (level === 'All' || j.level === level) &&
    (loc === 'All' || j.location === loc) &&
    (q === '' || `${j.title} ${j.company} ${j.skills.join(' ')}`.toLowerCase().includes(q.toLowerCase()))
  ).sort((a, b) => b.match - a.match), [q, cat, type, level, loc]);

  return (
    <div>
      <PageHeader title="Find Jobs" subtitle={`${filtered.length} opportunities matched to your profile`} />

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
      </Card>

      {filtered.length === 0 ? (
        <Card><div className="jh-empty"><Icon name="search" size={30} /><b>No jobs match your filters</b><p>Try broadening your search or updating your profile preferences.</p></div></Card>
      ) : (
        <div className="jh-jobs-grid">
          {filtered.map((j) => <JobCard key={j.id} job={j} onOpen={setSelected} />)}
        </div>
      )}

      {selected && <JobDetail job={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

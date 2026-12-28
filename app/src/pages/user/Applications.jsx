import React, { useMemo, useState } from 'react';
import { APPLICATIONS } from '../../data/index.js';
import { PageHeader, Card, StatCard, Badge, DataTable, Modal, Timeline, FilterBar, Icon } from '../../components/ui.jsx';
import { Send, Clock, CheckCircle2, Mail, CalendarCheck } from 'lucide-react';

const STATUS_FILTERS = ['All', 'Matched', 'Pending Review', 'Approved', 'Submitted', 'Under Review', 'Interview Invitation Received', 'Rejected', 'Completed'];

export default function Applications() {
  const [status, setStatus] = useState('All');
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(null);

  const counts = useMemo(() => ({
    total: APPLICATIONS.length,
    pending: APPLICATIONS.filter((a) => ['Matched', 'Pending Review', 'Approved'].includes(a.status)).length,
    submitted: APPLICATIONS.filter((a) => ['Submitted', 'Under Review', 'Completed'].includes(a.status)).length,
    responses: APPLICATIONS.filter((a) => ['Rejected', 'Interview Invitation Received', 'Completed'].includes(a.status)).length,
    interviews: APPLICATIONS.filter((a) => a.status === 'Interview Invitation Received').length,
  }), []);

  const rows = useMemo(() => APPLICATIONS.filter((a) =>
    (status === 'All' || a.status === status) &&
    (q === '' || `${a.title} ${a.company}`.toLowerCase().includes(q.toLowerCase()))
  ), [status, q]);

  return (
    <div>
      <PageHeader title="My Applications" subtitle="Track every application our team prepares and submits for you." />

      <div className="row g-3 mb-4">
        <div className="col-6 col-xl"><StatCard icon={Send} label="Total" value={counts.total} tone="blue" /></div>
        <div className="col-6 col-xl"><StatCard icon={Clock} label="Pending" value={counts.pending} tone="amber" /></div>
        <div className="col-6 col-xl"><StatCard icon={CheckCircle2} label="Submitted" value={counts.submitted} tone="cyan" /></div>
        <div className="col-6 col-xl"><StatCard icon={Mail} label="Responses" value={counts.responses} tone="violet" /></div>
        <div className="col-6 col-xl"><StatCard icon={CalendarCheck} label="Interviews" value={counts.interviews} tone="green" /></div>
      </div>

      <Card>
        <FilterBar>
          <div className="jh-input-icon" style={{ flex: '1 1 240px' }}>
            <Icon name="search" size={15} />
            <input className="jh-input" placeholder="Search applications…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <select className="jh-select" style={{ width: 'auto' }} value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUS_FILTERS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </FilterBar>
        <DataTable
          columns={[
            { key: 'title', label: 'Job Title', render: (r) => <div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.title}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{r.company}</div></div> },
            { key: 'location', label: 'Location' },
            { key: 'applied', label: 'Applied' },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'updated', label: 'Updated' },
            { key: 'view', label: '', render: () => <button className="jh-btn jh-btn-ghost jh-btn-sm">View Details</button> },
          ]}
          rows={rows}
          onRowClick={setSelected}
          rowKey={(r) => r.id}
        />
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title} size="lg"
        footer={<button className="jh-btn jh-btn-ghost" onClick={() => setSelected(null)}>Close</button>}>
        {selected && (
          <>
            <div className="d-flex flex-wrap gap-2 mb-3">
              <Badge status={selected.status} />
              <span className="jh-chip">{selected.company}</span>
              <span className="jh-chip">{selected.location}</span>
            </div>
            <div className="row g-2 mb-3" style={{ fontSize: '.85rem' }}>
              <div className="col-6"><span className="jh-muted">Applied</span><br /><b style={{ color: 'var(--jh-navy)' }}>{selected.applied}</b></div>
              <div className="col-6"><span className="jh-muted">Last updated</span><br /><b style={{ color: 'var(--jh-navy)' }}>{selected.updated}</b></div>
              <div className="col-6"><span className="jh-muted">Salary</span><br /><b style={{ color: 'var(--jh-navy)' }}>{selected.salary}</b></div>
              <div className="col-6"><span className="jh-muted">Type</span><br /><b style={{ color: 'var(--jh-navy)' }}>{selected.type}</b></div>
            </div>
            <h4 style={{ fontSize: '.95rem', marginBottom: '.8rem' }}>Application timeline</h4>
            <Timeline steps={selected.timeline} />
            <div className="jh-note blue mt-3"><Icon name="info" size={16} /> Applications are prepared by our team and submitted through permitted channels after admin approval. Statuses here reflect verified events only.</div>
          </>
        )}
      </Modal>
    </div>
  );
}

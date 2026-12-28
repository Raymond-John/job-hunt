import React, { useMemo, useState } from 'react';
import { APPLICATIONS, INTERVIEWS, DEMO_USERS } from '../../data/index.js';
import { PageHeader, Card, CardTitle, DataTable, Badge, Modal, Timeline, DetailList, Field, Pagination, ConfirmDialog, useToast, Icon, StatCard, Note } from '../../components/ui.jsx';
import { Search, Eye, CheckCircle2, Send, CalendarCheck, Video, AlertTriangle } from 'lucide-react';

/* ---------------- Applications (admin) ---------------- */
const ADMIN_APPS = APPLICATIONS.map((a) => ({ ...a, candidate: 'Amara Nwosu', userId: 'U-1001', docs: ['CV — Amara_Nwosu_CV.pdf', 'Cover letter draft', 'Profile snapshot'] }));

export function AdminApplicationsPage() {
  const toast = useToast();
  const [status, setStatus] = useState('All');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [confirm, setConfirm] = useState(null); // {app, action}
  const perPage = 6;

  const filtered = useMemo(() => ADMIN_APPS.filter((a) =>
    (status === 'All' || a.status === status) &&
    (q === '' || `${a.title} ${a.company} ${a.candidate}`.toLowerCase().includes(q.toLowerCase()))
  ), [status, q]);
  const pages = Math.ceil(filtered.length / perPage);
  const rows = filtered.slice((page - 1) * perPage, page * perPage);

  const advance = (a, action) => {
    setConfirm({ app: a, action });
  };
  const doAdvance = () => {
    const { app, action } = confirm;
    const map = { approve: 'Approved', submit: 'Submitted', reject: 'Rejected' };
    toast(`Application ${map[action].toLowerCase()} — recorded as a verified admin action.`, 'success');
  };

  return (
    <div>
      <PageHeader title="Application Management" subtitle="Review prepared applications and record verified submissions." />
      <Card>
        <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
          <div className="jh-input-icon" style={{ flex: '1 1 240px' }}>
            <Search size={15} /><input className="jh-input" placeholder="Search applications…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          </div>
          <select className="jh-select" style={{ width: 'auto' }} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            {['All', 'Matched', 'Pending Review', 'Approved', 'Submitted', 'Under Review', 'Interview Invitation Received', 'Rejected', 'Completed'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <DataTable
          columns={[
            { key: 'title', label: 'Job', render: (r) => <div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.title}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{r.company}</div></div> },
            { key: 'candidate', label: 'Candidate' },
            { key: 'applied', label: 'Date' },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'actions', label: 'Actions', render: (r) => (
              <div className="d-flex gap-1">
                <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="Review" onClick={() => setView(r)}><Eye size={13} /></button>
                {r.status === 'Pending Review' && <button className="jh-btn jh-btn-success jh-btn-sm" onClick={() => advance(r, 'approve')}>Approve</button>}
                {r.status === 'Approved' && <button className="jh-btn jh-btn-primary jh-btn-sm" onClick={() => advance(r, 'submit')}>Record Submission</button>}
                {['Matched', 'Pending Review', 'Approved'].includes(r.status) && <button className="jh-btn jh-btn-danger jh-btn-sm" onClick={() => advance(r, 'reject')}>Reject</button>}
              </div>
            )},
          ]}
          rows={rows}
        />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </Card>

      <Modal open={!!view} onClose={() => setView(null)} title={view?.title} size="lg"
        footer={<button className="jh-btn jh-btn-ghost" onClick={() => setView(null)}>Close</button>}>
        {view && (
          <>
            <DetailList items={[['Candidate', view.candidate], ['Company', view.company], ['Location', view.location], ['Applied', view.applied], ['Last updated', view.updated], ['Status', view.status]]} />
            <hr className="jh-divider" />
            <h4 style={{ fontSize: '.9rem', marginBottom: '.6rem' }}>Application documents</h4>
            {view.docs.map((d) => <div key={d} className="jh-file-row" style={{ marginBottom: '.4rem' }}><FileTextMini />{d}</div>)}
            <h4 style={{ fontSize: '.9rem', margin: '1rem 0 .6rem' }}>Timeline</h4>
            <Timeline steps={view.timeline} />
          </>
        )}
      </Modal>

      <ConfirmDialog open={!!confirm} onClose={() => setConfirm(null)} onConfirm={doAdvance}
        danger={confirm?.action === 'reject'}
        title={{ approve: 'Approve application', submit: 'Record submission', reject: 'Reject application' }[confirm?.action]}
        text={confirm?.action === 'submit'
          ? `Confirm you have actually submitted "${confirm?.app.title}" to ${confirm?.app.company} through an official channel? This marks the application as Submitted.`
          : `Mark "${confirm?.app.title}" application as ${confirm?.action === 'approve' ? 'approved for submission' : 'rejected'}?`}
        confirmLabel="Confirm" />
    </div>
  );
}
function FileTextMini() { return <Icon name="file-text" size={15} style={{ color: 'var(--jh-blue)', marginRight: '.5rem' }} />; }

/* ---------------- Interviews (admin) */
export function AdminInterviewsPage() {
  const toast = useToast();
  const [rows, setRows] = useState(INTERVIEWS.map((i) => ({ ...i, candidate: 'Amara Nwosu' })));
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({});
  const [confirmVerify, setConfirmVerify] = useState(null);
  const [confirmComplete, setConfirmComplete] = useState(null);

  const verify = () => {
    setRows((s) => s.map((i) => i.id === confirmVerify.id ? { ...i, status: 'Confirmed', counted: true, date: form.date || i.date, time: form.time || i.time, link: form.link || i.link } : i));
    toast('Interview verified — now counts toward the user\'s allowance.', 'success');
    setConfirmVerify(null);
  };
  const complete = () => {
    setRows((s) => s.map((i) => i.id === confirmComplete.id ? { ...i, status: 'Completed' } : i));
    toast('Interview marked completed.', 'success');
    setConfirmComplete(null);
  };

  return (
    <div>
      <PageHeader title="Interview Management" subtitle="Verify employer invitations before they count toward allowances." />
      <Note tone="amber"><AlertTriangle size={16} /> Verification is required: an interview only counts against a user's plan after an admin confirms it with the employer.</Note>
      <Card className="mt-3">
        <DataTable
          columns={[
            { key: 'job', label: 'Position', render: (r) => <div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.job}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{r.company} · {r.candidate}</div></div> },
            { key: 'date', label: 'Date', render: (r) => r.date || '—' },
            { key: 'time', label: 'Time', render: (r) => r.time || '—' },
            { key: 'type', label: 'Type' },
            { key: 'counted', label: 'Counts?', render: (r) => r.counted ? <Badge status="Confirmed" /> : <Badge status="Pending Verification" /> },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'actions', label: 'Actions', render: (r) => (
              <div className="d-flex gap-1">
                {r.status === 'Pending Verification' && <button className="jh-btn jh-btn-success jh-btn-sm" onClick={() => { setForm({ date: r.date, time: r.time, link: r.link }); setConfirmVerify(r); }}>Verify</button>}
                {r.status === 'Confirmed' && <button className="jh-btn jh-btn-primary jh-btn-sm" onClick={() => setConfirmComplete(r)}>Mark Completed</button>}
                <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="Edit details" onClick={() => { setForm({ date: r.date, time: r.time, link: r.link }); setEdit(r); }}><Icon name="pencil" size={13} /></button>
              </div>
            )},
          ]}
          rows={rows}
        />
      </Card>

      {/* Verify modal */}
      <Modal open={!!confirmVerify} onClose={() => setConfirmVerify(null)} title="Verify employer invitation"
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setConfirmVerify(null)}>Cancel</button><button className="jh-btn jh-btn-success" onClick={verify}><CheckCircle2 size={15} /> Verify &amp; Count</button></>}>
        <p style={{ fontSize: '.88rem', color: 'var(--jh-text-2)' }}>Confirm you have verified this invitation directly with {confirmVerify?.company}. Once verified, it counts toward {confirmVerify?.candidate}'s interview allowance.</p>
        <div className="row g-3">
          <div className="col-sm-6"><Field label="Interview date"><input type="date" className="jh-input" value={form.date} onChange={(e) => setForm((s) => ({ ...s, date: e.target.value }))} /></Field></div>
          <div className="col-sm-6"><Field label="Time"><input className="jh-input" value={form.time} onChange={(e) => setForm((s) => ({ ...s, time: e.target.value }))} placeholder="10:00 AM WAT" /></Field></div>
          <div className="col-12"><Field label="Meeting link"><input className="jh-input" value={form.link} onChange={(e) => setForm((s) => ({ ...s, link: e.target.value }))} placeholder="https://meet…" /></Field></div>
        </div>
      </Modal>

      {/* Edit modal */}
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Edit interview details"
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setEdit(null)}>Cancel</button><button className="jh-btn jh-btn-primary" onClick={() => { setRows((s) => s.map((i) => i.id === edit.id ? { ...i, ...form } : i)); toast('Interview updated.', 'success'); setEdit(null); }}>Save</button></>}>
        <div className="row g-3">
          <div className="col-sm-6"><Field label="Date"><input type="date" className="jh-input" value={form.date} onChange={(e) => setForm((s) => ({ ...s, date: e.target.value }))} /></Field></div>
          <div className="col-sm-6"><Field label="Time"><input className="jh-input" value={form.time} onChange={(e) => setForm((s) => ({ ...s, time: e.target.value }))} /></Field></div>
          <div className="col-12"><Field label="Meeting link"><input className="jh-input" value={form.link} onChange={(e) => setForm((s) => ({ ...s, link: e.target.value }))} /></Field></div>
        </div>
      </Modal>

      <ConfirmDialog open={!!confirmComplete} onClose={() => setConfirmComplete(null)} onConfirm={complete}
        title="Mark interview completed" text={`Mark the ${confirmComplete?.job} interview at ${confirmComplete?.company} as completed?`} confirmLabel="Mark Completed" />
    </div>
  );
}

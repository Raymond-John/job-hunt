import React, { useMemo, useState } from 'react';
import { DEMO_USERS, PROFILE } from '../../data/index.js';
import { PageHeader, Card, DataTable, Badge, Avatar, Modal, DetailList, Field, Pagination, ConfirmDialog, useToast, Icon } from '../../components/ui.jsx';
import { Search, Pencil, Ban, CheckCircle2, Eye, FileText, Send } from 'lucide-react';

const PLANS = ['All', 'Basic', 'Advanced', 'Pro'];
const STATUSES = ['All', 'Active', 'Suspended', 'Inactive'];

export function UsersPage() {
  const toast = useToast();
  const [q, setQ] = useState('');
  const [plan, setPlan] = useState('All');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 6;
  const [view, setView] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null); // {user, action}

  const filtered = useMemo(() => DEMO_USERS.filter((u) =>
    (plan === 'All' || u.plan === plan) &&
    (status === 'All' || u.status === status) &&
    (q === '' || `${u.name} ${u.email} ${u.phone}`.toLowerCase().includes(q.toLowerCase()))
  ), [q, plan, status]);
  const pages = Math.ceil(filtered.length / perPage);
  const rows = filtered.slice((page - 1) * perPage, page * perPage);

  const act = (u, action) => {
    setConfirm({ user: u, action });
  };
  const doAct = () => {
    const { user, action } = confirm;
    const label = action === 'suspend' ? 'suspended' : 'activated';
    toast(`${user.name} ${label}.`, action === 'suspend' ? 'warning' : 'success');
  };

  return (
    <div>
      <PageHeader title="User Management" subtitle={`${DEMO_USERS.length} registered users`} />
      <Card>
        <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
          <div className="jh-input-icon" style={{ flex: '1 1 240px' }}>
            <Search size={15} /><input className="jh-input" placeholder="Search name, email or phone…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          </div>
          <select className="jh-select" style={{ width: 'auto' }} value={plan} onChange={(e) => { setPlan(e.target.value); setPage(1); }}>
            {PLANS.map((p) => <option key={p}>{p === 'All' ? 'All Plans' : p}</option>)}
          </select>
          <select className="jh-select" style={{ width: 'auto' }} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            {STATUSES.map((s) => <option key={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>
        <DataTable
          columns={[
            { key: 'name', label: 'Name', render: (r) => <div className="d-flex align-items-center gap-2"><Avatar name={r.name} size={32} /><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.name}</b></div> },
            { key: 'email', label: 'Email' },
            { key: 'phone', label: 'Phone' },
            { key: 'plan', label: 'Subscription', render: (r) => <span className="jh-chip">{r.plan}</span> },
            { key: 'interviews', label: 'Interviews' },
            { key: 'joined', label: 'Registered' },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'actions', label: 'Actions', render: (r) => (
              <div className="d-flex gap-1" onClick={(e) => e.stopPropagation()}>
                <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="View" onClick={() => setView(r)}><Eye size={13} /></button>
                <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="Edit" onClick={() => setEdit(r)}><Pencil size={13} /></button>
                {r.status === 'Suspended'
                  ? <button className="jh-icon-btn" style={{ width: 30, height: 30, color: 'var(--jh-green)' }} title="Activate" onClick={() => act(r, 'activate')}><CheckCircle2 size={13} /></button>
                  : <button className="jh-icon-btn" style={{ width: 30, height: 30, color: 'var(--jh-red)' }} title="Suspend" onClick={() => act(r, 'suspend')}><Ban size={13} /></button>}
              </div>
            )},
          ]}
          rows={rows}
        />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </Card>

      {/* View modal */}
      <Modal open={!!view} onClose={() => setView(null)} title={view?.name} size="lg"
        footer={<button className="jh-btn jh-btn-ghost" onClick={() => setView(null)}>Close</button>}>
        {view && (
          <>
            <DetailList items={[
              ['Email', view.email], ['Phone', view.phone], ['Plan', view.plan],
              ['Interviews secured', view.interviews], ['CV score', `${view.cvScore}%`],
              ['Registered', view.joined], ['Status', view.status],
            ]} />
            <hr className="jh-divider" />
            <h4 style={{ fontSize: '.9rem', marginBottom: '.8rem' }}>Documents on file</h4>
            {PROFILE.documents.map((d) => (
              <div key={d.id} className="jh-file-row" style={{ marginBottom: '.5rem' }}>
                <FileText size={15} style={{ color: 'var(--jh-blue)' }} />
                <span style={{ fontSize: '.83rem', flex: 1 }}>{d.name}</span>
                <span className="jh-muted" style={{ fontSize: '.74rem' }}>{d.type}</span>
              </div>
            ))}
            <div className="d-flex gap-2 mt-3">
              <button className="jh-btn jh-btn-outline jh-btn-sm" onClick={() => toast('Opening applications (demo).', 'info')}><Send size={13} /> View Applications</button>
            </div>
          </>
        )}
      </Modal>

      {/* Edit modal */}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={`Edit — ${edit?.name}`}
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setEdit(null)}>Cancel</button><button className="jh-btn jh-btn-primary" onClick={() => { toast('User updated.', 'success'); setEdit(null); }}>Save</button></>}>
        {edit && (
          <div className="row g-3">
            <div className="col-sm-6"><Field label="Full Name"><input className="jh-input" defaultValue={edit.name} /></Field></div>
            <div className="col-sm-6"><Field label="Phone"><input className="jh-input" defaultValue={edit.phone} /></Field></div>
            <div className="col-sm-6"><Field label="Plan"><select className="jh-select" defaultValue={edit.plan}>{PLANS.slice(1).map((p) => <option key={p}>{p}</option>)}</select></Field></div>
            <div className="col-sm-6"><Field label="Status"><select className="jh-select" defaultValue={edit.status}><option>Active</option><option>Suspended</option><option>Inactive</option></select></Field></div>
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!confirm} onClose={() => setConfirm(null)} onConfirm={doAct}
        danger={confirm?.action === 'suspend'}
        title={confirm?.action === 'suspend' ? 'Suspend user' : 'Activate user'}
        text={confirm?.action === 'suspend' ? `Suspend ${confirm?.user.name}? They will lose dashboard access immediately.` : `Reactivate ${confirm?.user.name}'s account?`}
        confirmLabel={confirm?.action === 'suspend' ? 'Suspend' : 'Activate'} />
    </div>
  );
}

/* ---------------- Referrers ---------------- */
const REFERRER_LIST = [
  { id: 'R-01', name: 'Amara Nwosu', email: 'amara.nwosu@example.com', code: 'AMARA-7F2K', referrals: 7, paying: 5, earnings: 3000, rate: 10, status: 'Active', joined: '2026-10-01' },
  { id: 'R-02', name: 'Kelechi Umeh', email: 'kelechi.um@example.com', code: 'KELECHI-2M9P', referrals: 12, paying: 8, earnings: 6400, rate: 10, status: 'Active', joined: '2026-09-12' },
  { id: 'R-03', name: 'Titi Adebayo', email: 'titi.adebayo@example.com', code: 'TITI-9Q4R', referrals: 4, paying: 2, earnings: 1500, rate: 10, status: 'Active', joined: '2026-11-20' },
  { id: 'R-04', name: 'Yusuf Abdullahi', email: 'yusuf.a@example.com', code: 'YUSUF-5T7W', referrals: 9, paying: 6, earnings: 4800, rate: 12, status: 'Suspended', joined: '2026-08-30' },
];

export function ReferrersPage() {
  const toast = useToast();
  const [rows, setRows] = useState(REFERRER_LIST);
  const [modal, setModal] = useState(null); // 'add' | referrer
  const [form, setForm] = useState({ name: '', email: '', rate: 10 });
  const [confirm, setConfirm] = useState(null);

  const genCode = (name) => name.trim().split(' ')[0].toUpperCase().slice(0, 6) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const save = () => {
    if (modal === 'add') {
      setRows((s) => [{ id: 'R-' + Date.now(), ...form, code: genCode(form.name), referrals: 0, paying: 0, earnings: 0, status: 'Active', joined: new Date().toISOString().slice(0, 10) }, ...s]);
      toast('Referrer created with a generated code.', 'success');
    } else {
      setRows((s) => s.map((r) => r.id === modal.id ? { ...r, ...form } : r));
      toast('Referrer updated.', 'success');
    }
    setModal(null);
  };
  const toggleStatus = (r) => {
    setRows((s) => s.map((x) => x.id === r.id ? { ...x, status: x.status === 'Active' ? 'Suspended' : 'Active' } : x));
    toast(`${r.name} ${r.status === 'Active' ? 'suspended' : 'activated'}.`, r.status === 'Active' ? 'warning' : 'success');
  };

  return (
    <div>
      <PageHeader title="Referrer Management" subtitle="Partners who earn commission for referrals."
        actions={<button className="jh-btn jh-btn-primary jh-btn-sm" onClick={() => { setForm({ name: '', email: '', rate: 10 }); setModal('add'); }}>+ New Referrer</button>} />
      <Card>
        <DataTable
          columns={[
            { key: 'name', label: 'Referrer', render: (r) => <div className="d-flex align-items-center gap-2"><Avatar name={r.name} size={32} /><div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.name}</b><div className="jh-muted" style={{ fontSize: '.72rem' }}>{r.email}</div></div></div> },
            { key: 'code', label: 'Code', render: (r) => <span className="jh-chip">{r.code}</span> },
            { key: 'referrals', label: 'Referrals' },
            { key: 'paying', label: 'Paying' },
            { key: 'earnings', label: 'Earnings', render: (r) => `₦${r.earnings.toLocaleString()}` },
            { key: 'rate', label: 'Rate', render: (r) => `${r.rate}%` },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'actions', label: '', render: (r) => (
              <div className="d-flex gap-1">
                <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="Edit" onClick={() => { setForm({ name: r.name, email: r.email, rate: r.rate }); setModal(r); }}><Pencil size={13} /></button>
                <button className="jh-btn jh-btn-ghost jh-btn-sm" onClick={() => toggleStatus(r)}>{r.status === 'Active' ? 'Suspend' : 'Activate'}</button>
              </div>
            )},
          ]}
          rows={rows}
        />
      </Card>

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === 'add' ? 'Create referrer' : `Edit — ${modal?.name}`}
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setModal(null)}>Cancel</button><button className="jh-btn jh-btn-primary" onClick={save}>Save</button></>}>
        <div className="row g-3">
          <div className="col-sm-6"><Field label="Full Name" required><input className="jh-input" value={form.name} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} /></Field></div>
          <div className="col-sm-6"><Field label="Email" required><input type="email" className="jh-input" value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} /></Field></div>
          <div className="col-sm-6"><Field label="Commission %" hint="Individual override of the platform default."><input type="number" min="0" max="50" className="jh-input" value={form.rate} onChange={(e) => setForm((s) => ({ ...s, rate: e.target.value }))} /></Field></div>
          {modal !== 'add' && <div className="col-sm-6"><Field label="Referral Code"><input className="jh-input" value={modal?.code || ''} disabled /><div className="jh-hint2">Codes are generated on creation and cannot be changed.</div></Field></div>}
        </div>
      </Modal>
    </div>
  );
}

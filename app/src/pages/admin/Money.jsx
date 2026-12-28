import React, { useMemo, useState } from 'react';
import { PLANS, PAYMENTS, DEMO_USERS } from '../../data/index.js';
import { PageHeader, Card, CardTitle, DataTable, Badge, StatCard, Modal, DetailList, Field, Pagination, ConfirmDialog, Switch, useToast, Icon, Progress } from '../../components/ui.jsx';
import { Banknote, CheckCircle2, Clock, XCircle, Search, Pencil } from 'lucide-react';

/* ---------------- Subscriptions ---------------- */
export function SubscriptionsPage() {
  const toast = useToast();
  const [plans, setPlans] = useState(PLANS.map((p) => ({ ...p, active: true })));
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({});

  const subscribers = DEMO_USERS.filter((u) => u.plan);
  const openEdit = (p) => { setForm({ ...p }); setEdit(p.id); };
  const save = () => {
    setPlans((s) => s.map((p) => p.id === edit ? { ...p, name: form.name, price: Number(form.price), interviews: Number(form.interviews), active: form.active } : p));
    toast('Plan updated.', 'success'); setEdit(null);
  };
  const toggle = (p) => { setPlans((s) => s.map((x) => x.id === p.id ? { ...x, active: !x.active } : x)); toast(`${p.name} ${p.active ? 'deactivated' : 'activated'}.`, 'info'); };

  return (
    <div>
      <PageHeader title="Subscription Plans" subtitle="Manage plans, pricing and interview limits." />
      <div className="jh-jobs-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {plans.map((p) => (
          <Card key={p.id} className="jh-plan" style={{ position: 'relative', opacity: p.active ? 1 : .55 }}>
            {!p.active && <span className="jh-plan-ribbon" style={{ background: 'var(--jh-red)' }}>Inactive</span>}
            <div className="d-flex justify-content-between align-items-start">
              <div><h3 style={{ fontSize: '1.05rem' }}>{p.name}</h3><div className="jh-muted" style={{ fontSize: '.8rem' }}>₦{p.price.toLocaleString()} · {p.interviews} interviews</div></div>
              <button className="jh-icon-btn" style={{ width: 32, height: 32 }} onClick={() => openEdit(p)}><Pencil size={14} /></button>
            </div>
            <div className="mt-3"><Switch checked={p.active} onChange={() => toggle(p)} label={p.active ? 'Active' : 'Deactivated'} /></div>
            <div className="jh-muted" style={{ fontSize: '.78rem', marginTop: '.8rem' }}>{subscribers.filter((u) => u.plan === p.name).length} subscribers</div>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        <CardTitle>Subscribers by plan</CardTitle>
        <DataTable
          columns={[
            { key: 'name', label: 'User', render: (r) => <div className="d-flex align-items-center gap-2"><b style={{ fontSize: '.85rem' }}>{r.name}</b></div> },
            { key: 'email', label: 'Email' },
            { key: 'plan', label: 'Plan', render: (r) => <span className="jh-chip">{r.plan}</span> },
            { key: 'interviews', label: 'Interviews' },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
          ]}
          rows={subscribers}
        />
      </Card>

      <Modal open={!!edit} onClose={() => setEdit(null)} title={`Edit — ${form.name} plan`}
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setEdit(null)}>Cancel</button><button className="jh-btn jh-btn-primary" onClick={save}>Save Plan</button></>}>
        <div className="row g-3">
          <div className="col-sm-6"><Field label="Plan name"><input className="jh-input" value={form.name || ''} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} /></Field></div>
          <div className="col-sm-6"><Field label="Price (₦)"><input type="number" className="jh-input" value={form.price || ''} onChange={(e) => setForm((s) => ({ ...s, price: e.target.value }))} /></Field></div>
          <div className="col-sm-6"><Field label="Interview limit"><input type="number" className="jh-input" value={form.interviews || ''} onChange={(e) => setForm((s) => ({ ...s, interviews: e.target.value }))} /></Field></div>
          <div className="col-sm-6"><Field label="Status"><Switch checked={!!form.active} onChange={(v) => setForm((s) => ({ ...s, active: v }))} label={form.active ? 'Active' : 'Inactive'} /></Field></div>
        </div>
      </Modal>
    </div>
  );
}

/* ---------------- Payments ---------------- */
export function PaymentsPage() {
  const [status, setStatus] = useState('All');
  const [q, setQ] = useState('');
  const [view, setView] = useState(null);
  const [page, setPage] = useState(1);
  const perPage = 7;
  const filtered = useMemo(() => PAYMENTS.filter((p) =>
    (status === 'All' || p.status === status) &&
    (q === '' || `${p.customer} ${p.ref} ${p.email}`.toLowerCase().includes(q.toLowerCase()))
  ), [status, q]);
  const pages = Math.ceil(filtered.length / perPage);
  const rows = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <PageHeader title="Payments" subtitle={`${PAYMENTS.length} transactions`} />
      <Card>
        <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
          <div className="jh-input-icon" style={{ flex: '1 1 240px' }}>
            <Search size={15} /><input className="jh-input" placeholder="Search customer or reference…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          </div>
          <select className="jh-select" style={{ width: 'auto' }} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            {['All', 'Successful', 'Failed', 'Processing'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <DataTable
          columns={[
            { key: 'ref', label: 'Reference', render: (r) => <b style={{ fontSize: '.78rem' }}>{r.ref}</b> },
            { key: 'customer', label: 'Customer', render: (r) => <div><b style={{ fontSize: '.83rem' }}>{r.customer}</b><div className="jh-muted" style={{ fontSize: '.72rem' }}>{r.email}</div></div> },
            { key: 'amount', label: 'Amount', render: (r) => `₦${r.amount.toLocaleString()}` },
            { key: 'method', label: 'Method' },
            { key: 'plan', label: 'Plan', render: (r) => <span className="jh-chip">{r.plan}</span> },
            { key: 'date', label: 'Date' },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
          ]}
          rows={rows}
          onRowClick={setView}
        />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </Card>
      <Modal open={!!view} onClose={() => setView(null)} title={`Payment ${view?.ref}`}>
        {view && <DetailList items={[['Customer', view.customer], ['Email', view.email], ['Amount', `₦${view.amount.toLocaleString()}`], ['Method', view.method], ['Plan', view.plan], ['Date', view.date], ['Status', view.status]]} />}
      </Modal>
    </div>
  );
}

/* ---------------- Commissions (admin) ---------------- */
const ADMIN_COMMISSIONS = [
  { id: 'CM-01', referrer: 'Amara Nwosu', user: 'Yusuf Abdullahi', amount: 7500, pct: 10, commission: 750, status: 'Pending', date: '2026-12-12' },
  { id: 'CM-02', referrer: 'Kelechi Umeh', user: 'Aisha Bello', amount: 2500, pct: 10, commission: 250, status: 'Pending', date: '2026-11-28' },
  { id: 'CM-03', referrer: 'Kelechi Umeh', user: 'Femi Ojo', amount: 7500, pct: 10, commission: 750, status: 'Approved', date: '2026-12-03' },
  { id: 'CM-04', referrer: 'Titi Adebayo', user: 'Ngozi Eze', amount: 2500, pct: 10, commission: 250, status: 'Rejected', date: '2026-12-08' },
  { id: 'CM-05', referrer: 'Yusuf Abdullahi', user: 'Obinna Kalu', amount: 2500, pct: 12, commission: 300, status: 'Paid', date: '2026-12-21' },
];

export function AdminCommissionsPage() {
  const toast = useToast();
  const [rows, setRows] = useState(ADMIN_COMMISSIONS);
  const [reject, setReject] = useState(null);
  const [reason, setReason] = useState('');

  const setStatus = (r, status) => {
    setRows((s) => s.map((x) => x.id === r.id ? { ...x, status } : x));
    toast(`Commission ${status.toLowerCase()}.`, status === 'Rejected' ? 'warning' : 'success');
  };
  const doReject = () => { setStatus(reject, 'Rejected'); setReject(null); setReason(''); };

  return (
    <div>
      <PageHeader title="Commission Management" subtitle="Review and settle referrer commissions." />
      <Card>
        <DataTable
          columns={[
            { key: 'referrer', label: 'Referrer' },
            { key: 'user', label: 'Referred User' },
            { key: 'amount', label: 'Sub Amount', render: (r) => `₦${r.amount.toLocaleString()}` },
            { key: 'pct', label: 'Rate', render: (r) => `${r.pct}%` },
            { key: 'commission', label: 'Commission', render: (r) => <b>₦{r.commission.toLocaleString()}</b> },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'date', label: 'Date' },
            { key: 'actions', label: 'Actions', render: (r) => (
              <div className="d-flex gap-1">
                {r.status === 'Pending' && <>
                  <button className="jh-btn jh-btn-success jh-btn-sm" onClick={() => setStatus(r, 'Approved')}>Approve</button>
                  <button className="jh-btn jh-btn-danger jh-btn-sm" onClick={() => setReject(r)}>Reject</button>
                </>}
                {r.status === 'Approved' && <button className="jh-btn jh-btn-primary jh-btn-sm" onClick={() => setStatus(r, 'Paid')}>Mark Paid</button>}
              </div>
            )},
          ]}
          rows={rows}
        />
      </Card>
      <Modal open={!!reject} onClose={() => setReject(null)} title="Reject commission"
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setReject(null)}>Cancel</button><button className="jh-btn jh-btn-danger" onClick={doReject}>Reject</button></>}>
        <Field label="Reason" required><textarea className="jh-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Why is this commission being rejected?" /></Field>
      </Modal>
    </div>
  );
}

/* ---------------- Withdrawals (admin) ---------------- */
const ADMIN_WITHDRAWALS = [
  { id: 'WD-01', referrer: 'Amara Nwosu', amount: 5000, bank: 'GTBank ···· 4521', date: '2026-12-10', status: 'Paid' },
  { id: 'WD-02', referrer: 'Kelechi Umeh', amount: 6400, bank: 'Access Bank ···· 8834', date: '2026-12-15', status: 'Approved' },
  { id: 'WD-03', referrer: 'Titi Adebayo', amount: 1500, bank: 'Zenith Bank ···· 1190', date: '2026-12-19', status: 'Pending' },
  { id: 'WD-04', referrer: 'Yusuf Abdullahi', amount: 4800, bank: 'UBA ···· 7765', date: '2026-12-22', status: 'Pending' },
];

export function AdminWithdrawalsPage() {
  const toast = useToast();
  const [rows, setRows] = useState(ADMIN_WITHDRAWALS);
  const [confirm, setConfirm] = useState(null);
  const setStatus = (r, status) => { setRows((s) => s.map((x) => x.id === r.id ? { ...x, status } : x)); toast(`Withdrawal ${status.toLowerCase()}.`, 'success'); };
  return (
    <div>
      <PageHeader title="Withdrawal Requests" subtitle="Approve, reject or mark referrer payouts as paid." />
      <Card>
        <DataTable
          columns={[
            { key: 'id', label: 'Reference' },
            { key: 'referrer', label: 'Referrer' },
            { key: 'amount', label: 'Amount', render: (r) => <b>₦{r.amount.toLocaleString()}</b> },
            { key: 'bank', label: 'Bank Details' },
            { key: 'date', label: 'Requested' },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'actions', label: 'Actions', render: (r) => (
              <div className="d-flex gap-1">
                {r.status === 'Pending' && <>
                  <button className="jh-btn jh-btn-success jh-btn-sm" onClick={() => setConfirm({ r, status: 'Approved' })}>Approve</button>
                  <button className="jh-btn jh-btn-danger jh-btn-sm" onClick={() => setConfirm({ r, status: 'Rejected' })}>Reject</button>
                </>}
                {r.status === 'Approved' && <button className="jh-btn jh-btn-primary jh-btn-sm" onClick={() => setConfirm({ r, status: 'Paid' })}>Mark Paid</button>}
              </div>
            )},
          ]}
          rows={rows}
        />
      </Card>
      <ConfirmDialog open={!!confirm} onClose={() => setConfirm(null)} onConfirm={() => setStatus(confirm.r, confirm.status)}
        danger={confirm?.status === 'Rejected'}
        title={`${confirm?.status} withdrawal`}
        text={`Mark ${confirm?.r.referrer}'s withdrawal of ₦${confirm?.r.amount.toLocaleString()} as ${confirm?.status}?`} confirmLabel={confirm?.status} />
    </div>
  );
}

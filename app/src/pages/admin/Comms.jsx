import React, { useState } from 'react';
import { Megaphone, Send, Users, MousePointerClick, Banknote } from 'lucide-react';
import { PageHeader, Card, CardTitle, DataTable, Badge, Field, Modal, useToast, Icon, Switch, Note, StatCard } from '../../components/ui.jsx';
import { AreaChartCard as AAC } from '../../components/charts.jsx';

/* ---------------- Admin notifications / announcements ---------------- */
const ADMIN_NOTIFS = [
  { id: 'AN-1', title: 'New job sources live', audience: 'All users', channel: 'Email + In-app', status: 'Sent', date: '2026-12-27', reads: 1840 },
  { id: 'AN-2', title: 'Interview verification update', audience: 'Advanced & Pro', channel: 'In-app', status: 'Sent', date: '2026-12-20', reads: 1211 },
  { id: 'AN-3', title: 'December promo — upgrade discount', audience: 'Basic plan', channel: 'Email', status: 'Scheduled', date: '2027-01-02', reads: 0 },
  { id: 'AN-4', title: 'System maintenance window', audience: 'All users', channel: 'WhatsApp', status: 'Draft', date: '', reads: 0 },
];

export function AdminNotificationsPage() {
  const toast = useToast();
  const [rows, setRows] = useState(ADMIN_NOTIFS);
  const [compose, setCompose] = useState(false);
  const [form, setForm] = useState({ title: '', audience: 'All users', channel: 'In-app', message: '' });
  const send = () => {
    if (!form.title || !form.message) { toast('Title and message are required.', 'warning'); return; }
    setRows((s) => [{ id: 'AN-' + Date.now(), ...form, status: 'Sent', date: new Date().toISOString().slice(0, 10), reads: 0 }, ...s]);
    setCompose(false); toast('Announcement sent.', 'success');
  };
  return (
    <div>
      <PageHeader title="Notifications & Announcements" subtitle="Broadcast updates to users, referrers or everyone."
        actions={<button className="jh-btn jh-btn-primary jh-btn-sm" onClick={() => setCompose(true)}><Megaphone size={15} /> New Announcement</button>} />
      <Card>
        <DataTable
          columns={[
            { key: 'title', label: 'Announcement', render: (r) => <div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.title}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{r.message?.slice(0, 60) || '—'}</div></div> },
            { key: 'audience', label: 'Audience', render: (r) => <span className="jh-chip">{r.audience}</span> },
            { key: 'channel', label: 'Channel' },
            { key: 'date', label: 'Date', render: (r) => r.date || '—' },
            { key: 'reads', label: 'Reads', render: (r) => r.reads.toLocaleString() },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
          ]}
          rows={rows}
        />
      </Card>
      <Modal open={compose} onClose={() => setCompose(false)} title="New announcement"
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setCompose(false)}>Cancel</button><button className="jh-btn jh-btn-primary" onClick={send}><Send size={15} /> Send</button></>}>
        <Field label="Title" required><input className="jh-input" value={form.title} onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))} /></Field>
        <div className="row g-3">
          <div className="col-sm-6"><Field label="Audience"><select className="jh-select" value={form.audience} onChange={(e) => setForm((s) => ({ ...s, audience: e.target.value }))}>{['All users', 'Basic plan', 'Advanced & Pro', 'Referrers', 'Admins'].map((a) => <option key={a}>{a}</option>)}</select></Field></div>
          <div className="col-sm-6"><Field label="Channel"><select className="jh-select" value={form.channel} onChange={(e) => setForm((s) => ({ ...s, channel: e.target.value }))}>{['In-app', 'Email', 'WhatsApp', 'Email + In-app'].map((c) => <option key={c}>{c}</option>)}</select></Field></div>
        </div>
        <Field label="Message" required><textarea className="jh-textarea" rows={4} value={form.message} onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))} placeholder="Write the announcement…" /></Field>
      </Modal>
    </div>
  );
}

/* ---------------- Reports ---------------- */
const REPORT_SERIES = [
  { month: 'Jul', users: 180, revenue: 420000, interviews: 96 }, { month: 'Aug', users: 240, revenue: 510000, interviews: 118 },
  { month: 'Sep', users: 210, revenue: 480000, interviews: 104 }, { month: 'Oct', users: 300, revenue: 620000, interviews: 141 },
  { month: 'Nov', users: 360, revenue: 735000, interviews: 168 }, { month: 'Dec', users: 410, revenue: 810000, interviews: 189 },
];

export function ReportsPage() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Reports" subtitle="Platform analytics and exportable summaries."
        actions={<button className="jh-btn jh-btn-outline jh-btn-sm" onClick={() => toast('Report export queued (demo).', 'info')}>Export CSV</button>} />
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3"><StatCard icon={Users} label="New users (30d)" value="412" tone="blue" /></div>
        <div className="col-6 col-md-3"><StatCard icon={MousePointerClick} label="Applications (30d)" value="1,208" tone="violet" /></div>
        <div className="col-6 col-md-3"><StatCard icon={Send} label="Interviews (30d)" value="63" tone="green" /></div>
        <div className="col-6 col-md-3"><StatCard icon={Banknote} label="Revenue (30d)" value="₦735k" tone="cyan" /></div>
      </div>
      <div className="row g-3 mb-4">
        <div className="col-lg-6"><Card><CardTitle>Signups vs revenue</CardTitle><AAC data={REPORT_SERIES} xKey="month" series={[{ key: 'users', name: 'Users', color: '#2563eb' }, { key: 'revenue', name: 'Revenue', color: '#16a34a' }]} height={240} /></Card></div>
        <div className="col-lg-6"><Card><CardTitle>Interviews secured</CardTitle><AAC data={REPORT_SERIES} xKey="month" series={[{ key: 'interviews', name: 'Interviews', color: '#7c3aed' }]} height={240} /></Card></div>
      </div>
      <Card>
        <CardTitle>Funnel snapshot</CardTitle>
        <div className="jh-steps-mini">
          {[['Registered', 3284], ['Subscribed', 1912], ['Applications', 1208], ['Interviews', 189]].map(([l, v], i) => (
            <React.Fragment key={l}>
              {i > 0 && <span className="arr">→</span>}
              <span className="st" style={i === 3 ? { background: 'var(--jh-blue)', color: '#fff' } : {}}>{l}: {v.toLocaleString()}</span>
            </React.Fragment>
          ))}
        </div>
        <Note tone="blue" >Demo analytics — wire to your analytics/warehouse exports for production figures.</Note>
      </Card>
    </div>
  );
}

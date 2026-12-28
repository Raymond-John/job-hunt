import React from 'react';
import { Link } from 'react-router-dom';
import { Users, CreditCard, UserCheck, Banknote, TrendingUp, CalendarCheck, Send, Wallet, ArrowRight } from 'lucide-react';
import { DEMO_USERS, PAYMENTS, APPLICATIONS, COMMISSIONS, REVENUE_SERIES, PLAN_SPLIT, STATUS_SPLIT, PLAN_COLORS } from '../../data/index.js';
import { PageHeader, Card, CardTitle, StatCard, DataTable, Badge, Avatar } from '../../components/ui.jsx';
import { AreaChartCard, DonutCard, BarChartCard } from '../../components/charts.jsx';
import { Icon } from '../../components/ui.jsx';

export default function AdminOverview() {
  const revenue = PAYMENTS.filter((p) => p.status === 'Successful').reduce((s, p) => s + p.amount, 0);
  const pendingApps = APPLICATIONS.filter((a) => ['Matched', 'Pending Review', 'Approved'].includes(a.status)).length;
  const pendingComm = COMMISSIONS.filter((c) => c.status === 'Pending').length;
  const tasks = [
    { label: 'Review prepared applications', count: 4, to: '/admin/applications', tone: 'amber' },
    { label: 'Verify interview invitations', count: 1, to: '/admin/interviews', tone: 'blue' },
    { label: 'Approve pending commissions', count: pendingComm, to: '/admin/commissions', tone: 'violet' },
    { label: 'Process withdrawal requests', count: 2, to: '/admin/withdrawals', tone: 'green' },
  ];
  return (
    <div>
      <PageHeader title="Admin Overview" subtitle="Platform health at a glance." />

      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3"><StatCard icon={Users} label="Registered Users" value="3,284" sub="+212 this month" tone="blue" /></div>
        <div className="col-6 col-md-3"><StatCard icon={CreditCard} label="Active Subscribers" value="1,912" sub="58% of users" tone="green" /></div>
        <div className="col-6 col-md-3"><StatCard icon={UserCheck} label="Referrers" value="486" sub="active partners" tone="violet" /></div>
        <div className="col-6 col-md-3"><StatCard icon={Banknote} label="Successful Payments" value="2,047" tone="cyan" /></div>
      </div>
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3"><StatCard icon={TrendingUp} label="Total Revenue" value={`₦${(revenue / 1000).toFixed(0)}k+`} sub="demo data" tone="green" /></div>
        <div className="col-6 col-md-3"><StatCard icon={CalendarCheck} label="Interviews Secured" value="1,450" sub="verified" tone="blue" /></div>
        <div className="col-6 col-md-3"><StatCard icon={Send} label="Pending Applications" value={pendingApps} tone="amber" /></div>
        <div className="col-6 col-md-3"><StatCard icon={Wallet} label="Pending Commissions" value={pendingComm} tone="red" /></div>
      </div>

      {/* Charts row */}
      <div className="row g-3 mb-4">
        <div className="col-lg-8">
          <Card>
            <CardTitle>Revenue (₦)</CardTitle>
            <AreaChartCard data={REVENUE_SERIES} xKey="month" series={[{ key: 'revenue', name: 'Revenue', color: '#2563eb' }]} height={240} money />
          </Card>
        </div>
        <div className="col-lg-4">
          <Card className="mb-3">
            <CardTitle>Plan distribution</CardTitle>
            <DonutCard data={PLAN_SPLIT.map((p) => ({ name: p.name, value: p.value }))} centerLabel={{ value: '100%', label: 'subscribers' }} />
            <div className="d-flex flex-wrap gap-2 mt-2">
              {PLAN_SPLIT.map((p) => <span key={p.name} className="jh-chip"><i style={{ width: 8, height: 8, borderRadius: 2, background: PLAN_COLORS[p.name] }} /> {p.name} {p.value}%</span>)}
            </div>
          </Card>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <Card>
            <CardTitle>Application pipeline</CardTitle>
            <BarChartCard data={STATUS_SPLIT} xKey="name" series={[{ key: 'value', name: 'Applications', color: '#2563eb' }]} height={200} />
          </Card>
        </div>
        <div className="col-lg-5">
          <Card>
            <CardTitle>Pending admin tasks</CardTitle>
            <div className="d-flex flex-column gap-2">
              {tasks.map((t) => (
                <Link key={t.label} to={t.to} className="jh-card jh-card-pad d-flex align-items-center justify-content-between" style={{ padding: '.9rem 1rem' }}>
                  <span style={{ fontSize: '.87rem', fontWeight: 600, color: 'var(--jh-navy)' }}>{t.label}</span>
                  <span className="d-flex align-items-center gap-2">
                    <span className="badge-jh amber">{t.count}</span>
                    <ArrowRight size={15} style={{ color: 'var(--jh-faint)' }} />
                  </span>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-6">
          <Card>
            <CardTitle right={<Link to="/admin/users" className="jh-btn jh-btn-ghost jh-btn-sm">Manage <ArrowRight size={14} /></Link>}>Recent Registrations</CardTitle>
            <DataTable
              columns={[
                { key: 'name', label: 'User', render: (r) => <div className="d-flex align-items-center gap-2"><Avatar name={r.name} size={30} /><div><b style={{ fontSize: '.82rem', color: 'var(--jh-navy)' }}>{r.name}</b><div className="jh-muted" style={{ fontSize: '.72rem' }}>{r.email}</div></div></div> },
                { key: 'plan', label: 'Plan', render: (r) => <span className="jh-chip">{r.plan}</span> },
                { key: 'joined', label: 'Joined' },
                { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
              ]}
              rows={DEMO_USERS.slice(0, 5)}
            />
          </Card>
        </div>
        <div className="col-lg-6">
          <Card>
            <CardTitle right={<Link to="/admin/payments" className="jh-btn jh-btn-ghost jh-btn-sm">All payments <ArrowRight size={14} /></Link>}>Recent Payments</CardTitle>
            <DataTable
              columns={[
                { key: 'customer', label: 'Customer' },
                { key: 'amount', label: 'Amount', render: (r) => `₦${r.amount.toLocaleString()}` },
                { key: 'date', label: 'Date' },
                { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
              ]}
              rows={PAYMENTS.slice(0, 5)}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}

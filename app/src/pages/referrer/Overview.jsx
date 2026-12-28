import React from 'react';
import { Link } from 'react-router-dom';
import { Users, CreditCard, Wallet, Clock, BadgeCheck, Banknote, ArrowRight, Share2 } from 'lucide-react';
import { REFERRALS, COMMISSIONS, WITHDRAWALS, REFERRAL_LINK, REFERRAL_CODE, REFERRER_BALANCE, COMMISSION_RATE } from '../../data/index.js';
import { PageHeader, Card, CardTitle, StatCard, DataTable, Badge, CopyButton, Icon } from '../../components/ui.jsx';
import { BarChartCard, AreaChartCard } from '../../components/charts.jsx';

const MONTHLY = [
  { month: 'Aug', referrals: 2, paying: 1, earned: 500 }, { month: 'Sep', referrals: 3, paying: 2, earned: 1250 },
  { month: 'Oct', referrals: 4, paying: 3, earned: 1750 }, { month: 'Nov', referrals: 5, paying: 4, earned: 2250 },
  { month: 'Dec', referrals: 7, paying: 5, earned: 3000 },
];

export default function ReferrerOverview() {
  const paying = REFERRALS.filter((r) => r.payment === 'Paid').length;
  const pending = COMMISSIONS.filter((c) => c.status === 'Pending').reduce((s, c) => s + c.amount, 0);
  const approved = COMMISSIONS.filter((c) => c.status === 'Approved').reduce((s, c) => s + c.amount, 0);
  const lifetime = REFERRALS.filter((r) => r.payment === 'Paid').reduce((s, r) => s + r.amount, 0);

  return (
    <div>
      <PageHeader title="Referral Overview" subtitle="Earn commission for every paid subscription you refer." />

      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-2"><StatCard icon={Users} label="Total Referrals" value={REFERRALS.length} tone="blue" /></div>
        <div className="col-6 col-xl-2"><StatCard icon={CreditCard} label="Paying" value={paying} tone="green" /></div>
        <div className="col-6 col-xl-2"><StatCard icon={Banknote} label="Total Earnings" value={`₦${lifetime.toLocaleString()}`} tone="cyan" /></div>
        <div className="col-6 col-xl-2"><StatCard icon={Clock} label="Pending" value={`₦${pending.toLocaleString()}`} tone="amber" /></div>
        <div className="col-6 col-xl-2"><StatCard icon={BadgeCheck} label="Approved" value={`₦${approved.toLocaleString()}`} tone="violet" /></div>
        <div className="col-6 col-xl-2"><StatCard icon={Wallet} label="Available" value={`₦${REFERRER_BALANCE.available.toLocaleString()}`} tone="green" /></div>
      </div>

      <div className="row g-3 mb-4">
        {/* Referral link */}
        <div className="col-lg-5">
          <Card className="h-100">
            <CardTitle>Your Referral Link</CardTitle>
            <div className="jh-muted" style={{ fontSize: '.8rem', marginBottom: '.4rem' }}>Code: <b style={{ color: 'var(--jh-navy)' }}>{REFERRAL_CODE}</b></div>
            <div className="d-flex gap-2 align-items-center">
              <input className="jh-input" readOnly value={REFERRAL_LINK} style={{ fontSize: '.82rem' }} />
              <CopyButton text={REFERRAL_LINK} label="Copy" />
            </div>
            <div className="d-flex gap-2 mt-3 flex-wrap">
              <a className="jh-btn jh-btn-outline jh-btn-sm" href={`https://wa.me/?text=${encodeURIComponent('Join me on JobHunt: ' + REFERRAL_LINK)}`} target="_blank" rel="noreferrer"><Share2 size={14} /> WhatsApp</a>
              <a className="jh-btn jh-btn-outline jh-btn-sm" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('Check out JobHunt: ' + REFERRAL_LINK)}`} target="_blank" rel="noreferrer">X / Twitter</a>
              <Link to="/referrer/link" className="jh-btn jh-btn-ghost jh-btn-sm">Details <ArrowRight size={14} /></Link>
            </div>
            <p className="jh-hint2 mt-3 mb-0">Earn {COMMISSION_RATE}% commission on every paid subscription from your referrals.</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="col-lg-7">
          <div className="row g-3 h-100">
            <div className="col-md-6">
              <Card className="h-100">
                <CardTitle>Referrals over time</CardTitle>
                <BarChartCard data={MONTHLY} xKey="month" series={[{ key: 'referrals', name: 'Referrals', color: '#2563eb' }, { key: 'paying', name: 'Paying', color: '#16a34a' }]} height={190} />
              </Card>
            </div>
            <div className="col-md-6">
              <Card className="h-100">
                <CardTitle>Commission earnings</CardTitle>
                <AreaChartCard data={MONTHLY} xKey="month" series={[{ key: 'earned', name: 'Earned (₦)', color: '#7c3aed' }]} height={190} money />
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-7">
          <Card>
            <CardTitle right={<Link to="/referrer/users" className="jh-btn jh-btn-ghost jh-btn-sm">View all <ArrowRight size={14} /></Link>}>Referred Users</CardTitle>
            <DataTable
              columns={[
                { key: 'name', label: 'User', render: (r) => <div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.name}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{r.email}</div></div> },
                { key: 'joined', label: 'Joined' },
                { key: 'plan', label: 'Plan', render: (r) => <span className="jh-chip">{r.plan}</span> },
                { key: 'payment', label: 'Payment', render: (r) => <Badge status={r.payment} /> },
                { key: 'commission', label: 'Commission', render: (r) => <Badge status={r.commission} /> },
              ]}
              rows={REFERRALS.slice(0, 5)}
            />
          </Card>
        </div>
        <div className="col-lg-5">
          <Card>
            <CardTitle right={<Link to="/referrer/commissions" className="jh-btn jh-btn-ghost jh-btn-sm">View all <ArrowRight size={14} /></Link>}>Recent Commissions</CardTitle>
            <DataTable
              columns={[
                { key: 'referral', label: 'Referral' },
                { key: 'amount', label: 'Amount', render: (r) => `₦${r.amount.toLocaleString()}` },
                { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
              ]}
              rows={COMMISSIONS.slice(0, 5)}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}

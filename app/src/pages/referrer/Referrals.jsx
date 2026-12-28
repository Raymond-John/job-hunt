import React, { useState } from 'react';
import { Copy, Share2, Link2 } from 'lucide-react';
import { REFERRAL_CODE, REFERRAL_LINK, REFERRALS, COMMISSION_RATE } from '../../data/index.js';
import { PageHeader, Card, CardTitle, DataTable, Badge, CopyButton, Field, useToast, Icon } from '../../components/ui.jsx';

export function ReferralLinkPage() {
  const toast = useToast();
  const share = (net) => {
    const msg = `Join me on JobHunt — get matched with jobs and secure interviews: ${REFERRAL_LINK}`;
    const urls = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(msg)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(msg)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(REFERRAL_LINK)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(REFERRAL_LINK)}`,
    };
    if (urls[net]) window.open(urls[net], '_blank');
    else toast(`Share to ${net} (demo).`, 'info');
  };
  return (
    <div>
      <PageHeader title="My Referral Link" subtitle={`Earn ${COMMISSION_RATE}% on every paid subscription.`} />
      <div className="row g-3">
        <div className="col-lg-6">
          <Card>
            <CardTitle>Your unique link</CardTitle>
            <Field label="Referral Code"><input className="jh-input" readOnly value={REFERRAL_CODE} /></Field>
            <Field label="Referral Link">
              <div className="d-flex gap-2">
                <input className="jh-input" readOnly value={REFERRAL_LINK} />
                <CopyButton text={REFERRAL_LINK} />
              </div>
            </Field>
            <div className="jh-note blue"><Icon name="info" size={16} /> Anyone who registers with your link or code is attributed to you. Commissions are earned when they pay.</div>
          </Card>
        </div>
        <div className="col-lg-6">
          <Card>
            <CardTitle>Share your link</CardTitle>
            <div className="d-flex flex-column gap-2">
              {[['whatsapp', 'WhatsApp'], ['twitter', 'X / Twitter'], ['facebook', 'Facebook'], ['linkedin', 'LinkedIn'], ['email', 'Email']].map(([k, l]) => (
                <button key={k} className="jh-btn jh-btn-outline jh-btn-block" style={{ justifyContent: 'flex-start' }} onClick={() => share(k)}>
                  <Share2 size={15} /> Share via {l}
                </button>
              ))}
            </div>
          </Card>
          <Card className="mt-3">
            <CardTitle>How it works</CardTitle>
            <ol style={{ fontSize: '.86rem', color: 'var(--jh-text-2)', paddingLeft: '1.2rem', margin: 0, display: 'grid', gap: '.5rem' }}>
              <li>Share your link or code with friends and colleagues.</li>
              <li>They register and choose a subscription plan.</li>
              <li>You earn {COMMISSION_RATE}% of every successful payment they make.</li>
              <li>Commissions become withdrawable once approved by our team.</li>
            </ol>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function ReferredUsersPage() {
  const [q, setQ] = useState('');
  const rows = REFERRALS.filter((r) => `${r.name} ${r.email}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHeader title="Referred Users" subtitle={`${REFERRALS.length} people joined via your link`} />
      <Card>
        <Field label="Search"><div className="jh-input-icon"><Icon name="search" size={15} /><input className="jh-input" placeholder="Name or email…" value={q} onChange={(e) => setQ(e.target.value)} /></div></Field>
        <DataTable
          columns={[
            { key: 'name', label: 'User Name', render: (r) => <div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.name}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{r.email}</div></div> },
            { key: 'joined', label: 'Registration Date' },
            { key: 'plan', label: 'Subscription Plan', render: (r) => <span className="jh-chip">{r.plan}</span> },
            { key: 'payment', label: 'Payment Status', render: (r) => <Badge status={r.payment} /> },
            { key: 'commission', label: 'Commission Status', render: (r) => <Badge status={r.commission} /> },
          ]}
          rows={rows}
        />
      </Card>
    </div>
  );
}

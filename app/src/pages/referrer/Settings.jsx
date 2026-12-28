import React, { useState } from 'react';
import { PageHeader, Card, Field, Switch, useToast } from '../../components/ui.jsx';

export default function ReferrerSettings() {
  const toast = useToast();
  const [profile, setProfile] = useState({ name: 'Amara Nwosu', email: 'amara.nwosu@example.com', phone: '+234 803 555 0142' });
  const [notify, setNotify] = useState({ commission: true, withdrawal: true, weekly: false });
  const save = (what) => toast(`${what} saved.`, 'success');
  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your referrer profile and payout notifications." />
      <div className="row g-3" style={{ maxWidth: 760 }}>
        <div className="col-12">
          <Card>
            <h3 style={{ fontSize: '.98rem', marginBottom: '1rem' }}>Profile</h3>
            <div className="row g-3">
              <div className="col-sm-6"><Field label="Full Name"><input className="jh-input" value={profile.name} onChange={(e) => setProfile((s) => ({ ...s, name: e.target.value }))} /></Field></div>
              <div className="col-sm-6"><Field label="Email"><input type="email" className="jh-input" value={profile.email} onChange={(e) => setProfile((s) => ({ ...s, email: e.target.value }))} /></Field></div>
              <div className="col-sm-6"><Field label="Phone"><input className="jh-input" value={profile.phone} onChange={(e) => setProfile((s) => ({ ...s, phone: e.target.value }))} /></Field></div>
            </div>
            <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={() => save('Profile')}>Save Profile</button></div>
          </Card>
        </div>
        <div className="col-12">
          <Card>
            <h3 style={{ fontSize: '.98rem', marginBottom: '.5rem' }}>Payout notifications</h3>
            <Switch checked={notify.commission} onChange={(v) => setNotify((s) => ({ ...s, commission: v }))} label="Commission earned alerts" desc="Email when a referral payment generates commission." />
            <hr className="jh-divider" />
            <Switch checked={notify.withdrawal} onChange={(v) => setNotify((s) => ({ ...s, withdrawal: v }))} label="Withdrawal status updates" desc="Email when a withdrawal is approved, paid or rejected." />
            <hr className="jh-divider" />
            <Switch checked={notify.weekly} onChange={(v) => setNotify((s) => ({ ...s, weekly: v }))} label="Weekly earnings summary" desc="A Monday recap of referrals, commissions and balance." />
            <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={() => save('Notification preferences')}>Save Preferences</button></div>
          </Card>
        </div>
      </div>
    </div>
  );
}

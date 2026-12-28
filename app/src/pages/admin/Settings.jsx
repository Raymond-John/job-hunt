import React, { useState } from 'react';
import { PageHeader, Card, Field, Switch, useToast, Tabs, TabPanel, Icon, Note } from '../../components/ui.jsx';
import { AGENT_SOURCES } from '../../data/index.js';

const TABS = [
  { id: 'general', label: 'General', icon: <Icon name="settings" size={15} /> },
  { id: 'subscription', label: 'Subscription', icon: <Icon name="credit-card" size={15} /> },
  { id: 'referral', label: 'Referral', icon: <Icon name="link2" size={15} /> },
  { id: 'notifications', label: 'Notifications', icon: <Icon name="bell" size={15} /> },
  { id: 'ai', label: 'AI Agent', icon: <Icon name="bot" size={15} /> },
];

export default function AdminSettings() {
  const toast = useToast();
  const [tab, setTab] = useState('general');
  const [general, setGeneral] = useState({ platform: 'JobHunt', email: 'admin@jobhunt.example', phone: '+234 700 000 0000', currency: 'NGN (₦)' });
  const [subs, setSubs] = useState({ trialDays: 0, gracePeriod: 3, autoRenew: true });
  const [ref, setRef] = useState({ commission: 10, minWithdrawal: 2000, autoApprove: false });
  const [notif, setNotif] = useState({ email: true, whatsapp: true, announcements: true });
  const [ai, setAi] = useState({ threshold: 70, schedule: 'Every 6 hours', autoSubmit: false, maxAppsPerDay: 25 });
  const save = (label) => toast(`${label} saved.`, 'success');

  return (
    <div>
      <PageHeader title="Platform Settings" subtitle="Global configuration for the JobHunt platform." />
      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <TabPanel id="general" active={tab}>
        <Card style={{ maxWidth: 720 }}>
          <div className="row g-3">
            <div className="col-sm-6"><Field label="Platform name"><input className="jh-input" value={general.platform} onChange={(e) => setGeneral((s) => ({ ...s, platform: e.target.value }))} /></Field></div>
            <div className="col-sm-6"><Field label="Contact email"><input type="email" className="jh-input" value={general.email} onChange={(e) => setGeneral((s) => ({ ...s, email: e.target.value }))} /></Field></div>
            <div className="col-sm-6"><Field label="Support phone"><input className="jh-input" value={general.phone} onChange={(e) => setGeneral((s) => ({ ...s, phone: e.target.value }))} /></Field></div>
            <div className="col-sm-6"><Field label="Currency"><select className="jh-select" value={general.currency} onChange={(e) => setGeneral((s) => ({ ...s, currency: e.target.value }))}><option>NGN (₦)</option><option>USD ($)</option><option>GHS (₵)</option></select></Field></div>
          </div>
          <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={() => save('General settings')}>Save</button></div>
        </Card>
      </TabPanel>

      <TabPanel id="subscription" active={tab}>
        <Card style={{ maxWidth: 720 }}>
          <div className="row g-3">
            <div className="col-sm-4"><Field label="Trial days"><input type="number" min="0" className="jh-input" value={subs.trialDays} onChange={(e) => setSubs((s) => ({ ...s, trialDays: e.target.value }))} /></Field></div>
            <div className="col-sm-4"><Field label="Grace period (days)"><input type="number" min="0" className="jh-input" value={subs.gracePeriod} onChange={(e) => setSubs((s) => ({ ...s, gracePeriod: e.target.value }))} /></Field></div>
            <div className="col-sm-4"><Field label="Auto-renew default"><Switch checked={subs.autoRenew} onChange={(v) => setSubs((s) => ({ ...s, autoRenew: v }))} label={subs.autoRenew ? 'On' : 'Off'} /></Field></div>
          </div>
          <Note tone="blue">Plan prices and interview limits are managed on the Subscriptions page.</Note>
          <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={() => save('Subscription settings')}>Save</button></div>
        </Card>
      </TabPanel>

      <TabPanel id="referral" active={tab}>
        <Card style={{ maxWidth: 720 }}>
          <div className="row g-3">
            <div className="col-sm-4"><Field label="Default commission %"><input type="number" min="0" max="50" className="jh-input" value={ref.commission} onChange={(e) => setRef((s) => ({ ...s, commission: e.target.value }))} /></Field></div>
            <div className="col-sm-4"><Field label="Min withdrawal (₦)"><input type="number" className="jh-input" value={ref.minWithdrawal} onChange={(e) => setRef((s) => ({ ...s, minWithdrawal: e.target.value }))} /></Field></div>
            <div className="col-sm-4"><Field label="Auto-approve commissions"><Switch checked={ref.autoApprove} onChange={(v) => setRef((s) => ({ ...s, autoApprove: v }))} label={ref.autoApprove ? 'On' : 'Off'} /></Field></div>
          </div>
          <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={() => save('Referral settings')}>Save</button></div>
        </Card>
      </TabPanel>

      <TabPanel id="notifications" active={tab}>
        <Card style={{ maxWidth: 720 }}>
          <Switch checked={notif.email} onChange={(v) => setNotif((s) => ({ ...s, email: v }))} label="Email notifications" desc="Transactional email via your provider." />
          <hr className="jh-divider" />
          <Switch checked={notif.whatsapp} onChange={(v) => setNotif((s) => ({ ...s, whatsapp: v }))} label="WhatsApp notifications" desc="Interview reminders and alerts via WhatsApp Business API." />
          <hr className="jh-divider" />
          <Switch checked={notif.announcements} onChange={(v) => setNotif((s) => ({ ...s, announcements: v }))} label="Platform announcements" desc="Allow admins to broadcast announcements." />
          <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={() => save('Notification settings')}>Save</button></div>
        </Card>
      </TabPanel>

      <TabPanel id="ai" active={tab}>
        <Card style={{ maxWidth: 720 }}>
          <div className="row g-3">
            <div className="col-sm-6"><Field label="Matching threshold"><input type="range" min="50" max="95" value={ai.threshold} onChange={(e) => setAi((s) => ({ ...s, threshold: e.target.value }))} style={{ width: '100%', accentColor: 'var(--jh-blue)' }} /><div className="jh-hint2">{ai.threshold}% minimum match score</div></Field></div>
            <div className="col-sm-6"><Field label="Automation schedule"><select className="jh-select" value={ai.schedule} onChange={(e) => setAi((s) => ({ ...s, schedule: e.target.value }))}>{['Every 1 hour', 'Every 3 hours', 'Every 6 hours', 'Every 12 hours', 'Every 24 hours'].map((s) => <option key={s}>{s}</option>)}</select></Field></div>
            <div className="col-sm-6"><Field label="Max applications / day"><input type="number" min="1" className="jh-input" value={ai.maxAppsPerDay} onChange={(e) => setAi((s) => ({ ...s, maxAppsPerDay: e.target.value }))} /></Field></div>
            <div className="col-sm-6"><Field label="Auto-submit"><Switch checked={ai.autoSubmit} onChange={(v) => setAi((s) => ({ ...s, autoSubmit: v }))} label={ai.autoSubmit ? 'Enabled (not recommended)' : 'Disabled — admin review required'} /></Field></div>
          </div>
          <Note tone="red"><Icon name="alert-triangle" size={16} /> Auto-submit is disabled by default and strongly discouraged — every application should pass human review.</Note>
          <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={() => save('AI settings')}>Save</button></div>
        </Card>
        <Card className="mt-3" style={{ maxWidth: 720 }}>
          <h3 style={{ fontSize: '.98rem', marginBottom: '1rem' }}>Configured job sources</h3>
          {AGENT_SOURCES.map((s) => (
            <div key={s.name} className="d-flex justify-content-between align-items-center py-2" style={{ borderBottom: '1px solid var(--jh-border)', fontSize: '.85rem' }}>
              <span><b style={{ color: 'var(--jh-navy)' }}>{s.name}</b> <span className="jh-muted">· {s.found} found</span></span>
              <Badge status={s.enabled ? 'Active' : 'Paused'} />
            </div>
          ))}
        </Card>
      </TabPanel>
    </div>
  );
}

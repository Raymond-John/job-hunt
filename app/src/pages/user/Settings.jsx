import React, { useState } from 'react';
import { PageHeader, Card, Tabs, TabPanel, Field, Switch, useToast, Icon, Note } from '../../components/ui.jsx';

const TABS = [
  { id: 'general', label: 'General', icon: <Icon name="settings" size={15} /> },
  { id: 'notifications', label: 'Notifications', icon: <Icon name="bell" size={15} /> },
  { id: 'preferences', label: 'Job Preferences', icon: <Icon name="target" size={15} /> },
  { id: 'security', label: 'Security', icon: <Icon name="shield" size={15} /> },
];

export default function Settings() {
  const toast = useToast();
  const [tab, setTab] = useState('general');
  const [general, setGeneral] = useState({ name: 'Amara Nwosu', email: 'amara.nwosu@example.com', phone: '+234 803 555 0142', language: 'English', timezone: 'Africa/Lagos' });
  const [prefs, setPrefs] = useState({ emailMatches: true, emailUpdates: true, whatsapp: false, marketing: false });
  const [jobPrefs, setJobPrefs] = useState({ minSalary: '150000', remoteOnly: false, excludeCompanies: '' });
  const [security, setSecurity] = useState({ current: '', next: '', confirm: '' });
  const [secErr, setSecErr] = useState('');

  const saveGeneral = () => toast('General settings saved.', 'success');
  const savePrefs = () => toast('Notification preferences saved.', 'success');
  const saveJob = () => toast('Job preferences updated — matching will use these.', 'success');
  const changePw = (e) => {
    e.preventDefault();
    if (security.next.length < 8) return setSecErr('New password must be at least 8 characters.');
    if (security.next !== security.confirm) return setSecErr('Passwords do not match.');
    setSecErr(''); toast('Password changed successfully.', 'success'); setSecurity({ current: '', next: '', confirm: '' });
  };

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your account, notifications and matching preferences." />
      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <TabPanel id="general" active={tab}>
        <Card>
          <div className="row g-3">
            <div className="col-sm-6"><Field label="Full Name"><input className="jh-input" value={general.name} onChange={(e) => setGeneral((s) => ({ ...s, name: e.target.value }))} /></Field></div>
            <div className="col-sm-6"><Field label="Email"><input type="email" className="jh-input" value={general.email} onChange={(e) => setGeneral((s) => ({ ...s, email: e.target.value }))} /></Field></div>
            <div className="col-sm-6"><Field label="Phone"><input className="jh-input" value={general.phone} onChange={(e) => setGeneral((s) => ({ ...s, phone: e.target.value }))} /></Field></div>
            <div className="col-sm-6"><Field label="Timezone"><select className="jh-select" value={general.timezone} onChange={(e) => setGeneral((s) => ({ ...s, timezone: e.target.value }))}><option>Africa/Lagos</option><option>Africa/Abuja</option><option>UTC</option></select></Field></div>
            <div className="col-sm-6"><Field label="Language"><select className="jh-select" value={general.language} onChange={(e) => setGeneral((s) => ({ ...s, language: e.target.value }))}><option>English</option><option>Français</option><option>Pidgin</option></select></Field></div>
          </div>
          <div className="d-flex justify-content-end mt-2"><button className="jh-btn jh-btn-primary" onClick={saveGeneral}>Save Changes</button></div>
        </Card>
      </TabPanel>

      <TabPanel id="notifications" active={tab}>
        <Card>
          <Switch checked={prefs.emailMatches} onChange={(v) => setPrefs((s) => ({ ...s, emailMatches: v }))} label="Email — new job matches" desc="Get an email when the agent finds a strong match." />
          <hr className="jh-divider" />
          <Switch checked={prefs.emailUpdates} onChange={(v) => setPrefs((s) => ({ ...s, emailUpdates: v }))} label="Email — application updates" desc="Status changes on your applications." />
          <hr className="jh-divider" />
          <Switch checked={prefs.whatsapp} onChange={(v) => setPrefs((s) => ({ ...s, whatsapp: v }))} label="WhatsApp alerts" desc="Interview reminders and urgent updates via WhatsApp." />
          <hr className="jh-divider" />
          <Switch checked={prefs.marketing} onChange={(v) => setPrefs((s) => ({ ...s, marketing: v }))} label="Platform announcements" desc="Occasional product news and tips." />
          <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={savePrefs}>Save Preferences</button></div>
        </Card>
      </TabPanel>

      <TabPanel id="preferences" active={tab}>
        <Card>
          <div className="row g-3">
            <div className="col-sm-6"><Field label="Minimum salary (₦ / month)"><input type="number" className="jh-input" value={jobPrefs.minSalary} onChange={(e) => setJobPrefs((s) => ({ ...s, minSalary: e.target.value }))} /></Field></div>
            <div className="col-sm-6"><Field label="Exclude companies" hint="Comma-separated"><input className="jh-input" value={jobPrefs.excludeCompanies} onChange={(e) => setJobPrefs((s) => ({ ...s, excludeCompanies: e.target.value }))} placeholder="e.g. Company X" /></Field></div>
            <div className="col-12"><Switch checked={jobPrefs.remoteOnly} onChange={(v) => setJobPrefs((s) => ({ ...s, remoteOnly: v }))} label="Remote roles only" desc="When on, hybrid and on-site roles are filtered out of matches." /></div>
          </div>
          <Note tone="blue" >Changes apply to future matches — existing applications are unaffected.</Note>
          <div className="d-flex justify-content-end mt-3"><button className="jh-btn jh-btn-primary" onClick={saveJob}>Update Preferences</button></div>
        </Card>
      </TabPanel>

      <TabPanel id="security" active={tab}>
        <Card>
          <h3 style={{ fontSize: '.98rem', marginBottom: '1rem' }}>Change password</h3>
          <form onSubmit={changePw} style={{ maxWidth: 420 }}>
            <Field label="Current Password"><input type="password" className="jh-input" value={security.current} onChange={(e) => setSecurity((s) => ({ ...s, current: e.target.value }))} /></Field>
            <Field label="New Password" error={secErr}><input type="password" className={`jh-input ${secErr ? 'is-invalid' : ''}`} value={security.next} onChange={(e) => setSecurity((s) => ({ ...s, next: e.target.value }))} /></Field>
            <Field label="Confirm New Password"><input type="password" className="jh-input" value={security.confirm} onChange={(e) => setSecurity((s) => ({ ...s, confirm: e.target.value }))} /></Field>
            <button className="jh-btn jh-btn-primary" type="submit">Update Password</button>
          </form>
          <hr className="jh-divider" />
          <h3 style={{ fontSize: '.98rem', marginBottom: '.5rem' }}>Danger zone</h3>
          <p className="jh-muted" style={{ fontSize: '.85rem' }}>Deleting your account removes your profile, documents and application history. This cannot be undone.</p>
          <button className="jh-btn jh-btn-danger" onClick={() => toast('Account deletion requires support confirmation (demo).', 'warning')}>Delete Account</button>
        </Card>
      </TabPanel>
    </div>
  );
}

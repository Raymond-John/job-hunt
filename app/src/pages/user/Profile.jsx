import React, { useState } from 'react';
import { Save, Trash2, FileText, Upload } from 'lucide-react';
import { PROFILE, CURRENT_USER } from '../../data/index.js';
import { PageHeader, Card, Tabs, TabPanel, Field, FileDrop, useToast, Icon } from '../../components/ui.jsx';

const TABS = [
  { id: 'personal', label: 'Personal Info', icon: <Icon name="user" size={15} /> },
  { id: 'career', label: 'Career Preferences', icon: <Icon name="briefcase" size={15} /> },
  { id: 'links', label: 'Professional Links', icon: <Icon name="link2" size={15} /> },
  { id: 'documents', label: 'Documents', icon: <Icon name="folder-open" size={15} /> },
];

export default function Profile() {
  const toast = useToast();
  const [tab, setTab] = useState('personal');
  const [personal, setPersonal] = useState(PROFILE.personal);
  const [career, setCareer] = useState(PROFILE.career);
  const [links, setLinks] = useState(PROFILE.links);
  const [docs, setDocs] = useState(PROFILE.documents);
  const [errors, setErrors] = useState({});

  const save = () => {
    const er = {};
    if (!/^\S+@\S+\.\S+$/.test(personal.email)) er.email = 'Invalid email.';
    if (!personal.phone.trim()) er.phone = 'Phone is required.';
    if (!career.position.trim()) er.position = 'Preferred position is required.';
    setErrors(er);
    if (Object.keys(er).length) { toast('Please fix the highlighted fields.', 'warning'); return; }
    toast('Profile saved successfully.', 'success');
  };
  const setP = (k) => (e) => setPersonal((s) => ({ ...s, [k]: e.target.value }));
  const setC = (k) => (e) => setCareer((s) => ({ ...s, [k]: e.target.value }));
  const setL = (k) => (e) => setLinks((s) => ({ ...s, [k]: e.target.value }));

  return (
    <div>
      <PageHeader title="My Profile" subtitle="Keep your information current so we can match you accurately." />
      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <TabPanel id="personal" active={tab}>
        <Card>
          <div className="row g-3">
            <div className="col-sm-6"><Field label="Full Name" required><input className="jh-input" value={personal.name} onChange={setP('name')} /></Field></div>
            <div className="col-sm-6"><Field label="Email" required error={errors.email}><input type="email" className={`jh-input ${errors.email ? 'is-invalid' : ''}`} value={personal.email} onChange={setP('email')} /></Field></div>
            <div className="col-sm-6"><Field label="Phone Number" required error={errors.phone}><input className={`jh-input ${errors.phone ? 'is-invalid' : ''}`} value={personal.phone} onChange={setP('phone')} /></Field></div>
            <div className="col-sm-6"><Field label="Location"><input className="jh-input" value={career.location} onChange={setC('location')} /></Field></div>
          </div>
          <div className="jh-note blue mt-2"><Icon name="info" size={16} /> Email changes require re-verification. Contact support for assistance.</div>
        </Card>
      </TabPanel>

      <TabPanel id="career" active={tab}>
        <Card>
          <div className="row g-3">
            <div className="col-sm-6"><Field label="Preferred Job Position" required error={errors.position}><input className={`jh-input ${errors.position ? 'is-invalid' : ''}`} value={career.position} onChange={setC('position')} placeholder="e.g. Data Analyst" /></Field></div>
            <div className="col-sm-6"><Field label="Years of Experience"><input type="number" min="0" className="jh-input" value={career.experience} onChange={setC('experience')} /></Field></div>
            <div className="col-12"><Field label="Skills" hint="Comma-separated list — used by the matching agent."><input className="jh-input" value={career.skills.join(', ')} onChange={(e) => setCareer((s) => ({ ...s, skills: e.target.value.split(',').map((x) => x.trim()).filter(Boolean) }))} /></Field></div>
            <div className="col-12">
              <Field label="Employment Type">
                <div className="jh-checkbox-grid">
                  {['Remote', 'Hybrid', 'On-site'].map((t) => (
                    <label key={t} className="jh-radio-card">
                      <input type="radio" name="empType" checked={career.employmentType === t} onChange={() => setCareer((s) => ({ ...s, employmentType: t }))} /> {t}
                    </label>
                  ))}
                </div>
              </Field>
            </div>
          </div>
        </Card>
      </TabPanel>

      <TabPanel id="links" active={tab}>
        <Card>
          <div className="row g-3">
            <div className="col-sm-6"><Field label="LinkedIn URL"><input className="jh-input" placeholder="https://linkedin.com/in/…" value={links.linkedin} onChange={setL('linkedin')} /></Field></div>
            <div className="col-sm-6"><Field label="GitHub URL"><input className="jh-input" placeholder="https://github.com/…" value={links.github} onChange={setL('github')} /></Field></div>
            <div className="col-12"><Field label="Portfolio URL"><input className="jh-input" placeholder="https://yoursite.dev" value={links.portfolio} onChange={setL('portfolio')} /></Field></div>
          </div>
        </Card>
      </TabPanel>

      <TabPanel id="documents" active={tab}>
        <Card>
          <h3 style={{ fontSize: '.98rem', marginBottom: '.3rem' }}>Your documents</h3>
          <p className="jh-muted" style={{ fontSize: '.82rem', marginBottom: '1.2rem' }}>Upload PDF or DOCX files up to 10MB. Documents are shared only through official application channels.</p>
          {docs.length > 0 && (
            <div className="d-flex flex-column gap-2 mb-3">
              {docs.map((d) => (
                <div key={d.id} className="jh-file-row">
                  <FileText size={17} style={{ color: 'var(--jh-blue)', flex: 'none' }} />
                  <div className="min-w-0 flex-grow-1">
                    <div style={{ fontSize: '.85rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</div>
                    <div className="jh-muted" style={{ fontSize: '.74rem' }}>{d.type} · {d.size} · uploaded {d.uploaded}</div>
                  </div>
                  <button className="jh-btn jh-btn-ghost jh-btn-sm" onClick={() => toast(`Replace ${d.name} (demo)`, 'info')}>Replace</button>
                  <button className="jh-icon-btn" style={{ width: 34, height: 34 }} onClick={() => setDocs((s) => s.filter((x) => x.id !== d.id))} aria-label="Remove"><Trash2 size={14} /></button>
                </div>
              ))}
            </div>
          )}
          <FileDrop multiple accept=".pdf,.doc,.docx" onFiles={() => toast('Document queued for upload.', 'success')} />
        </Card>
      </TabPanel>

      <div className="d-flex justify-content-end mt-3">
        <button className="jh-btn jh-btn-primary jh-btn-lg" onClick={save}><Save size={16} /> Save Changes</button>
      </div>
    </div>
  );
}

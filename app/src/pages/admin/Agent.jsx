import React, { useState } from 'react';
import { AGENT_STATUS, AGENT_METRICS, AGENT_LOGS, AGENT_MATCHES, AGENT_QUEUE, AGENT_SOURCES, AGENT_ACTIVITY_30D } from '../../data/index.js';
import { PageHeader, Card, CardTitle, StatCard, DataTable, Badge, Modal, Field, Switch, Tabs, TabPanel, ConfirmDialog, useToast, Icon, Note, Timeline } from '../../components/ui.jsx';
import { Play, Pause, Search, FileEdit, Send, AlertTriangle, CheckCircle2, XCircle, Eye, Settings2, Terminal, Sparkles } from 'lucide-react';
import { BarChartCard } from '../../components/charts.jsx';

const STATUS_TONE = { Running: 'running', Active: 'active', Paused: 'paused', 'Needs Attention': 'attention', Error: 'error' };

export default function AgentPage() {
  const toast = useToast();
  const [status, setStatus] = useState(AGENT_STATUS.state);
  const [tab, setTab] = useState('overview');
  const [sources, setSources] = useState(AGENT_SOURCES);
  const [threshold, setThreshold] = useState(70);
  const [frequency, setFrequency] = useState('Every 6 hours');
  const [confirmPause, setConfirmPause] = useState(false);
  const [matches, setMatches] = useState(AGENT_MATCHES);
  const [queue, setQueue] = useState(AGENT_QUEUE);
  const [preview, setPreview] = useState(null);

  const setAgentStatus = (s) => { setStatus(s); toast(`Agent ${s.toLowerCase()}.`, s === 'Error' ? 'error' : 'info'); };
  const act = (m, s) => { setMatches((x) => x.map((i) => i === m ? { ...i, status: s } : i)); toast(`Match ${s.toLowerCase()}.`, 'success'); };
  const queueAct = (q, action) => {
    setQueue((x) => x.filter((i) => i !== q));
    toast(action === 'approve' ? 'Application approved for submission queue.' : 'Application rejected.', action === 'approve' ? 'success' : 'warning');
  };

  const TABS = [
    { id: 'overview', label: 'Overview', icon: <Icon name="layout-dashboard" size={15} /> },
    { id: 'logs', label: 'Activity Logs', icon: <Terminal size={15} /> },
    { id: 'matches', label: 'Job Matching', icon: <Icon name="sparkles" size={15} /> },
    { id: 'queue', label: 'Prep Queue', icon: <Icon name="file-edit" size={15} /> },
    { id: 'controls', label: 'Controls', icon: <Settings2 size={15} /> },
  ];

  return (
    <div>
      <PageHeader title="AI Agent" subtitle="Monitor and control the job-hunting automation." />

      {/* Status strip */}
      <Card className="mb-4">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <span className={`jh-agent-status ${STATUS_TONE[status] || 'active'}`}><span className="pulse" />{status}</span>
            <div style={{ fontSize: '.82rem' }}>
              <div className="jh-muted">Last run: <b style={{ color: 'var(--jh-navy)' }}>{AGENT_STATUS.lastRun}</b></div>
              <div className="jh-muted">Next run: <b style={{ color: 'var(--jh-navy)' }}>{AGENT_STATUS.nextRun}</b> · v{AGENT_STATUS.version} · uptime {AGENT_STATUS.uptime}</div>
            </div>
          </div>
          <div className="d-flex gap-2">
            {(status === 'Paused' || status === 'Needs Attention')
              ? <button className="jh-btn jh-btn-success jh-btn-sm" onClick={() => setAgentStatus('Running')}><Play size={14} /> Resume</button>
              : <button className="jh-btn jh-btn-outline jh-btn-sm" onClick={() => setConfirmPause(true)}><Pause size={14} /> Pause</button>}
            <button className="jh-btn jh-btn-primary jh-btn-sm" onClick={() => { setAgentStatus('Running'); toast('Manual run triggered (demo).', 'info'); }}><Play size={14} /> Run Now</button>
          </div>
        </div>
      </Card>

      {/* Metrics */}
      <div className="row g-3 mb-4">
        {AGENT_METRICS.map((m) => (
          <div key={m.label} className="col-6 col-md-4 col-xl">
            <StatCard icon={{ search: Search, sparkles: Sparkles, 'file-edit': FileEdit, send: Send, 'alert-triangle': AlertTriangle }[m.icon] || Search} label={m.label} value={m.value} sub={m.delta} tone={m.tone} />
          </div>
        ))}
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      {/* ---------- Overview ---------- */}
      <TabPanel id="overview" active={tab}>
        <div className="row g-3">
          <div className="col-lg-7">
            <Card>
              <CardTitle>Agent activity — last 14 days</CardTitle>
              <BarChartCard data={AGENT_ACTIVITY_30D} xKey="day" height={230}
                series={[{ key: 'jobs', name: 'Jobs found', color: '#2563eb' }, { key: 'matches', name: 'Matches', color: '#16a34a' }, { key: 'prepared', name: 'Prepared', color: '#7c3aed' }]} />
            </Card>
          </div>
          <div className="col-lg-5">
            <Card className="mb-3">
              <CardTitle>Job sources</CardTitle>
              {sources.map((s) => (
                <div key={s.name} className="d-flex align-items-center justify-content-between py-2" style={{ borderBottom: '1px solid var(--jh-border)', fontSize: '.85rem' }}>
                  <div><b style={{ color: 'var(--jh-navy)' }}>{s.name}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{s.frequency} · {s.found} found{s.errors ? ` · ${s.errors} error` : ''}</div></div>
                  <Switch checked={s.enabled} onChange={(v) => setSources((x) => x.map((i) => i.name === s.name ? { ...i, enabled: v } : i))} />
                </div>
              ))}
            </Card>
            <Card>
              <CardTitle>Latest activity</CardTitle>
              {AGENT_LOGS.slice(0, 4).map((l, i) => (
                <div key={i} className="jh-log-row">
                  <span className="jh-log-time">{l.time}</span>
                  <span className="jh-log-ico" style={{ background: `var(--jh-${l.tone}-soft)`, color: `var(--jh-${l.tone})` }}><Icon name={l.icon} size={14} /></span>
                  <span style={{ fontSize: '.83rem', color: 'var(--jh-text-2)' }}>{l.text}</span>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </TabPanel>

      {/* ---------- Logs ---------- */}
      <TabPanel id="logs" active={tab}>
        <Card>
          <CardTitle right={<button className="jh-btn jh-btn-outline jh-btn-sm" onClick={() => toast('Log export queued (demo).', 'info')}>Export</button>}>Execution logs</CardTitle>
          <div style={{ maxHeight: 520, overflowY: 'auto' }}>
            {AGENT_LOGS.map((l, i) => (
              <div key={i} className="jh-log-row">
                <span className="jh-log-time">{l.time}</span>
                <span className="jh-log-ico" style={{ background: `var(--jh-${l.tone}-soft)`, color: `var(--jh-${l.tone})` }}><Icon name={l.icon} size={14} /></span>
                <span style={{ fontSize: '.85rem', color: 'var(--jh-text-2)' }}>{l.text}</span>
              </div>
            ))}
            {[...AGENT_LOGS].reverse().map((l, i) => (
              <div key={'y' + i} className="jh-log-row">
                <span className="jh-log-time">{l.time}</span>
                <span className="jh-log-ico" style={{ background: `var(--jh-${l.tone}-soft)`, color: `var(--jh-${l.tone})` }}><Icon name={l.icon} size={14} /></span>
                <span style={{ fontSize: '.85rem', color: 'var(--jh-text-2)' }}>{l.text}</span>
              </div>
            ))}
          </div>
        </Card>
      </TabPanel>

      {/* ---------- Matches ---------- */}
      <TabPanel id="matches" active={tab}>
        <Card>
          <CardTitle>AI-proposed matches</CardTitle>
          <DataTable
            columns={[
              { key: 'candidate', label: 'Candidate' },
              { key: 'job', label: 'Job' },
              { key: 'score', label: 'Match Score', render: (r) => <span className="jh-match-badge" style={{ margin: 0 }}>{r.score}%</span> },
              { key: 'skills', label: 'Skills Matched' },
              { key: 'exp', label: 'Experience' },
              { key: 'loc', label: 'Location' },
              { key: 'status', label: 'Review', render: (r) => <Badge status={r.status} /> },
              { key: 'actions', label: 'Actions', render: (r) => (
                <div className="d-flex gap-1">
                  {r.status === 'Pending' && <>
                    <button className="jh-btn jh-btn-success jh-btn-sm" onClick={() => act(r, 'Approved')}>Approve</button>
                    <button className="jh-btn jh-btn-danger jh-btn-sm" onClick={() => act(r, 'Rejected')}>Reject</button>
                  </>}
                  <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="View" onClick={() => toast(`Candidate & job details for ${r.candidate} (demo).`, 'info')}><Eye size={13} /></button>
                </div>
              )},
            ]}
            rows={matches}
          />
        </Card>
      </TabPanel>

      {/* ---------- Prep queue ---------- */}
      <TabPanel id="queue" active={tab}>
        <Card>
          <CardTitle>Application preparation queue</CardTitle>
          <Note tone="blue" style={{ marginBottom: '1rem' }}>Nothing here is submitted automatically — every item requires admin approval first.</Note>
          <DataTable
            columns={[
              { key: 'candidate', label: 'Candidate' },
              { key: 'job', label: 'Job' },
              { key: 'type', label: 'Prepared' },
              { key: 'prepared', label: 'When' },
              { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
              { key: 'actions', label: 'Actions', render: (r) => (
                <div className="d-flex gap-1">
                  <button className="jh-icon-btn" style={{ width: 30, height: 30 }} title="Preview" onClick={() => setPreview(r)}><Eye size={13} /></button>
                  <button className="jh-btn jh-btn-success jh-btn-sm" onClick={() => queueAct(r, 'approve')}>Approve</button>
                  <button className="jh-btn jh-btn-danger jh-btn-sm" onClick={() => queueAct(r, 'reject')}>Reject</button>
                </div>
              )},
            ]}
            rows={queue}
          />
        </Card>
      </TabPanel>

      {/* ---------- Controls ---------- */}
      <TabPanel id="controls" active={tab}>
        <div className="row g-3">
          <div className="col-lg-6">
            <Card className="mb-3">
              <CardTitle>Agent controls</CardTitle>
              <div className="d-flex gap-2 flex-wrap">
                <button className="jh-btn jh-btn-success" onClick={() => setAgentStatus('Running')}><Play size={15} /> Start</button>
                <button className="jh-btn jh-btn-outline" onClick={() => setConfirmPause(true)}><Pause size={15} /> Pause</button>
                <button className="jh-btn jh-btn-primary" onClick={() => setAgentStatus('Running')}><Play size={15} /> Resume</button>
                <button className="jh-btn jh-btn-ghost" onClick={() => setAgentStatus('Needs Attention')}><AlertTriangle size={15} /> Flag Attention</button>
              </div>
            </Card>
            <Card className="mb-3">
              <CardTitle>Automation schedule</CardTitle>
              <Field label="Search frequency">
                <select className="jh-select" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
                  {['Every 1 hour', 'Every 3 hours', 'Every 6 hours', 'Every 12 hours', 'Every 24 hours'].map((f) => <option key={f}>{f}</option>)}
                </select>
              </Field>
              <Field label={`Matching threshold — ${threshold}%`} hint="Minimum match score before a candidate–job pair enters review.">
                <input type="range" min="50" max="95" value={threshold} onChange={(e) => setThreshold(e.target.value)} style={{ width: '100%', accentColor: 'var(--jh-blue)' }} />
              </Field>
              <button className="jh-btn jh-btn-primary" onClick={() => toast('Agent configuration saved (demo).', 'success')}>Save Configuration</button>
            </Card>
          </div>
          <div className="col-lg-6">
            <Card>
              <CardTitle>Execution summary</CardTitle>
              <div className="row g-2" style={{ fontSize: '.85rem' }}>
                {[
                  ['Jobs discovered (24h)', '142'], ['Jobs matched', '37'], ['Applications prepared', '21'],
                  ['Applications submitted', '17'], ['Errors', '2'], ['Avg run time', '10m 02s'],
                ].map(([k, v]) => (
                  <div key={k} className="col-6"><div className="jh-muted" style={{ fontSize: '.74rem' }}>{k}</div><b style={{ color: 'var(--jh-navy)', fontSize: '1.05rem' }}>{v}</b></div>
                ))}
              </div>
              <hr className="jh-divider" />
              <Note tone="amber"><AlertTriangle size={16} /> Agent controls are frontend demonstrations. Real automation requires backend workers and credentials — wire these to your orchestration API.</Note>
            </Card>
          </div>
        </div>
      </TabPanel>

      {/* Preview modal */}
      <Modal open={!!preview} onClose={() => setPreview(null)} title={`Application preview — ${preview?.candidate}`} size="lg"
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setPreview(null)}>Close</button><button className="jh-btn jh-btn-primary" onClick={() => { queueAct(preview, 'approve'); setPreview(null); }}>Approve for Submission</button></>}>
        {preview && (
          <>
            <div className="row g-3 mb-3" style={{ fontSize: '.86rem' }}>
              <div className="col-6"><span className="jh-muted">Candidate</span><br /><b style={{ color: 'var(--jh-navy)' }}>{preview.candidate}</b></div>
              <div className="col-6"><span className="jh-muted">Job</span><br /><b style={{ color: 'var(--jh-navy)' }}>{preview.job}</b></div>
              <div className="col-6"><span className="jh-muted">Type</span><br /><b style={{ color: 'var(--jh-navy)' }}>{preview.type}</b></div>
              <div className="col-6"><span className="jh-muted">Prepared</span><br /><b style={{ color: 'var(--jh-navy)' }}>{preview.prepared}</b></div>
            </div>
            <Field label="Cover letter draft"><textarea className="jh-textarea" rows={8} defaultValue={`Dear Hiring Manager,\n\nI am writing to express my strong interest in the ${preview.job} position. With my background and the skills highlighted in my CV, I believe I would be a valuable addition to your team.\n\nI have attached my CV for your review and would welcome the opportunity to discuss how my experience aligns with your needs.\n\nKind regards,\n${preview.candidate}`} readOnly /></Field>
            <div className="jh-note blue"><Icon name="info" size={16} /> Edit before approval in production — this preview is read-only demo content.</div>
          </>
        )}
      </Modal>

      <ConfirmDialog open={confirmPause} onClose={() => setConfirmPause(false)} onConfirm={() => setAgentStatus('Paused')}
        title="Pause AI agent" text="Pause the agent? Scheduled job discovery and matching will stop until resumed." confirmLabel="Pause Agent" />
    </div>
  );
}

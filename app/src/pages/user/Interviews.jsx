import React from 'react';
import { ExternalLink, CalendarCheck, Clock, Video, MapPin, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { INTERVIEWS, INTERVIEW_STATS, CURRENT_USER } from '../../data/index.js';
import { PageHeader, Card, StatCard, Badge, Icon, Note } from '../../components/ui.jsx';

export default function Interviews() {
  const upcoming = INTERVIEWS.filter((i) => i.status === 'Confirmed' || i.status === 'Pending Verification');
  const completed = INTERVIEWS.filter((i) => i.status === 'Completed');
  const remaining = CURRENT_USER.interviewsAllowed - CURRENT_USER.interviewsUsed;

  return (
    <div>
      <PageHeader title="Interviews" subtitle="Verified employer invitations — the moments that count." />

      <div className="jh-note amber mb-4" style={{ alignItems: 'center' }}>
        <AlertTriangle size={18} style={{ flex: 'none' }} />
        <span><b>Important:</b> only interviews verified by our team and confirmed by the employer count toward your plan allowance. Pending items are under review and are not yet confirmed.</span>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3"><StatCard icon={CalendarCheck} label="Total Secured" value={INTERVIEW_STATS.total} sub="verified interviews" tone="green" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={Clock} label="Remaining Allowance" value={remaining} sub="of plan limit" tone="violet" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={CalendarCheck} label="Upcoming" value={upcoming.filter((i) => i.status === 'Confirmed').length} sub="confirmed" tone="blue" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={CheckCircle2} label="Completed" value={INTERVIEW_STATS.completed} sub="interviews done" tone="cyan" /></div>
      </div>

      <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>Upcoming &amp; Pending</h3>
      <div className="d-flex flex-column gap-3 mb-4">
        {upcoming.map((iv) => (
          <Card key={iv.id} style={iv.status === 'Pending Verification' ? { borderColor: 'var(--jh-amber)' } : {}}>
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
              <div className="d-flex gap-3">
                <span className="jh-notif-ico" style={{ background: iv.status === 'Confirmed' ? 'var(--jh-green-soft)' : 'var(--jh-amber-soft)', color: iv.status === 'Confirmed' ? 'var(--jh-green)' : 'var(--jh-amber)' }}>
                  <Icon name={iv.type === 'Video call (Google Meet)' ? 'video' : 'map-pin'} size={18} />
                </span>
                <div>
                  <div className="d-flex align-items-center gap-2 flex-wrap">
                    <b style={{ fontSize: '1rem', color: 'var(--jh-navy)' }}>{iv.job}</b>
                    <Badge status={iv.status} />
                  </div>
                  <div className="jh-muted" style={{ fontSize: '.85rem' }}>{iv.company}</div>
                </div>
              </div>
              <Badge status={iv.status === 'Confirmed' ? 'Interview Invitation Received' : 'Under Review'} />
            </div>
            <div className="row g-3 mt-1" style={{ fontSize: '.86rem' }}>
              <div className="col-6 col-md-3"><span className="jh-muted d-block" style={{ fontSize: '.74rem' }}>Date</span><b style={{ color: 'var(--jh-navy)' }}>{iv.date || 'To be confirmed'}</b></div>
              <div className="col-6 col-md-3"><span className="jh-muted d-block" style={{ fontSize: '.74rem' }}>Time</span><b style={{ color: 'var(--jh-navy)' }}>{iv.time || '—'}</b></div>
              <div className="col-6 col-md-3"><span className="jh-muted d-block" style={{ fontSize: '.74rem' }}>Type</span><b style={{ color: 'var(--jh-navy)' }}>{iv.type}</b></div>
              <div className="col-6 col-md-3"><span className="jh-muted d-block" style={{ fontSize: '.74rem' }}>Counts toward allowance</span><b style={{ color: iv.counted ? 'var(--jh-green)' : 'var(--jh-amber)' }}>{iv.counted ? 'Yes' : 'Pending verification'}</b></div>
            </div>
            {iv.instructions && <p className="jh-muted" style={{ fontSize: '.82rem', marginTop: '.9rem', marginBottom: 0 }}><b style={{ color: 'var(--jh-text-2)' }}>Employer instructions:</b> {iv.instructions}</p>}
            {iv.link && (
              <div className="mt-3">
                <a href={iv.link} target="_blank" rel="noreferrer" className="jh-btn jh-btn-primary jh-btn-sm"><Video size={14} /> Join Meeting</a>
                <button className="jh-btn jh-btn-ghost jh-btn-sm" onClick={() => navigator.clipboard?.writeText(iv.link)}>Copy link</button>
              </div>
            )}
          </Card>
        ))}
      </div>

      <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>Completed</h3>
      <div className="d-flex flex-column gap-3">
        {completed.map((iv) => (
          <Card key={iv.id}>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
              <div>
                <b style={{ color: 'var(--jh-navy)' }}>{iv.job} — {iv.company}</b>
                <div className="jh-muted" style={{ fontSize: '.84rem' }}>{iv.date} · {iv.time} · {iv.type}</div>
              </div>
              <Badge status="Completed" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

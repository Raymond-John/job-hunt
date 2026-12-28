import React from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, CalendarCheck, Send, Briefcase, ArrowRight, ExternalLink } from 'lucide-react';
import { CURRENT_USER, APPLICATIONS, INTERVIEWS, USER_ACTIVITY, planById } from '../../data/index.js';
import { PageHeader, Card, CardTitle, StatCard, Badge, DataTable, Timeline, Progress, Icon } from '../../components/ui.jsx';

export default function Overview() {
  const remaining = CURRENT_USER.interviewsAllowed - CURRENT_USER.interviewsUsed;
  const upcoming = INTERVIEWS.filter((i) => i.status === 'Confirmed' && i.date);
  const submitted = APPLICATIONS.filter((a) => ['Submitted', 'Under Review', 'Interview Invitation Received', 'Rejected', 'Completed'].includes(a.status));

  return (
    <div>
      <PageHeader title={`Welcome back, ${CURRENT_USER.first}.`} subtitle="Here's what's happening with your job search today." />

      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3"><StatCard icon={CreditCard} label="Active Subscription" value={CURRENT_USER.plan} sub={CURRENT_USER.subscriptionStatus} tone="blue" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={CalendarCheck} label="Interviews Secured" value={CURRENT_USER.interviewsUsed} sub={`of ${CURRENT_USER.interviewsAllowed} allowed`} tone="green" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={Send} label="Remaining Interviews" value={remaining} sub="verified invitations left" tone="violet" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={Briefcase} label="Applications Submitted" value={submitted.length} sub={`${APPLICATIONS.length} total tracked`} tone="cyan" /></div>
      </div>

      <div className="row g-3">
        {/* Subscription progress */}
        <div className="col-lg-5">
          <Card className="h-100">
            <CardTitle right={<Link to="/dashboard/subscription" className="jh-btn jh-btn-ghost jh-btn-sm">Manage <ArrowRight size={14} /></Link>}>
              Subscription Progress
            </CardTitle>
            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="jh-company-logo" style={{ background: 'var(--jh-blue)' }}>{CURRENT_USER.plan[0]}</span>
              <div>
                <b style={{ color: 'var(--jh-navy)' }}>{planById(CURRENT_USER.planId).name} Plan</b>
                <div><Badge status={CURRENT_USER.subscriptionStatus} /></div>
              </div>
            </div>
            <div className="d-flex justify-content-between mb-1" style={{ fontSize: '.82rem' }}>
              <span className="jh-muted">Interview allowance</span>
              <b style={{ color: 'var(--jh-navy)' }}>{CURRENT_USER.interviewsUsed} / {CURRENT_USER.interviewsAllowed} used</b>
            </div>
            <Progress value={(CURRENT_USER.interviewsUsed / CURRENT_USER.interviewsAllowed) * 100} tone="green" height={10} />
            <div className="row g-2 mt-3" style={{ fontSize: '.82rem' }}>
              <div className="col-6"><span className="jh-muted">Renews</span><br /><b style={{ color: 'var(--jh-navy)' }}>Feb 2, 2027</b></div>
              <div className="col-6"><span className="jh-muted">Amount</span><br /><b style={{ color: 'var(--jh-navy)' }}>₦{planById(CURRENT_USER.planId).price.toLocaleString()}</b></div>
            </div>
          </Card>
        </div>

        {/* Upcoming interviews */}
        <div className="col-lg-7">
          <Card className="h-100">
            <CardTitle right={<Link to="/dashboard/interviews" className="jh-btn jh-btn-ghost jh-btn-sm">View all <ArrowRight size={14} /></Link>}>
              Upcoming Interviews
            </CardTitle>
            {upcoming.length ? upcoming.map((iv) => (
              <div key={iv.id} className="jh-notif" style={{ padding: '.8rem 0', borderBottom: '1px solid var(--jh-border)' }}>
                <span className="jh-notif-ico" style={{ background: 'var(--jh-green-soft)', color: 'var(--jh-green)' }}><Icon name="calendar-check" size={18} /></span>
                <div className="flex-grow-1 min-w-0">
                  <div className="jh-notif-title">{iv.job} — {iv.company}</div>
                  <div className="jh-notif-text">{iv.date} · {iv.time} · {iv.type}</div>
                </div>
                {iv.link && <a href={iv.link} target="_blank" rel="noreferrer" className="jh-btn jh-btn-outline jh-btn-sm"><ExternalLink size={13} /> Join</a>}
              </div>
            )) : <p className="jh-muted" style={{ fontSize: '.86rem' }}>No confirmed interviews scheduled.</p>}
            <Note_ />
          </Card>
        </div>
      </div>

      <div className="row g-3 mt-0">
        {/* Applications overview */}
        <div className="col-lg-7">
          <Card>
            <CardTitle right={<Link to="/dashboard/applications" className="jh-btn jh-btn-ghost jh-btn-sm">View all <ArrowRight size={14} /></Link>}>
              Application Overview
            </CardTitle>
            <DataTable
              columns={[
                { key: 'title', label: 'Job Title', render: (r) => <div><b style={{ fontSize: '.85rem', color: 'var(--jh-navy)' }}>{r.title}</b><div className="jh-muted" style={{ fontSize: '.74rem' }}>{r.company}</div></div> },
                { key: 'location', label: 'Location' },
                { key: 'applied', label: 'Applied' },
                { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
                { key: 'view', label: '', render: () => <Link to="/dashboard/applications" className="jh-btn jh-btn-ghost jh-btn-sm">Details</Link> },
              ]}
              rows={APPLICATIONS.slice(0, 5)}
            />
          </Card>
        </div>

        {/* Recent activity */}
        <div className="col-lg-5">
          <Card className="h-100">
            <CardTitle>Recent Activity</CardTitle>
            <Timeline steps={USER_ACTIVITY.map((a) => ({ label: a.text, date: a.time, done: a.done, current: a.current }))} />
          </Card>
        </div>
      </div>
    </div>
  );
}
function Note_() {
  return <p className="jh-hint2 mt-3 mb-0">Only verified employer invitations appear here and count toward your allowance.</p>;
}

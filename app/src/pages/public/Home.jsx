import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, SearchCheck, Sparkles, Briefcase, CalendarCheck, Users,
  ChevronDown, Star,
} from 'lucide-react';
import {
  STATS, STATS_NOTE, HOW_STEPS, BENEFITS, TESTIMONIALS, TESTIMONIAL_NOTE, FAQS, JOBS,
} from '../../data/index.js';
import { Icon, Badge, Card } from '../../components/ui.jsx';

const STAT_ICONS = { search: SearchCheck, 'file-text': Briefcase, users: Users, 'calendar-check': CalendarCheck };

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="jh-hero">
        <div className="jh-hero-glow g1" /><div className="jh-hero-glow g2" />
        <div className="jh-container jh-hero-grid">
          <div>
            <span className="jh-eyebrow"><Sparkles size={14} /> AI-Powered Job Hunting</span>
            <h1>Your Next Career Opportunity<br />Starts <em>Here</em>.</h1>
            <p className="jh-hero-sub">
              Let intelligent job-hunting technology help you discover suitable opportunities,
              prepare applications and secure interviews without navigating the job market alone.
            </p>
            <div className="jh-hero-cta">
              <Link to="/register" className="jh-btn jh-btn-primary jh-btn-lg">Get Started <ArrowRight size={17} /></Link>
              <Link to="/how-it-works" className="jh-btn jh-btn-outline jh-btn-lg">Explore How It Works</Link>
            </div>
            <div className="jh-hero-note"><Icon name="shield-check" size={14} /> Verified interview invitations only · Human team supervision</div>
          </div>

          {/* Dashboard preview mock */}
          <div className="jh-hero-visual">
            <div className="jh-dash-mock">
              <div className="jh-mock-bar"><i /><i /><i /><span>dashboard.jobhunt.app</span></div>
              <div className="jh-mock-body">
                <div className="jh-mock-side">
                  {[0, 1, 2, 3].map((i) => <span key={i} className={i === 0 ? 'on' : ''} />)}
                </div>
                <div className="jh-mock-main">
                  <div className="jh-mock-head"><b>Welcome back, Amara</b><span className="jh-badge blue">Advanced</span></div>
                  <div className="jh-mock-stats">
                    {[
                      ['Interviews', '1 / 2'], ['Applications', '5'], ['Matches', '12'], ['Replies', '3'],
                    ].map(([l, v]) => (
                      <div key={l} className="jh-mock-stat"><small>{l}</small><b>{v}</b></div>
                    ))}
                  </div>
                  <div className="jh-mock-row">
                    <div className="jh-mock-job"><b>Frontend Developer (React)</b><span>Cloudnine Systems · Remote · 97%</span></div>
                    <span className="jh-badge green">Interview</span>
                  </div>
                  <div className="jh-mock-row">
                    <div className="jh-mock-job"><b>Junior Data Analyst</b><span>Meridian Analytics · Remote · 91%</span></div>
                    <span className="jh-badge amber">Under Review</span>
                  </div>
                  <div className="jh-mock-progress"><i style={{ width: '50%' }} /></div>
                  <small className="jh-muted">Interview allowance: 1 of 2 used</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="jh-section" style={{ paddingTop: 0 }}>
        <div className="jh-container">
          <div className="jh-stats-band">
            {STATS.map((s) => {
              const I = STAT_ICONS[s.icon] || Briefcase;
              return (
                <div key={s.label} className="jh-stat-item">
                  <I size={20} style={{ color: 'var(--jh-blue)' }} />
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              );
            })}
          </div>
          <p className="jh-muted" style={{ fontSize: '.76rem', textAlign: 'center' }}>{STATS_NOTE}</p>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="jh-section jh-section-alt" id="how">
        <div className="jh-container">
          <div className="text-center" style={{ maxWidth: 640, margin: '0 auto 3rem' }}>
            <span className="jh-eyebrow"><span className="jh-eyebrow-rule" /><Icon name="sparkles" size={13} /> Simple Process</span>
            <h2 className="jh-h2">How JobHunt <em>Works</em></h2>
            <p className="jh-lead">Four steps between you and your next interview.</p>
          </div>
          <div className="jh-steps-grid">
            {HOW_STEPS.map((s, i) => (
              <Card key={s.title} hover className="jh-step-card">
                <div className="jh-step-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="jh-step-ico"><Icon name={s.icon} size={22} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Benefits ---------- */}
      <section className="jh-section">
        <div className="jh-container">
          <div className="jh-split">
            <div>
              <span className="jh-eyebrow"><span className="jh-eyebrow-rule" /><Icon name="sparkles" size={13} /> Why JobHunt</span>
              <h2 className="jh-h2">Everything you need to <em>land the interview</em></h2>
              <p className="jh-lead">From discovery to the interview room, the platform handles the heavy lifting while you focus on preparing.</p>
              <Link to="/register" className="jh-btn jh-btn-primary">Start Your Journey <ArrowRight size={16} /></Link>
            </div>
            <div className="jh-benefits-grid">
              {BENEFITS.map((b) => (
                <div key={b.title} className="jh-benefit">
                  <span className="jh-benefit-ico"><Icon name={b.icon} size={18} /></span>
                  <div><b>{b.title}</b><p>{b.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Sample matches ---------- */}
      <section className="jh-section jh-section-alt">
        <div className="jh-container">
          <div className="text-center" style={{ maxWidth: 640, margin: '0 auto 3rem' }}>
            <span className="jh-eyebrow"><span className="jh-eyebrow-rule" /><Icon name="briefcase" size={13} /> Live Matching</span>
            <h2 className="jh-h2">Opportunities matched to <em>your profile</em></h2>
            <p className="jh-lead">A sample of the roles our agent surfaces for a typical member — demo listings only.</p>
          </div>
          <div className="jh-jobs-grid">
            {JOBS.slice(0, 3).map((j) => (
              <Card key={j.id} hover>
                <div className="jh-job-head">
                  <span className="jh-company-logo">{j.company.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                  <div className="min-w-0"><b style={{ fontSize: '.92rem' }}>{j.title}</b><small className="jh-muted d-block">{j.company}</small></div>
                  <span className="jh-match-badge">{j.match}%</span>
                </div>
                <p style={{ fontSize: '.84rem', color: 'var(--jh-text-2)', margin: '0 0 .8rem' }}>{j.desc.slice(0, 110)}…</p>
                <div className="jh-job-meta">
                  <span><Icon name="map-pin" size={13} /> {j.location}</span>
                  <span><Icon name="briefcase" size={13} /> {j.type}</span>
                  <Badge status={j.status} />
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link to="/pricing" className="jh-btn jh-btn-outline">View Pricing & Plans <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="jh-section">
        <div className="jh-container">
          <div className="text-center" style={{ maxWidth: 640, margin: '0 auto 3rem' }}>
            <span className="jh-eyebrow"><span className="jh-eyebrow-rule" /><Icon name="star" size={13} /> Testimonials</span>
            <h2 className="jh-h2">What members <em>say</em></h2>
          </div>
          <div className="jh-testi-grid">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="jh-testi-card">
                <div className="jh-testi-stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={15} fill="currentColor" />)}</div>
                <p>“{t.quote}”</p>
                <div className="jh-testi-who"><b>{t.name}</b><span>{t.role}</span></div>
              </Card>
            ))}
          </div>
          <p className="jh-muted" style={{ fontSize: '.76rem', textAlign: 'center', marginTop: '1.2rem' }}>{TESTIMONIAL_NOTE}</p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="jh-section jh-section-alt" id="faq">
        <div className="jh-container" style={{ maxWidth: 860 }}>
          <div className="text-center" style={{ marginBottom: '2.6rem' }}>
            <span className="jh-eyebrow"><span className="jh-eyebrow-rule" /><Icon name="message-circle" size={13} /> FAQ</span>
            <h2 className="jh-h2">Questions, <em>answered</em></h2>
          </div>
          <div className="jh-faq-list">
            {FAQS.map((f, i) => (
              <div key={i} className={`jh-faq-item ${openFaq === i ? 'open' : ''}`}>
                <button className="jh-faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{f.q}</span><ChevronDown size={18} />
                </button>
                {openFaq === i && <div className="jh-faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="jh-section">
        <div className="jh-container">
          <div className="jh-cta-band">
            <div>
              <span className="jh-eyebrow" style={{ color: '#cfe0ff' }}><Sparkles size={14} /> Ready when you are</span>
              <h2>Take the Next Step in Your Career.</h2>
              <p>Join thousands of job seekers letting intelligent technology work the market for them.</p>
            </div>
            <div className="jh-cta-actions">
              <Link to="/register" className="jh-btn jh-btn-lg" style={{ background: '#fff', color: 'var(--jh-navy)' }}>Get Started Today <ArrowRight size={17} /></Link>
              <Link to="/pricing" className="jh-btn jh-btn-lg jh-btn-outline" style={{ borderColor: 'rgba(255,255,255,.4)', color: '#fff' }}>See Pricing</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

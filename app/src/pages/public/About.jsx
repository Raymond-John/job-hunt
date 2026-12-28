import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Users, ShieldCheck, Lightbulb } from 'lucide-react';
import { Icon } from '../../components/ui.jsx';

const VALUES = [
  { icon: Target, title: 'Candidate-first', text: 'Every feature is designed around the job seeker — transparency over hype, outcomes over activity.' },
  { icon: Lightbulb, title: 'AI with judgment', text: 'Machine matching scaled by human review. The agent finds; people decide.' },
  { icon: ShieldCheck, title: 'Trust by verification', text: 'No interview counts until our team verifies it with the employer. No exceptions.' },
  { icon: Users, title: 'Built in Nigeria, for Nigeria', text: 'Pricing in Naira, support in your timezone, and roles that match the local market.' },
];

export default function About() {
  return (
    <div>
      <section className="jh-section">
        <div className="jh-container" style={{ maxWidth: 860 }}>
          <span className="jh-eyebrow"><Icon name="sparkles" size={13} /> About Us</span>
          <h1 className="jh-h2" style={{ marginTop: '.8rem', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)' }}>
            We believe job hunting should work <em>for</em> you.
          </h1>
          <p className="jh-lead" style={{ marginTop: '1rem' }}>
            JobHunt is a subscription platform that combines AI-powered job discovery with a
            professional team that prepares applications and verifies interview invitations.
            We exist because the job market is noisy — and candidates deserve a calmer way through it.
          </p>
        </div>
      </section>

      <section className="jh-section jh-section-alt">
        <div className="jh-container">
          <div className="text-center" style={{ maxWidth: 600, margin: '0 auto 3rem' }}>
            <h2 className="jh-h2">Our <em>values</em></h2>
          </div>
          <div className="jh-benefits-grid">
            {VALUES.map((v) => (
              <div key={v.title} className="jh-benefit">
                <span className="jh-benefit-ico"><v.icon size={18} /></span>
                <div><b>{v.title}</b><p>{v.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="jh-section">
        <div className="jh-container" style={{ maxWidth: 720 }}>
          <div className="jh-card jh-card-pad" style={{ textAlign: 'center' }}>
            <h2 className="jh-h2" style={{ fontSize: '1.5rem' }}>Our commitment</h2>
            <p style={{ color: 'var(--jh-muted)', fontSize: '.92rem' }}>
              We do not guarantee employment — no honest platform can. What we guarantee is
              process: transparent matching, professionally prepared applications, and verified
              interview invitations tracked in your dashboard.
            </p>
            <Link to="/register" className="jh-btn jh-btn-primary">Experience the difference <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

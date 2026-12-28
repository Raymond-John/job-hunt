import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOW_STEPS, BENEFITS } from '../../data/index.js';
import { Icon } from '../../components/ui.jsx';

export default function HowItWorks() {
  return (
    <div>
      <section className="jh-section">
        <div className="jh-container" style={{ maxWidth: 900, textAlign: 'center' }}>
          <span className="jh-eyebrow"><Icon name="sparkles" size={13} /> How It Works</span>
          <h1 className="jh-h2" style={{ marginTop: '.8rem' }}>From signup to <em>interview</em>, in four steps</h1>
          <p className="jh-lead" style={{ margin: '0 auto 3rem' }}>
            JobHunt combines AI matching with a human team that reviews every application
            and verifies every employer invitation before it reaches you.
          </p>
          <div className="jh-steps-grid" style={{ gridTemplateColumns: '1fr 1fr', maxWidth: 900, margin: '0 auto' }}>
            {HOW_STEPS.map((s, i) => (
              <div key={s.title} className="jh-card jh-card-pad jh-card-hover" style={{ position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '.9rem', right: '1.1rem', fontSize: '2.4rem', fontWeight: 800, color: 'var(--jh-blue-soft)', lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</div>
                <div className="jh-step-ico"><Icon name={s.icon} size={22} /></div>
                <h3 style={{ fontSize: '1rem' }}>{s.title}</h3>
                <p style={{ fontSize: '.86rem', color: 'var(--jh-muted)', margin: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="jh-section jh-section-alt">
        <div className="jh-container">
          <div className="text-center" style={{ maxWidth: 620, margin: '0 auto 3rem' }}>
            <span className="jh-eyebrow"><Icon name="shield-check" size={13} /> What makes us different</span>
            <h2 className="jh-h2">AI speed, <em>human accountability</em></h2>
          </div>
          <div className="jh-benefits-grid" style={{ maxWidth: 1000, margin: '0 auto' }}>
            {BENEFITS.map((b) => (
              <div key={b.title} className="jh-benefit">
                <span className="jh-benefit-ico"><Icon name={b.icon} size={18} /></span>
                <div><b>{b.title}</b><p>{b.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="jh-section">
        <div className="jh-container">
          <div className="jh-cta-band">
            <div>
              <h2>Ready to see it in action?</h2>
              <p>Create your account and choose a plan — our team takes it from there.</p>
            </div>
            <div className="jh-cta-actions">
              <Link to="/register" className="jh-btn jh-btn-lg" style={{ background: '#fff', color: 'var(--jh-navy)' }}>Get Started <ArrowRight size={17} /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

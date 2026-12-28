import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { PLANS } from '../../data/index.js';
import { Icon, Note } from '../../components/ui.jsx';

export default function Pricing() {
  return (
    <div>
      <section className="jh-section">
        <div className="jh-container" style={{ maxWidth: 1000, textAlign: 'center' }}>
          <span className="jh-eyebrow"><Icon name="credit-card" size={13} /> Pricing</span>
          <h1 className="jh-h2" style={{ marginTop: '.8rem' }}>Simple plans, <em>real outcomes</em></h1>
          <p className="jh-lead" style={{ margin: '0 auto 2rem' }}>
            Every plan includes personalized matching, application preparation and tracking.
            You pay for interview opportunities — not promises.
          </p>
          <Note tone="blue" style={{ maxWidth: 640, margin: '0 auto 2.5rem' }}>
            Payments are processed securely via Paystack. A successful interview is one verified
            by our team and confirmed by the employer. Employment is never guaranteed.
          </Note>
          <div className="jh-jobs-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {PLANS.map((p) => (
              <div key={p.id} className={`jh-card jh-card-pad jh-plan ${p.featured ? 'jh-plan-featured' : ''}`} style={{ position: 'relative' }}>
                {p.featured && <span className="jh-plan-ribbon">Recommended</span>}
                <h3 style={{ fontSize: '1.05rem', marginBottom: '.2rem' }}>{p.name}</h3>
                <div className="jh-plan-price">₦{p.price.toLocaleString()}</div>
                <div className="jh-muted" style={{ fontSize: '.8rem', marginBottom: '1rem' }}>{p.interviews} successful interview{p.interviews > 1 ? 's' : ''}</div>
                <ul>
                  {p.features.map((f) => <li key={f}><Check size={15} /> {f}</li>)}
                </ul>
                <Link to="/register" className={`jh-btn ${p.featured ? 'jh-btn-primary' : 'jh-btn-outline'} jh-btn-block`}>Get Started</Link>
              </div>
            ))}
          </div>
          <p className="jh-muted" style={{ fontSize: '.8rem', marginTop: '1.5rem' }}>
            Need a custom plan for a team? <Link to="/contact">Talk to us</Link>.
          </p>
        </div>
      </section>

      <section className="jh-section jh-section-alt">
        <div className="jh-container" style={{ maxWidth: 760 }}>
          <h2 className="jh-h2">Pricing <em>questions</em></h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {[
              ['When does my subscription start?', 'Immediately after successful payment. Your dashboard activates and our team begins matching.'],
              ['What if I don’t use all my interviews?', 'Unused interview opportunities remain available for the duration of your subscription term.'],
              ['Can I upgrade later?', 'Yes — you can upgrade your plan at any time from your subscription page.'],
              ['Is there a refund?', 'Refunds follow our Refund Policy. See the footer link for full terms.'],
            ].map(([q, a], i) => (
              <div key={i} className="jh-card jh-card-pad">
                <b style={{ fontSize: '.92rem', color: 'var(--jh-navy)' }}>{q}</b>
                <p style={{ fontSize: '.85rem', color: 'var(--jh-muted)', margin: '.4rem 0 0' }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

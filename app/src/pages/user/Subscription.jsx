import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, CreditCard, ShieldCheck, XCircle, Loader2 } from 'lucide-react';
import { CURRENT_USER, PLANS, USER_PAYMENTS, planById } from '../../data/index.js';
import { PageHeader, Card, CardTitle, Badge, DataTable, Modal, Field, Note, Icon, useToast, Progress } from '../../components/ui.jsx';

/* Paystack checkout placeholder — real integration happens server-side. */
function CheckoutModal({ plan, open, onClose }) {
  const [step, setStep] = useState('form'); // form | processing | success | failed
  const toast = useToast();
  const [email, setEmail] = useState(CURRENT_USER.email);
  const close = () => { setStep('form'); onClose(); };

  const pay = () => {
    setStep('processing');
    // Simulated gateway round-trip ONLY for UX demonstration —
    // production wires this to Paystack's popup/inline JS + webhook verify.
    setTimeout(() => setStep(Math.random() > 0.15 ? 'success' : 'failed'), 1800);
  };

  return (
    <Modal open={open} onClose={close} title={`Checkout — ${plan.name} Plan`} size="lg"
      footer={step === 'form' && <>
        <button className="jh-btn jh-btn-ghost" onClick={close}>Cancel</button>
        <button className="jh-btn jh-btn-primary" onClick={pay}><CreditCard size={15} /> Pay ₦{plan.price.toLocaleString()}</button>
      </>}
    >
      {step === 'form' && (
        <>
          <Note tone="blue"><Icon name="info" size={16} /> This is a Paystack checkout placeholder. In production, payment is initialized via the Paystack API and confirmed by webhook — never by the browser alone.</Note>
          <div className="row g-3 mt-1">
            <div className="col-sm-6"><Field label="Plan"><input className="jh-input" value={`${plan.name} — ₦${plan.price.toLocaleString()}`} disabled /></Field></div>
            <div className="col-sm-6"><Field label="Payer Email" required><input type="email" className="jh-input" value={email} onChange={(e) => setEmail(e.target.value)} /></Field></div>
            <div className="col-12"><Field label="Payment Method"><select className="jh-select"><option>Paystack — Card / Bank Transfer / USSD</option></select></Field></div>
          </div>
          <div className="jh-card" style={{ padding: '1rem', background: 'var(--jh-surface-2)' }}>
            <div className="d-flex justify-content-between" style={{ fontSize: '.88rem' }}><span>Subtotal</span><b>₦{plan.price.toLocaleString()}</b></div>
            <div className="d-flex justify-content-between" style={{ fontSize: '.88rem' }}><span>VAT (0%)</span><b>₦0</b></div>
            <hr className="jh-divider" />
            <div className="d-flex justify-content-between"><b>Total</b><b style={{ color: 'var(--jh-blue)' }}>₦{plan.price.toLocaleString()}</b></div>
          </div>
        </>
      )}
      {step === 'processing' && (
        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
          <Loader2 size={44} className="jh-spin" style={{ color: 'var(--jh-blue)', marginBottom: '1rem' }} />
          <h3>Processing payment…</h3>
          <p className="jh-muted" style={{ fontSize: '.88rem' }}>Connecting to Paystack. Do not close this window.</p>
        </div>
      )}
      {step === 'success' && (
        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--jh-green-soft)', color: 'var(--jh-green)', display: 'grid', placeItems: 'center', margin: '0 auto 1rem' }}><Check size={30} /></div>
          <h3>Payment received</h3>
          <p className="jh-muted" style={{ fontSize: '.88rem' }}>Your subscription will activate once the payment is verified server-side. (Demo — no real charge was made.)</p>
          <button className="jh-btn jh-btn-primary" onClick={() => { close(); toast('Subscription activation pending verification.', 'info'); }}>Done</button>
        </div>
      )}
      {step === 'failed' && (
        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--jh-red-soft)', color: 'var(--jh-red)', display: 'grid', placeItems: 'center', margin: '0 auto 1rem' }}><XCircle size={30} /></div>
          <h3>Payment failed</h3>
          <p className="jh-muted" style={{ fontSize: '.88rem' }}>The transaction could not be completed. No amount was charged. Please try again or use a different method.</p>
          <button className="jh-btn jh-btn-outline" onClick={() => setStep('form')}>Try Again</button>
        </div>
      )}
    </Modal>
  );
}

export default function Subscription() {
  const toast = useToast();
  const [checkout, setCheckout] = useState(null);
  const current = planById(CURRENT_USER.planId);
  const remaining = CURRENT_USER.interviewsAllowed - CURRENT_USER.interviewsUsed;

  return (
    <div>
      <PageHeader title="My Subscription" subtitle="Manage your plan, interview allowance and payment history." />

      {/* Current plan */}
      <Card className="mb-4">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <span className="jh-company-logo" style={{ background: 'var(--jh-blue)', width: 52, height: 52, fontSize: '1rem' }}>{current.name[0]}</span>
            <div>
              <div className="d-flex align-items-center gap-2"><b style={{ fontSize: '1.15rem', color: 'var(--jh-navy)' }}>{current.name} Plan</b><Badge status={CURRENT_USER.subscriptionStatus} /></div>
              <div className="jh-muted" style={{ fontSize: '.84rem' }}>₦{current.price.toLocaleString()} · renews Feb 2, 2027</div>
            </div>
          </div>
          <div className="d-flex gap-2">
            <button className="jh-btn jh-btn-outline" onClick={() => document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })}>Change Plan</button>
            <button className="jh-btn jh-btn-ghost jh-btn-sm" onClick={() => toast('Auto-renewal cancellation requested (demo).', 'info')}>Cancel renewal</button>
          </div>
        </div>
        <hr className="jh-divider" />
        <div className="row g-3">
          <div className="col-md-4">
            <div className="jh-muted" style={{ fontSize: '.78rem' }}>Interview allowance</div>
            <b style={{ fontSize: '1.3rem', color: 'var(--jh-navy)' }}>{CURRENT_USER.interviewsUsed} / {CURRENT_USER.interviewsAllowed}</b>
            <Progress value={(CURRENT_USER.interviewsUsed / CURRENT_USER.interviewsAllowed) * 100} tone="green" height={8} />
          </div>
          <div className="col-md-4"><div className="jh-muted" style={{ fontSize: '.78rem' }}>Remaining interviews</div><b style={{ fontSize: '1.3rem', color: 'var(--jh-navy)' }}>{remaining}</b></div>
          <div className="col-md-4"><div className="jh-muted" style={{ fontSize: '.78rem' }}>Next billing date</div><b style={{ fontSize: '1.3rem', color: 'var(--jh-navy)' }}>Feb 2, 2027</b></div>
        </div>
      </Card>

      {/* Plans */}
      <h3 id="plans" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>All plans</h3>
      <div className="jh-jobs-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '2rem' }}>
        {PLANS.map((p) => (
          <div key={p.id} className={`jh-card jh-card-pad jh-plan ${p.featured ? 'jh-plan-featured' : ''}`} style={{ position: 'relative' }}>
            {p.featured && <span className="jh-plan-ribbon">Recommended</span>}
            {p.id === CURRENT_USER.planId && <span className="jh-plan-ribbon" style={{ background: 'var(--jh-green)' }}>Current</span>}
            <h3 style={{ fontSize: '1.05rem' }}>{p.name}</h3>
            <div className="jh-plan-price">₦{p.price.toLocaleString()}</div>
            <div className="jh-muted" style={{ fontSize: '.8rem', marginBottom: '1rem' }}>{p.interviews} interview{p.interviews > 1 ? 's' : ''}</div>
            <ul>{p.features.map((ft) => <li key={ft}><Check size={15} /> {ft}</li>)}</ul>
            {p.id === CURRENT_USER.planId
              ? <button className="jh-btn jh-btn-outline jh-btn-block" disabled>Current Plan</button>
              : <button className="jh-btn jh-btn-primary jh-btn-block" onClick={() => setCheckout(p)}>
                  {p.price > current.price ? 'Upgrade' : 'Switch'} — ₦{p.price.toLocaleString()}
                </button>}
          </div>
        ))}
      </div>

      {/* Payment history */}
      <Card>
        <CardTitle>Payment History</CardTitle>
        <DataTable
          columns={[
            { key: 'ref', label: 'Reference', render: (r) => <b style={{ fontSize: '.8rem' }}>{r.ref}</b> },
            { key: 'date', label: 'Date' },
            { key: 'amount', label: 'Amount', render: (r) => `₦${r.amount.toLocaleString()}` },
            { key: 'method', label: 'Method' },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
          ]}
          rows={USER_PAYMENTS}
          empty="No payments yet."
        />
      </Card>

      {checkout && <CheckoutModal plan={checkout} open onClose={() => setCheckout(null)} />}
    </div>
  );
}

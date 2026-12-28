import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Icon, Field, Note, useToast } from '../../components/ui.jsx';

export default function Contact() {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email.';
    if (!form.message.trim()) errs.message = 'Message is required.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); toast('Message sent — we will reply within 24 hours.', 'success'); }, 900);
  };

  return (
    <div className="jh-section">
      <div className="jh-container">
        <div className="text-center" style={{ maxWidth: 640, margin: '0 auto 3rem' }}>
          <span className="jh-eyebrow"><Icon name="message-circle" size={13} /> Contact</span>
          <h1 className="jh-h2">We’d love to <em>hear from you</em></h1>
          <p className="jh-lead" style={{ margin: '0 auto' }}>Questions about plans, referrals or partnerships? Send us a message.</p>
        </div>
        <div className="jh-split" style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div>
            <div className="jh-card jh-card-pad" style={{ marginBottom: '1rem' }}>
              <b style={{ fontSize: '.95rem', color: 'var(--jh-navy)' }}>Reach us directly</b>
              <div style={{ display: 'grid', gap: '.9rem', marginTop: '1rem', fontSize: '.88rem', color: 'var(--jh-text-2)' }}>
                <span style={{ display: 'flex', gap: '.7rem', alignItems: 'center' }}><Mail size={17} style={{ color: 'var(--jh-blue)' }} /> hello@jobhunt.example</span>
                <span style={{ display: 'flex', gap: '.7rem', alignItems: 'center' }}><Phone size={17} style={{ color: 'var(--jh-blue)' }} /> +234 700 000 0000</span>
                <span style={{ display: 'flex', gap: '.7rem', alignItems: 'center' }}><MapPin size={17} style={{ color: 'var(--jh-blue)' }} /> Lagos, Nigeria</span>
              </div>
            </div>
            <Note tone="blue"><Icon name="clock" size={16} /> Support hours: Monday – Saturday, 9:00 AM – 6:00 PM WAT.</Note>
          </div>
          <div className="jh-card jh-card-pad">
            {sent ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--jh-green-soft)', color: 'var(--jh-green)', display: 'grid', placeItems: 'center', margin: '0 auto 1rem' }}><Send size={26} /></div>
                <h3>Message sent</h3>
                <p className="jh-muted" style={{ fontSize: '.9rem' }}>Thanks for reaching out — our team will get back to you shortly.</p>
                <button className="jh-btn jh-btn-outline" onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="row g-3">
                  <div className="col-sm-6"><Field label="Full Name" required error={errors.name}><input className={`jh-input ${errors.name ? 'is-invalid' : ''}`} value={form.name} onChange={set('name')} placeholder="Your name" /></Field></div>
                  <div className="col-sm-6"><Field label="Email" required error={errors.email}><input type="email" className={`jh-input ${errors.email ? 'is-invalid' : ''}`} value={form.email} onChange={set('email')} placeholder="you@example.com" /></Field></div>
                </div>
                <Field label="Subject"><input className="jh-input" value={form.subject} onChange={set('subject')} placeholder="How can we help?" /></Field>
                <Field label="Message" required error={errors.message}><textarea className={`jh-textarea ${errors.message ? 'is-invalid' : ''}`} rows={5} value={form.message} onChange={set('message')} placeholder="Tell us more…" /></Field>
                <button type="submit" className="jh-btn jh-btn-primary jh-btn-block" disabled={loading}>{loading ? 'Sending…' : 'Send Message'} <Send size={15} /></button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

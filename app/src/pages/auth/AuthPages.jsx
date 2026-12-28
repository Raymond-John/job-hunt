import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, CheckCircle2, MailCheck } from 'lucide-react';
import { Field, Icon, useToast } from '../../components/ui.jsx';

/* ---------- shared bits ---------- */
function PwInput({ value, onChange, error, placeholder = 'Password' }) {
  const [show, setShow] = useState(false);
  return (
    <div className="jh-input-icon">
      <input type={show ? 'text' : 'password'} className={`jh-input ${error ? 'is-invalid' : ''}`}
        value={value} onChange={onChange} placeholder={placeholder} />
      <button type="button" className="jh-eye" onClick={() => setShow((v) => !v)} aria-label={show ? 'Hide password' : 'Show password'}>
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}
function Strength({ pw }) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  return (
    <div>
      <div className="jh-strength" data-level={pw ? score : 0}><span /><span /><span /><span /></div>
      {pw && <div className="jh-hint2" style={{ color: score <= 1 ? 'var(--jh-red)' : score === 2 ? 'var(--jh-amber)' : 'var(--jh-green)' }}>{labels[score]} password</div>}
    </div>
  );
}
const emailOk = (e) => /^\S+@\S+\.\S+$/.test(e);

/* ---------- Login ---------- */
export function Login() {
  const [f, setF] = useState({ email: '', password: '' });
  const [errs, setErrs] = useState({});
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!emailOk(f.email)) er.email = 'Enter a valid email address.';
    if (!f.password) er.password = 'Password is required.';
    setErrs(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); toast('Welcome back! (demo sign-in)', 'success'); navigate('/dashboard'); }, 900);
  };
  return (
    <div className="jh-auth-box">
      <h1>Welcome back</h1>
      <p className="sub">Sign in to your JobHunt dashboard.</p>
      <form onSubmit={submit} noValidate>
        <Field label="Email Address" required error={errs.email}>
          <input type="email" className={`jh-input ${errs.email ? 'is-invalid' : ''}`} value={f.email} onChange={set('email')} placeholder="you@example.com" />
        </Field>
        <Field label="Password" required error={errs.password}>
          <PwInput value={f.password} onChange={set('password')} error={errs.password} />
        </Field>
        <div className="d-flex justify-content-between align-items-center mb-3" style={{ fontSize: '.84rem' }}>
          <label className="jh-check"><input type="checkbox" /> Remember me</label>
          <Link to="/forgot-password" style={{ fontSize: '.84rem' }}>Forgot password?</Link>
        </div>
        <button className="jh-btn jh-btn-primary jh-btn-block jh-btn-lg" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign In'} <ArrowRight size={16} />
        </button>
      </form>
      <p className="jh-muted" style={{ fontSize: '.85rem', marginTop: '1.4rem', textAlign: 'center' }}>
        New to JobHunt? <Link to="/register" style={{ fontWeight: 600 }}>Create an account</Link>
      </p>
      <p className="jh-muted" style={{ fontSize: '.76rem', textAlign: 'center', marginTop: '.8rem' }}>
        Demo build — any valid credentials sign you in.
      </p>
    </div>
  );
}

/* ---------- Register ---------- */
export function Register() {
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '', confirm: '', referral: '', terms: false });
  const [errs, setErrs] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const toast = useToast();
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = 'Enter your full name.';
    if (!emailOk(f.email)) er.email = 'Enter a valid email address.';
    if (!/^[\d\s+()-]{7,}$/.test(f.phone)) er.phone = 'Enter a valid phone number.';
    if (f.password.length < 8) er.password = 'Password must be at least 8 characters.';
    if (f.confirm !== f.password) er.confirm = 'Passwords do not match.';
    if (!f.terms) er.terms = 'You must accept the Terms and Privacy Policy.';
    setErrs(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); toast('Account created — check your email to verify.', 'success'); }, 1100);
  };
  if (done) {
    return (
      <div className="jh-auth-box" style={{ textAlign: 'center' }}>
        <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'var(--jh-blue-soft)', color: 'var(--jh-blue)', display: 'grid', placeItems: 'center', margin: '0 auto 1.2rem' }}><MailCheck size={30} /></div>
        <h1>Check your email</h1>
        <p className="sub">We sent a verification link to <b>{f.email}</b>. Verify your account to continue.</p>
        <Link to="/verify-email" className="jh-btn jh-btn-primary jh-btn-block">Go to Verification <ArrowRight size={16} /></Link>
        <p className="jh-muted" style={{ fontSize: '.82rem', marginTop: '1rem' }}>Demo mode — verification is simulated.</p>
      </div>
    );
  }
  return (
    <div className="jh-auth-box">
      <h1>Create your account</h1>
      <p className="sub">Start your job-hunting journey in minutes.</p>
      <form onSubmit={submit} noValidate>
        <Field label="Full Name" required error={errs.name}>
          <input className={`jh-input ${errs.name ? 'is-invalid' : ''}`} value={f.name} onChange={set('name')} placeholder="Amara Nwosu" />
        </Field>
        <div className="row g-3">
          <div className="col-sm-6">
            <Field label="Email Address" required error={errs.email}>
              <input type="email" className={`jh-input ${errs.email ? 'is-invalid' : ''}`} value={f.email} onChange={set('email')} placeholder="you@example.com" />
            </Field>
          </div>
          <div className="col-sm-6">
            <Field label="Phone Number" required error={errs.phone}>
              <input className={`jh-input ${errs.phone ? 'is-invalid' : ''}`} value={f.phone} onChange={set('phone')} placeholder="+234 800 000 0000" />
            </Field>
          </div>
        </div>
        <Field label="Password" required error={errs.password}>
          <PwInput value={f.password} onChange={set('password')} error={errs.password} />
          <Strength pw={f.password} />
        </Field>
        <Field label="Confirm Password" required error={errs.confirm}>
          <PwInput value={f.confirm} onChange={set('confirm')} error={errs.confirm} placeholder="Repeat password" />
        </Field>
        <Field label="Referral Code" hint="Optional — helps you and your referrer earn rewards.">
          <input className="jh-input" value={f.referral} onChange={set('referral')} placeholder="e.g. AMARA-7F2K" />
        </Field>
        <div className="mb-3">
          <label className="jh-check">
            <input type="checkbox" checked={f.terms} onChange={set('terms')} />
            <span>I agree to the <Link to="/terms">Terms & Conditions</Link> and <Link to="/privacy">Privacy Policy</Link>.</span>
          </label>
          {errs.terms && <div className="jh-error show">{errs.terms}</div>}
        </div>
        <button className="jh-btn jh-btn-primary jh-btn-block jh-btn-lg" disabled={loading}>
          {loading ? 'Creating account…' : 'Create Account'} <ArrowRight size={16} />
        </button>
      </form>
      <p className="jh-muted" style={{ fontSize: '.85rem', marginTop: '1.4rem', textAlign: 'center' }}>
        Already have an account? <Link to="/login" style={{ fontWeight: 600 }}>Sign in</Link>
      </p>
    </div>
  );
}

/* ---------- Forgot / Reset ---------- */
export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!emailOk(email)) { setErr('Enter a valid email address.'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 800);
  };
  return (
    <div className="jh-auth-box">
      <h1>Reset your password</h1>
      <p className="sub">Enter your email and we’ll send a reset link.</p>
      {sent ? (
        <div style={{ textAlign: 'center' }}>
          <CheckCircle2 size={44} style={{ color: 'var(--jh-green)', marginBottom: '.8rem' }} />
          <p>If an account exists for <b>{email}</b>, a reset link is on its way. (Demo)</p>
          <Link to="/login" className="jh-btn jh-btn-primary jh-btn-block" style={{ marginTop: '1rem' }}>Back to Sign In</Link>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <Field label="Email Address" required error={err}>
            <input type="email" className={`jh-input ${err ? 'is-invalid' : ''}`} value={email} onChange={(e) => { setEmail(e.target.value); setErr(''); }} placeholder="you@example.com" />
          </Field>
          <button className="jh-btn jh-btn-primary jh-btn-block jh-btn-lg" disabled={loading}>{loading ? 'Sending…' : 'Send Reset Link'}</button>
        </form>
      )}
      <p className="jh-muted" style={{ fontSize: '.85rem', marginTop: '1.4rem', textAlign: 'center' }}><Link to="/login">← Back to sign in</Link></p>
    </div>
  );
}

export function ResetPassword() {
  const [f, setF] = useState({ password: '', confirm: '' });
  const [errs, setErrs] = useState({});
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.password.length < 8) er.password = 'Password must be at least 8 characters.';
    if (f.confirm !== f.password) er.confirm = 'Passwords do not match.';
    setErrs(er);
    if (Object.keys(er).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); toast('Password updated successfully.', 'success'); }, 900);
  };
  if (done) {
    return (
      <div className="jh-auth-box" style={{ textAlign: 'center' }}>
        <CheckCircle2 size={48} style={{ color: 'var(--jh-green)', marginBottom: '.8rem' }} />
        <h1>Password updated</h1>
        <p className="sub">Your password has been changed. You can now sign in.</p>
        <Link to="/login" className="jh-btn jh-btn-primary jh-btn-block">Sign In</Link>
      </div>
    );
  }
  return (
    <div className="jh-auth-box">
      <h1>Choose a new password</h1>
      <p className="sub">Make sure it’s at least 8 characters.</p>
      <form onSubmit={submit} noValidate>
        <Field label="New Password" required error={errs.password}>
          <PwInput value={f.password} onChange={set('password')} error={errs.password} />
          <Strength pw={f.password} />
        </Field>
        <Field label="Confirm Password" required error={errs.confirm}>
          <PwInput value={f.confirm} onChange={set('confirm')} error={errs.confirm} placeholder="Repeat password" />
        </Field>
        <button className="jh-btn jh-btn-primary jh-btn-block jh-btn-lg" disabled={loading}>{loading ? 'Updating…' : 'Update Password'}</button>
      </form>
    </div>
  );
}

export function VerifyEmail() {
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (code.trim().length < 4) { setErr('Enter the verification code from your email.'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); toast('Email verified — welcome aboard!', 'success'); setTimeout(() => navigate('/dashboard'), 1200); }, 900);
  };
  return (
    <div className="jh-auth-box" style={{ textAlign: 'center' }}>
      {done ? (
        <>
          <CheckCircle2 size={52} style={{ color: 'var(--jh-green)', marginBottom: '.8rem' }} />
          <h1>Verified!</h1>
          <p className="sub">Taking you to your dashboard…</p>
        </>
      ) : (
        <>
          <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'var(--jh-blue-soft)', color: 'var(--jh-blue)', display: 'grid', placeItems: 'center', margin: '0 auto 1.2rem' }}><MailCheck size={30} /></div>
          <h1>Verify your email</h1>
          <p className="sub">Enter the 6-digit code we sent to your inbox.</p>
          <form onSubmit={submit} noValidate>
            <Field label="Verification Code" required error={err}>
              <input className={`jh-input ${err ? 'is-invalid' : ''}`} style={{ textAlign: 'center', fontSize: '1.3rem', letterSpacing: '.4em', fontWeight: 700 }}
                value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setErr(''); }} placeholder="••••••" inputMode="numeric" />
            </Field>
            <button className="jh-btn jh-btn-primary jh-btn-block jh-btn-lg" disabled={loading}>{loading ? 'Verifying…' : 'Verify Email'}</button>
          </form>
          <p className="jh-muted" style={{ fontSize: '.85rem', marginTop: '1rem' }}>Demo: any 4+ digit code works.</p>
        </>
      )}
    </div>
  );
}

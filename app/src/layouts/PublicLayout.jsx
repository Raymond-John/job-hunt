import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Sparkles, Menu, X, Mail, Phone, MapPin } from 'lucide-react';

const SOCIALS = [
  { label: 'Facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
  { label: 'X', path: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.3 17.4Z' },
  { label: 'LinkedIn', path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z' },
  { label: 'Instagram', path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.52.01-4.76.07-1.07.05-1.65.23-2.04.38-.51.2-.88.44-1.26.82-.38.38-.62.75-.82 1.26-.15.39-.33.97-.38 2.04-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.05 1.07.23 1.65.38 2.04.2.51.44.88.82 1.26.38.38.75.62 1.26.82.39.15.97.33 2.04.38 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c1.07-.05 1.65-.23 2.04-.38.51-.2.88-.44 1.26-.82.38-.38.62-.75.82-1.26.15-.39.33-.97.38-2.04.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-1.07-.23-1.65-.38-2.04a3.4 3.4 0 0 0-.82-1.26 3.4 3.4 0 0 0-1.26-.82c-.39-.15-.97-.33-2.04-.38-1.24-.06-1.61-.07-4.76-.07Zm0 3.06a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 8.24a3.24 3.24 0 1 0 0-6.48 3.24 3.24 0 0 0 0 6.48Zm5.2-9.53a1.17 1.17 0 1 1-2.34 0 1.17 1.17 0 0 1 2.34 0Z' },
];

export function PublicLayout() {
  const [menu, setMenu] = useState(false);
  const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/how-it-works', label: 'How It Works' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];
  return (
    <div className="jh-public">
      <header className="jh-nav">
        <div className="jh-container jh-nav-inner">
          <Link to="/" className="jh-brand">
            <span className="jh-brand-mark"><Sparkles size={16} /></span>
            <span>JobHunt</span>
          </Link>
          <nav className={`jh-nav-links ${menu ? 'open' : ''}`}>
            {links.map((l) => <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setMenu(false)}>{l.label}</NavLink>)}
          </nav>
          <div className="jh-nav-actions">
            <Link to="/login" className="jh-btn jh-btn-outline jh-btn-sm">Login</Link>
            <Link to="/register" className="jh-btn jh-btn-primary jh-btn-sm">Get Started</Link>
            <button className="jh-burger" onClick={() => setMenu((v) => !v)} aria-label="Menu">{menu ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="jh-footer">
        <div className="jh-container">
          <div className="jh-footer-grid">
            <div>
              <div className="jh-brand jh-footer-brand"><span className="jh-brand-mark"><Sparkles size={16} /></span><span>JobHunt</span></div>
              <p>AI-powered job hunting — we find the opportunities, prepare the applications and help you secure interviews.</p>
              <div className="jh-socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href="#" aria-label={s.label} onClick={(e) => e.preventDefault()}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4>Quick Links</h4>
              <Link to="/">Home</Link><Link to="/how-it-works">How It Works</Link><Link to="/pricing">Pricing</Link><Link to="/about">About Us</Link><Link to="/contact">Contact</Link>
            </div>
            <div>
              <h4>Services</h4>
              <Link to="/how-it-works">Job Matching</Link><Link to="/how-it-works">Application Preparation</Link><Link to="/pricing">Interview Access</Link><Link to="/about">Human Supervision</Link>
            </div>
            <div>
              <h4>Contact</h4>
              <p><Mail size={14} /> hello@jobhunt.example</p>
              <p><Phone size={14} /> +234 700 000 0000</p>
              <p><MapPin size={14} /> Lagos, Nigeria</p>
            </div>
          </div>
          <div className="jh-footer-legal">
            <span>© 2026 JobHunt. Demo frontend — all data is illustrative.</span>
            <span>
              <Link to="/terms">Terms</Link> · <Link to="/privacy">Privacy</Link> · <Link to="/refund">Refund Policy</Link> · <Link to="/disclaimer">Disclaimer</Link>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

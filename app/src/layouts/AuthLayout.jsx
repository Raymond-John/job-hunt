import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';

export function AuthLayout() {
  return (
    <div className="jh-auth-wrap">
      <div className="jh-auth-brand">
        <Link to="/" className="jh-brand jh-brand-light">
          <span className="jh-brand-mark"><Sparkles size={18} /></span>
          <span>JobHunt</span>
        </Link>
        <div>
          <h2>Your next career opportunity<br />starts <em>here</em>.</h2>
          <p>Intelligent job matching, professional applications and verified interview invitations — all in one place.</p>
        </div>
        <Link to="/" className="jh-auth-back"><ArrowLeft size={14} /> Back to website</Link>
      </div>
      <div className="jh-auth-form-side">
        <Outlet />
      </div>
    </div>
  );
}

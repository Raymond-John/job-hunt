import React from 'react';
import { Link } from 'react-router-dom';

const PAGES = {
  terms: {
    title: 'Terms and Conditions',
    body: [
      'By creating an account on JobHunt you agree to these terms. JobHunt provides job discovery, application preparation and interview access services.',
      'Subscriptions are paid per plan and activate upon successful payment. Interview opportunities are counted only when verified by our team and confirmed by an employer.',
      'Users must provide accurate profile and document information. Misrepresentation may lead to account suspension.',
      'The platform team manages applications on your behalf through permitted channels. Users must not use the service for unlawful purposes.',
      'We may update these terms from time to time; continued use constitutes acceptance.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'JobHunt collects the information you provide during registration, your CV and documents, and usage data needed to operate the service.',
      'Your data is used to match you with opportunities, prepare applications and communicate with you. We do not sell your personal data.',
      'Documents and profile information are stored securely and shared only with employers through official application channels when you have an active subscription.',
      'You may request access, correction or deletion of your data by contacting support.',
    ],
  },
  refund: {
    title: 'Refund Policy',
    body: [
      'Subscription fees are refundable within 48 hours of purchase if no interview opportunity has been verified for your account.',
      'Once a verified interview invitation has been delivered, the subscription is considered fulfilled and is non-refundable.',
      'Failed payments are never charged. Duplicate payments are refunded in full.',
      'To request a refund, contact support with your payment reference.',
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    body: [
      'JobHunt is a career services platform, not an employer and not a recruitment agency. We do not guarantee employment outcomes.',
      'Job listings are sourced from public and partner channels and are reviewed by our team, but availability may change without notice.',
      'Salary figures shown are estimates provided by employers or sources and may differ from final offers.',
      'All statistics displayed on this site are illustrative demo values pending verified platform data.',
    ],
  },
};

export function LegalPage({ page }) {
  const p = PAGES[page] || PAGES.terms;
  return (
    <div className="jh-section">
      <div className="jh-container" style={{ maxWidth: 760 }}>
        <Link to="/" className="jh-muted" style={{ fontSize: '.85rem' }}>← Back to home</Link>
        <h1 className="jh-h2" style={{ marginTop: '1rem' }}>{p.title}</h1>
        <div className="jh-card jh-card-pad" style={{ marginTop: '1.5rem' }}>
          {p.body.map((para, i) => <p key={i} style={{ fontSize: '.92rem', color: 'var(--jh-text-2)', lineHeight: 1.75 }}>{para}</p>)}
          <p className="jh-muted" style={{ fontSize: '.8rem' }}>Last updated: December 2026 · Demo content for frontend evaluation.</p>
        </div>
      </div>
    </div>
  );
}

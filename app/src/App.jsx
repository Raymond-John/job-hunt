import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

/* Catch-all route. GitHub Pages serves 404.html for unknown paths, so
   legacy static-site URLs like /admin/jobs.html land here — strip the
   .html suffix and redirect to the real route instead of home. */
function Fallback() {
  const loc = useLocation();
  if (loc.pathname.endsWith('.html')) {
    const to = loc.pathname.replace(/\.html$/, '') || '/';
    return <Navigate to={to + loc.search + loc.hash} replace />;
  }
  return <Navigate to="/" replace />;
}

import { PublicLayout } from './layouts/PublicLayout.jsx';
import { AuthLayout } from './layouts/AuthLayout.jsx';
import { UserLayout, ReferrerLayout, AdminLayout } from './layouts/DashboardLayout.jsx';

import Home from './pages/public/Home.jsx';
import HowItWorks from './pages/public/HowItWorks.jsx';
import Pricing from './pages/public/Pricing.jsx';
import About from './pages/public/About.jsx';
import Contact from './pages/public/Contact.jsx';
import { LegalPage } from './pages/public/Legal.jsx';

import { Login, Register, ForgotPassword, ResetPassword, VerifyEmail } from './pages/auth/AuthPages.jsx';

import Overview from './pages/user/Overview.jsx';
import Profile from './pages/user/Profile.jsx';
import Subscription from './pages/user/Subscription.jsx';
import Jobs from './pages/user/Jobs.jsx';
import Applications from './pages/user/Applications.jsx';
import Interviews from './pages/user/Interviews.jsx';
import NotificationsPage from './pages/user/Notifications.jsx';
import Documents from './pages/user/Documents.jsx';
import UserSettings from './pages/user/Settings.jsx';

import ReferrerOverview from './pages/referrer/Overview.jsx';
import { ReferralLinkPage, ReferredUsersPage } from './pages/referrer/Referrals.jsx';
import { CommissionsPage, WithdrawalsPage, BankAccountsPage } from './pages/referrer/Earnings.jsx';
import ReferrerSettings from './pages/referrer/Settings.jsx';

import AdminOverview from './pages/admin/Overview.jsx';
import { UsersPage, ReferrersPage } from './pages/admin/People.jsx';
import { SubscriptionsPage, PaymentsPage, AdminCommissionsPage, AdminWithdrawalsPage } from './pages/admin/Money.jsx';
import { JobsPage, JobMatchesPage } from './pages/admin/Jobs.jsx';
import { AdminApplicationsPage, AdminInterviewsPage } from './pages/admin/Pipeline.jsx';
import AgentPage from './pages/admin/Agent.jsx';
import { AdminNotificationsPage, ReportsPage } from './pages/admin/Comms.jsx';
import AdminSettings from './pages/admin/Settings.jsx';

export default function App() {
  return (
    <Routes>
      {/* ---------- Public website ---------- */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<LegalPage page="terms" />} />
        <Route path="/privacy" element={<LegalPage page="privacy" />} />
        <Route path="/refund" element={<LegalPage page="refund" />} />
        <Route path="/disclaimer" element={<LegalPage page="disclaimer" />} />
      </Route>

      {/* ---------- Auth ---------- */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
      </Route>

      {/* ---------- User dashboard ---------- */}
      <Route path="/dashboard" element={<UserLayout />}>
        <Route index element={<Overview />} />
        <Route path="profile" element={<Profile />} />
        <Route path="subscription" element={<Subscription />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="applications" element={<Applications />} />
        <Route path="interviews" element={<Interviews />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="documents" element={<Documents />} />
        <Route path="settings" element={<UserSettings />} />
      </Route>

      {/* ---------- Referrer dashboard ---------- */}
      <Route path="/referrer" element={<ReferrerLayout />}>
        <Route index element={<ReferrerOverview />} />
        <Route path="link" element={<ReferralLinkPage />} />
        <Route path="users" element={<ReferredUsersPage />} />
        <Route path="commissions" element={<CommissionsPage />} />
        <Route path="withdrawals" element={<WithdrawalsPage />} />
        <Route path="bank" element={<BankAccountsPage />} />
        <Route path="settings" element={<ReferrerSettings />} />
      </Route>

      {/* ---------- Admin dashboard ---------- */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="subscriptions" element={<SubscriptionsPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="referrers" element={<ReferrersPage />} />
        <Route path="commissions" element={<AdminCommissionsPage />} />
        <Route path="withdrawals" element={<AdminWithdrawalsPage />} />
        <Route path="jobs" element={<JobsPage />} />
        <Route path="job-matches" element={<JobMatchesPage />} />
        <Route path="applications" element={<AdminApplicationsPage />} />
        <Route path="interviews" element={<AdminInterviewsPage />} />
        <Route path="agent" element={<AgentPage />} />
        <Route path="notifications" element={<AdminNotificationsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<Fallback />} />
      </Routes>
  );
}

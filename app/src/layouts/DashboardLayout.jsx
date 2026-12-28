import React, { useState } from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, User, CreditCard, Briefcase, Send, CalendarCheck,
  Bell, FolderOpen, Settings, LogOut, Menu, X, Search, ChevronDown,
  Sparkles, Link2, Users, Wallet, Landmark, BarChart3, FileText,
  Banknote, Bot, Megaphone, ShieldCheck, SlidersHorizontal,
  PanelLeftClose, PanelLeftOpen,
} from 'lucide-react';
import { CURRENT_USER } from '../data/index.js';
import { Icon, Avatar, Badge } from '../components/ui.jsx';
import { useToast } from '../components/ui.jsx';

/* Shared collapsible sidebar + topbar shell for the three dashboards. */
export function DashShell({ brand, role, nav, footerRole, children, accent = 'var(--jh-blue)', user = CURRENT_USER }) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();
  const NOTIFS = [
    { title: 'Interview confirmed', text: 'Meridian Analytics · Jan 6, 10:00 AM', time: '2h ago', unread: true },
    { title: 'New job match', text: 'Frontend Developer — Cloudnine Systems', time: '5h ago', unread: true },
    { title: 'Application update', text: 'Mediplus QA application under review', time: '1d ago', unread: false },
  ];

  const handleLogout = () => {
    toast('You have been signed out (demo).', 'info');
    navigate('/login');
  };

  return (
    <div className={`jh-dash ${collapsed ? 'collapsed' : ''}`}>
      {/* ---------- Sidebar ---------- */}
      <aside className={`jh-sidebar ${open ? 'open' : ''}`}>
        <div className="jh-sidebar-brand">
          <span className="jh-brand-mark" style={{ background: accent }}><Sparkles size={15} /></span>
          <span className="jh-brand-name">JobHunt</span>
          <button className="jh-icon-btn jh-sidebar-close" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        <div className="jh-sidebar-role">{role}</div>
        <nav className="jh-sidebar-nav">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => `jh-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}>
              <Icon name={item.icon} size={17} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="jh-sidebar-foot">
          <button className="jh-nav-item" onClick={handleLogout}>
            <LogOut size={17} /><span>Logout</span>
          </button>
        </div>
      </aside>
      {open && <div className="jh-drawer-backdrop" onClick={() => setOpen(false)} />}

      {/* ---------- Main column ---------- */}
      <div className="jh-dash-main">
        <header className="jh-topbar">
          <div className="jh-topbar-left">
            <button className="jh-icon-btn jh-hamburger" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
            <button className="jh-icon-btn jh-collapse-btn" onClick={() => setCollapsed((v) => !v)} aria-label="Toggle sidebar">
              {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <div className="jh-search-mini">
              <Search size={15} />
              <input placeholder="Search…" aria-label="Search" />
            </div>
          </div>
          <div className="jh-topbar-right">
            <div className="jh-notif-wrap">
              <button className="jh-icon-btn" onClick={() => setNotifOpen((v) => !v)} aria-label="Notifications">
                <Bell size={19} />{NOTIFS.some((n) => n.unread) && <span className="jh-dot" />}
              </button>
              {notifOpen && (
                <div className="jh-notif-panel">
                  <div className="jh-notif-head"><b>Notifications</b><button className="jh-btn jh-btn-ghost jh-btn-sm" onClick={() => toast('All notifications marked as read.', 'success')}>Mark all read</button></div>
                  {NOTIFS.map((n) => (
                    <div key={n.title} className={`jh-notif-item ${n.unread ? 'unread' : ''}`}>
                      <span className="jh-notif-dot" />
                      <div><b>{n.title}</b><p>{n.text}</p><small>{n.time}</small></div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="jh-profile-wrap">
              <button className="jh-profile-btn" onClick={() => setProfileOpen((v) => !v)}>
                <Avatar name={user.name} size={32} />
                <span className="jh-profile-name">{user.name.split(' ')[0]}</span>
                <ChevronDown size={15} />
              </button>
              {profileOpen && (
                <div className="jh-profile-panel">
                  <div className="jh-profile-panel-head">
                    <Avatar name={user.name} size={40} />
                    <div><b>{user.name}</b><small>{user.email}</small></div>
                  </div>
                  <Link to={role === 'Administration' ? '/admin/settings' : role === 'Referral Partner' ? '/referrer/settings' : '/dashboard/settings'} className="jh-menu-link" onClick={() => setProfileOpen(false)}><Settings size={15} /> Settings</Link>
                  <button className="jh-menu-link danger" onClick={handleLogout}><LogOut size={15} /> Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="jh-dash-content">{children}</main>
      </div>
    </div>
  );
}

/* ---------- Navigation configs ---------- */
export const USER_NAV = [
  { to: '/dashboard', label: 'Overview', icon: 'layout-dashboard', end: true },
  { to: '/dashboard/profile', label: 'My Profile', icon: 'user' },
  { to: '/dashboard/subscription', label: 'My Subscription', icon: 'credit-card' },
  { to: '/dashboard/jobs', label: 'Find Jobs', icon: 'briefcase' },
  { to: '/dashboard/applications', label: 'My Applications', icon: 'send' },
  { to: '/dashboard/interviews', label: 'Interviews', icon: 'calendar-check' },
  { to: '/dashboard/notifications', label: 'Notifications', icon: 'bell' },
  { to: '/dashboard/documents', label: 'Documents', icon: 'folder-open' },
  { to: '/dashboard/settings', label: 'Settings', icon: 'settings' },
];

export const REFERRER_NAV = [
  { to: '/referrer', label: 'Overview', icon: 'layout-dashboard', end: true },
  { to: '/referrer/link', label: 'My Referral Link', icon: 'link2', end: true },
  { to: '/referrer/users', label: 'Referred Users', icon: 'users' },
  { to: '/referrer/commissions', label: 'Commissions', icon: 'wallet' },
  { to: '/referrer/withdrawals', label: 'Withdrawals', icon: 'banknote' },
  { to: '/referrer/bank', label: 'Bank Accounts', icon: 'landmark' },
  { to: '/referrer/settings', label: 'Settings', icon: 'settings' },
];

export const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: 'layout-dashboard', end: true },
  { to: '/admin/users', label: 'Users', icon: 'users' },
  { to: '/admin/subscriptions', label: 'Subscriptions', icon: 'credit-card' },
  { to: '/admin/payments', label: 'Payments', icon: 'banknote' },
  { to: '/admin/referrers', label: 'Referrers', icon: 'link2' },
  { to: '/admin/commissions', label: 'Commissions', icon: 'wallet' },
  { to: '/admin/withdrawals', label: 'Withdrawals', icon: 'landmark' },
  { to: '/admin/jobs', label: 'Jobs', icon: 'briefcase' },
  { to: '/admin/job-matches', label: 'Job Matches', icon: 'sparkles' },
  { to: '/admin/applications', label: 'Applications', icon: 'send' },
  { to: '/admin/interviews', label: 'Interviews', icon: 'calendar-check' },
  { to: '/admin/agent', label: 'AI Agent', icon: 'bot' },
  { to: '/admin/notifications', label: 'Notifications', icon: 'megaphone' },
  { to: '/admin/reports', label: 'Reports', icon: 'bar-chart-3' },
  { to: '/admin/settings', label: 'Settings', icon: 'settings' },
];

/* ---------- Thin wrappers ---------- */
export function UserLayout() {
  return <DashShell brand="JobHunt" role="Candidate Workspace" nav={USER_NAV} accent="#2563eb"><Outlet /></DashShell>;
}
export function ReferrerLayout() {
  const referrer = { name: 'Amara Nwosu', email: 'amara.nwosu@example.com' };
  return <DashShell brand="JobHunt" role="Referral Partner" nav={REFERRER_NAV} accent="#16a34a" user={referrer}><Outlet /></DashShell>;
}
export function AdminLayout() {
  const admin = { name: 'Aisha Admin', email: 'admin@jobhunt.example' };
  return <DashShell brand="JobHunt" role="Administration" nav={ADMIN_NAV} accent="#0f172a" user={admin}><Outlet /></DashShell>;
}

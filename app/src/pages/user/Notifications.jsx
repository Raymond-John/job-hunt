import React, { useMemo, useState } from 'react';
import { NOTIFICATIONS } from '../../data/index.js';
import { PageHeader, Card, Icon, Badge, useToast, EmptyState } from '../../components/ui.jsx';
import { Trash2, CheckCheck } from 'lucide-react';

const CATS = ['All', 'Job Matches', 'Application Updates', 'Interview Invitations', 'Subscription Updates', 'Platform Announcements'];
const CAT_ICON = { 'Job Matches': 'sparkles', 'Application Updates': 'file-search', 'Interview Invitations': 'calendar-check', 'Subscription Updates': 'credit-card', 'Platform Announcements': 'megaphone' };
const CAT_TONE = { 'Job Matches': 'blue', 'Application Updates': 'amber', 'Interview Invitations': 'green', 'Subscription Updates': 'violet', 'Platform Announcements': 'cyan' };

export default function NotificationsPage() {
  const [items, setItems] = useState(NOTIFICATIONS);
  const [cat, setCat] = useState('All');
  const toast = useToast();

  const rows = useMemo(() => items.filter((n) => cat === 'All' || n.cat === cat), [items, cat]);
  const unread = items.filter((n) => !n.read).length;

  const markRead = (id) => setItems((s) => s.map((n) => n.id === id ? { ...n, read: true } : n));
  const markAll = () => { setItems((s) => s.map((n) => ({ ...n, read: true }))); toast('All notifications marked as read.', 'success'); };
  const remove = (id) => { setItems((s) => s.filter((n) => n.id !== id)); toast('Notification deleted.', 'info'); };

  return (
    <div>
      <PageHeader title="Notifications"
        subtitle={`${unread} unread`} 
        actions={<button className="jh-btn jh-btn-outline jh-btn-sm" onClick={markAll} disabled={!unread}><CheckCheck size={14} /> Mark all read</button>} />
      <div className="d-flex gap-2 mb-3" style={{ overflowX: 'auto', paddingBottom: '.3rem' }}>
        {CATS.map((c) => (
          <button key={c} className={`jh-btn jh-btn-sm ${cat === c ? 'jh-btn-primary' : 'jh-btn-outline'}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <Card pad={false}>
        {rows.length === 0 ? (
          <EmptyState title="No notifications" text="You're all caught up." />
        ) : rows.map((n) => (
          <div key={n.id} className={`jh-notif ${n.read ? '' : 'unread'}`}>
            <span className="jh-notif-ico" style={{ background: `var(--jh-${CAT_TONE[n.cat]}-soft)`, color: `var(--jh-${CAT_TONE[n.cat]})` }}>
              <Icon name={n.icon || CAT_ICON[n.cat]} size={17} />
            </span>
            <div className="flex-grow-1 min-w-0">
              <div className="d-flex justify-content-between align-items-start gap-2">
                <div className="jh-notif-title">{n.title}</div>
                {!n.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--jh-blue)', flex: 'none', marginTop: 6 }} />}
              </div>
              <div className="jh-notif-text">{n.text}</div>
              <div className="jh-notif-time">{n.time} · {n.cat}</div>
            </div>
            <div className="d-flex flex-column gap-1" style={{ flex: 'none' }}>
              {!n.read && <button className="jh-btn jh-btn-ghost jh-btn-sm" onClick={() => markRead(n.id)}>Mark read</button>}
              <button className="jh-icon-btn" style={{ width: 32, height: 32 }} onClick={() => remove(n.id)} aria-label="Delete"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

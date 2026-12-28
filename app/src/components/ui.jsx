/* =========================================================
   Shared UI primitives — badges, cards, modals, toasts,
   stat cards, empty states, page header, tabs, tables.
   ========================================================= */
import React, { useEffect, useState, createContext, useContext, useCallback } from 'react';
import {
  X, Inbox, CheckCircle2, AlertCircle, AlertTriangle, Info,
  Search, Briefcase, Sparkles, Users, CalendarCheck, CreditCard,
  FileText, Bell, Settings, User, Clock, Mail, Phone, MapPin, Star,
  ArrowRight, ArrowLeft, Menu, ChevronDown, ChevronRight, ChevronLeft,
  ExternalLink, Copy, Eye, EyeOff, Upload, Download, Pencil, Trash2,
  Plus, Filter, Send, TrendingUp, TrendingDown, Shield, Lock, Globe,
  GraduationCap, Award, Heart, Zap, Target, MessageCircle, LogOut,
  LayoutDashboard, FolderOpen, Link2, Wallet, Banknote, Landmark,
  BarChart3, Bot, Megaphone, SlidersHorizontal, ShieldCheck, FileSearch,
  Tag, Building2, UserPlus, SearchCheck, Headset, ListChecks, FileEdit,
  CalendarDays, Hourglass, CircleDot, BadgeCheck, RefreshCw, Play, Check, Video,
} from 'lucide-react';

/* ---------------- Toast system ---------------- */
const ToastCtx = createContext(() => {});
export function useToast() { return useContext(ToastCtx); }

let _pushToast = null;
export function toast(message, type = 'info', title) { _pushToast && _pushToast(message, type, title); }

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const push = useCallback((message, type = 'info', title) => {
    const id = Date.now() + Math.random();
    setItems((s) => [...s, { id, message, type, title }]);
    setTimeout(() => setItems((s) => s.map((t) => t.id === id ? { ...t, hide: true } : t)), 4200);
    setTimeout(() => setItems((s) => s.filter((t) => t.id !== id)), 4600);
  }, []);
  useEffect(() => { _pushToast = push; return () => { _pushToast = null; }; }, [push]);
  const icons = { success: CheckCircle2, error: AlertCircle, warning: AlertTriangle, info: Info };
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="jh-toast-stack" aria-live="polite">
        {items.map((t) => {
          const I = icons[t.type] || Info;
          return (
            <div key={t.id} className={`jh-toast ${t.type} ${t.hide ? 'hide' : ''}`}>
              <I size={18} style={{ color: 'var(--jh-blue)', flex: 'none', marginTop: 2 }} />
              <div>{t.title && <b style={{ display: 'block', color: 'var(--jh-navy)' }}>{t.title}</b>}{t.message}</div>
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------------- Icon (name → lucide) ---------------- */
const ICONS = {
  search: Search, briefcase: Briefcase, sparkles: Sparkles, users: Users,
  'calendar-check': CalendarCheck, 'credit-card': CreditCard, 'file-text': FileText,
  bell: Bell, settings: Settings, user: User, clock: Clock, mail: Mail,
  phone: Phone, 'map-pin': MapPin, star: Star, 'arrow-right': ArrowRight,
  'arrow-left': ArrowLeft, menu: Menu, 'chevron-down': ChevronDown,
  'chevron-right': ChevronRight, 'chevron-left': ChevronLeft,
  'external-link': ExternalLink, copy: Copy, eye: Eye, 'eye-off': EyeOff,
  upload: Upload, download: Download, pencil: Pencil, 'trash-2': Trash2,
  plus: Plus, filter: Filter, send: Send, 'trending-up': TrendingUp,
  'trending-down': TrendingDown, shield: Shield, lock: Lock, globe: Globe,
  'graduation-cap': GraduationCap, award: Award, heart: Heart, zap: Zap,
  target: Target, 'message-circle': MessageCircle, 'log-out': LogOut,
  'layout-dashboard': LayoutDashboard, 'folder-open': FolderOpen,
  link2: Link2, wallet: Wallet, banknote: Banknote, landmark: Landmark,
  'bar-chart-3': BarChart3, bot: Bot, megaphone: Megaphone,
  'sliders-horizontal': SlidersHorizontal, 'shield-check': ShieldCheck,
  'file-search': FileSearch, tag: Tag, 'building-2': Building2,
  'user-plus': UserPlus, 'search-check': SearchCheck, headset: Headset,
  'list-checks': ListChecks, 'file-edit': FileEdit, 'calendar-days': CalendarDays,
  hourglass: Hourglass, 'circle-dot': CircleDot, 'badge-check': BadgeCheck,
  'refresh-cw': RefreshCw, play: Play, check: Check, info: Info, video: Video,
  'check-circle': CheckCircle2,
  'alert-triangle': AlertTriangle, 'alert-circle': AlertCircle,
};
export function Icon({ name, size = 18, ...rest }) {
  const C = ICONS[name] || CircleDot;
  return <C size={size} {...rest} />;
}

/* ---------------- Badge ---------------- */
const BADGE_MAP = {
  // greens
  active: 'green', confirmed: 'green', completed: 'green', approved: 'green', paid: 'green',
  shortlisted: 'green', offered: 'green', success: 'green', successful: 'green', subscribed: 'green',
  hired: 'green', verified: 'green', delivered: 'green', 'payment successful': 'green',
  // ambers
  pending: 'amber', 'under review': 'amber', submitted: 'amber', 'awaiting payment': 'amber',
  processing: 'amber', 'pending review': 'amber', scheduled: 'amber', 'interview scheduled': 'amber',
  // reds
  rejected: 'red', cancelled: 'red', suspended: 'red', expired: 'red', failed: 'red',
  'payment failed': 'red', declined: 'red', inactive: 'red', error: 'red',
  // blues
  open: 'blue', draft: 'blue', interview: 'blue', 'interview invitation received': 'blue',
  matched: 'blue', 'new match': 'blue', 'approved for application': 'blue', new: 'blue',
  // violets
  'needs attention': 'violet', paused: 'violet', running: 'violet', 'under evaluation': 'violet',
  // cyans
  'document uploaded': 'cyan',
  // greys
  closed: 'grey', archived: 'grey', 'not subscribed': 'grey', none: 'grey',
};
export function Badge({ status, solid }) {
  const key = String(status || '').toLowerCase();
  const cls = BADGE_MAP[key] || 'grey';
  return <span className={`badge-jh ${cls}${solid ? ' solid-' + cls : ''}`}>{status}</span>;
}

/* ---------------- Card ---------------- */
export function Card({ children, className = '', hover, pad = true, style, ...rest }) {
  return <div className={`jh-card ${pad ? 'jh-card-pad' : ''} ${hover ? 'jh-card-hover' : ''} ${className}`} style={style} {...rest}>{children}</div>;
}
export function CardTitle({ children, right }) {
  return (
    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
      <h3 className="mb-0" style={{ fontSize: '1.02rem' }}>{children}</h3>
      {right}
    </div>
  );
}

/* ---------------- Stat card ---------------- */
export function StatCard({ icon: Icon, label, value, sub, tone = 'blue', to }) {
  const inner = (
    <div className="jh-card jh-card-pad jh-stat-card h-100">
      <div className={`jh-stat-ico ${tone}`}><Icon size={22} /></div>
      <div className="min-w-0">
        <div className="jh-stat-lbl">{label}</div>
        <div className="jh-stat-val">{value}</div>
        {sub && <div className="jh-stat-sub">{sub}</div>}
      </div>
    </div>
  );
  return to ? <a href={to} className="text-decoration-none">{inner}</a> : inner;
}

/* ---------------- Page header ---------------- */
export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="jh-page-head">
      <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      {actions && <div className="jh-head-actions">{actions}</div>}
    </div>
  );
}

/* ---------------- Modal ---------------- */
export function Modal({ open, onClose, title, children, footer, size }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="jh-modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose && onClose()}>
      <div className={`jh-modal ${size === 'lg' ? 'jh-modal--lg' : ''}`} role="dialog" aria-modal="true">
        <div className="jh-modal-head">
          <h3>{title}</h3>
          <button className="jh-modal-close" onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>
        <div className="jh-modal-body">{children}</div>
        {footer && <div className="jh-modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

/* ---------------- Confirm dialog ---------------- */
export function ConfirmDialog({ open, onClose, onConfirm, title = 'Are you sure?', text, confirmLabel = 'Confirm', danger }) {
  return (
    <Modal open={open} onClose={onClose} title={title}
      footer={<>
        <button className="btn-jh btn-jh-ghost" onClick={onClose}>Cancel</button>
        <button className={`btn-jh ${danger ? 'btn-jh-danger' : 'btn-jh-primary'}`} onClick={() => { onConfirm && onConfirm(); onClose && onClose(); }}>{confirmLabel}</button>
      </>}
    >
      <p className="mb-0" style={{ color: 'var(--jh-text-2)' }}>{text}</p>
    </Modal>
  );
}

/* ---------------- Empty state ---------------- */
export function EmptyState({ icon: Icon = Inbox, title = 'Nothing here yet', text, action }) {
  return (
    <div className="jh-empty">
      <div className="jh-empty-ico"><Icon size={28} /></div>
      <b style={{ color: 'var(--jh-navy)', display: 'block', marginBottom: '.3rem' }}>{title}</b>
      {text && <div style={{ fontSize: '.86rem' }}>{text}</div>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

/* ---------------- Tabs ---------------- */
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="jh-tabs" role="tablist">
      {tabs.map((t) => (
        <button key={t.id} role="tab" aria-selected={active === t.id}
          className={`jh-tab ${active === t.id ? 'active' : ''}`} onClick={() => onChange(t.id)}>
          {t.icon}{t.label}
        </button>
      ))}
    </div>
  );
}
export function TabPanel({ id, active, children }) {
  return <div className={`jh-tab-panel ${active === id ? 'active' : ''}`}>{children}</div>;
}

/* ---------------- Data table ---------------- */
export function DataTable({ columns, rows, onRowClick, empty, rowKey = (r, i) => i }) {
  if (!rows || rows.length === 0) {
    return <div className="jh-table-wrap"><table className="jh-table"><tbody><tr className="empty-row"><td>{empty || <EmptyState title="No records found" text="Try adjusting your filters." />}</td></tr></tbody></table></div>;
  }
  return (
    <div className="jh-table-wrap">
      <table className="jh-table">
        <thead><tr>{columns.map((c) => <th key={c.key || c.label}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={rowKey(r, i)} onClick={onRowClick ? () => onRowClick(r) : undefined}
              style={onRowClick ? { cursor: 'pointer' } : undefined}>
              {columns.map((c) => <td key={c.key || c.label}>{c.render ? c.render(r) : r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- Filter bar ---------------- */
export function FilterBar({ children }) {
  return <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">{children}</div>;
}

/* ---------------- Detail list (modal bodies) ---------------- */
export function DetailList({ items }) {
  return (
    <dl className="row mb-0" style={{ fontSize: '.9rem' }}>
      {items.map(([k, v], i) => (
        <div className="col-sm-6 mb-2" key={i}>
          <dt className="jh-muted" style={{ fontSize: '.76rem', textTransform: 'uppercase', letterSpacing: '.05em' }}>{k}</dt>
          <dd className="mb-0" style={{ color: 'var(--jh-navy)', fontWeight: 600 }}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------------- Pagination ---------------- */
export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <div className="d-flex justify-content-between align-items-center mt-3" style={{ fontSize: '.85rem' }}>
      <span className="jh-muted">Page {page} of {pages}</span>
      <div className="d-flex gap-2">
        <button className="btn-jh btn-jh-outline btn-jh-sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</button>
        <button className="btn-jh btn-jh-outline btn-jh-sm" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</button>
      </div>
    </div>
  );
}

/* ---------------- Copy button ---------------- */
export function CopyButton({ text, label = 'Copy' }) {
  const t = useToast();
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="btn-jh btn-jh-outline btn-jh-sm" onClick={async () => {
      try { await navigator.clipboard.writeText(text); }
      catch { /* clipboard unavailable in some contexts */ }
      setDone(true); t('Copied to clipboard.', 'success');
      setTimeout(() => setDone(false), 1600);
    }}>
      <Icon name={done ? 'check-circle' : 'copy'} size={14} /> {done ? 'Copied' : label}
    </button>
  );
}

/* ---------------- File dropzone ---------------- */
export function FileDrop({ accept = '.pdf,.doc,.docx', maxSize = '10MB', onFiles, multiple = false, compact }) {
  const [drag, setDrag] = useState(false);
  const [files, setFiles] = useState([]);
  const inputRef = React.useRef(null);
  const t = useToast();
  const handle = (list) => {
    const arr = Array.from(list || []);
    if (!arr.length) return;
    const ok = arr.filter((f) => {
      const ext = '.' + (f.name.split('.').pop() || '').toLowerCase();
      if (accept.split(',').includes(ext)) return true;
      t(`${f.name}: unsupported file type.`, 'warning'); return false;
    });
    setFiles((s) => multiple ? [...s, ...ok] : ok.slice(0, 1));
    onFiles && onFiles(multiple ? ok : ok[0]);
  };
  return (
    <div>
      <div className={`jh-dropzone ${drag ? 'drag' : ''} ${compact ? 'compact' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files); }}
        onClick={() => inputRef.current && inputRef.current.click()}>
        <input ref={inputRef} type="file" style={{ display: 'none' }} accept={accept} multiple={multiple}
          onChange={(e) => handle(e.target.files)} />
        <Upload size={compact ? 18 : 26} />
        <div style={{ fontWeight: 600, color: 'var(--jh-navy)', fontSize: '.88rem' }}>Drop files here or click to browse</div>
        <div className="jh-muted" style={{ fontSize: '.78rem' }}>Accepted: {accept.replace(/\./g, '').replace(/,/g, ', ').toUpperCase()} · Max {maxSize} per file</div>
      </div>
      {files.length > 0 && (
        <div className="mt-2 d-flex flex-column gap-2">
          {files.map((f, i) => (
            <div key={i} className="jh-file-row">
              <FileText size={16} style={{ color: 'var(--jh-blue)', flex: 'none' }} />
              <div className="min-w-0 flex-grow-1">
                <div style={{ fontSize: '.84rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</div>
                <div className="jh-muted" style={{ fontSize: '.74rem' }}>{(f.size / 1024).toFixed(0)} KB · ready to upload</div>
              </div>
              <button type="button" className="jh-icon-btn" onClick={() => setFiles((s) => s.filter((_, j) => j !== i))} aria-label="Remove"><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- Switch ---------------- */
export function Switch({ checked, onChange, label, desc }) {
  return (
    <label className="jh-switch-row">
      <span className="jh-switch">
        <input type="checkbox" checked={!!checked} onChange={(e) => onChange && onChange(e.target.checked)} />
        <span className="jh-switch-track" />
      </span>
      <span><b style={{ fontSize: '.88rem', color: 'var(--jh-navy)' }}>{label}</b>{desc && <div className="jh-muted" style={{ fontSize: '.78rem' }}>{desc}</div>}</span>
    </label>
  );
}

/* ---------------- Timeline ---------------- */
export function Timeline({ steps }) {
  return (
    <div className="jh-timeline">
      {steps.map((s, i) => (
        <div key={i} className={`jh-timeline-item ${s.done ? 'done' : ''} ${s.current ? 'current' : ''}`}>
          <b>{s.label}</b>
          {s.date && <span>{s.date}</span>}
        </div>
      ))}
    </div>
  );
}

/* ---------------- Form field ---------------- */
export function Field({ label, error, hint, required, children, className = '' }) {
  return (
    <div className={`jh-field ${className}`}>
      {label && <label>{label}{required && <span className="req"> *</span>}</label>}
      {children}
      {error && <div className="jh-error show">{error}</div>}
      {!error && hint && <div className="jh-hint2">{hint}</div>}
    </div>
  );
}

/* ---------------- Progress bar ---------------- */
export function Progress({ value = 0, tone = '', height }) {
  return (
    <div className={`jh-progress ${tone}`} style={height ? { height } : undefined}>
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

/* ---------------- Info / warning note ---------------- */
export function Note({ children, tone = 'blue' }) {
  return <div className={`jh-note ${tone}`}>{children}</div>;
}

/* ---------------- Avatar with deterministic colour ---------------- */
const AV_COLORS = ['#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#dc2626', '#0b1f3a'];
export function Avatar({ name, size = 40 }) {
  const initials = String(name || '?').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const color = AV_COLORS[(name || '').length % AV_COLORS.length];
  return <span className="jh-avatar" style={{ width: size, height: size, background: color, fontSize: size * .36 }}>{initials}</span>;
}

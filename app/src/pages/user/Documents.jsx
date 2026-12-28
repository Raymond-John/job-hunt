import React, { useState } from 'react';
import { FileText, Trash2, Download, Upload } from 'lucide-react';
import { PROFILE } from '../../data/index.js';
import { PageHeader, Card, FileDrop, useToast, Icon, EmptyState } from '../../components/ui.jsx';

const DOC_TYPES = ['CV', 'Cover Letter', 'Certifications', 'Other Documents'];

export default function Documents() {
  const toast = useToast();
  const [docs, setDocs] = useState(PROFILE.documents);
  const [filter, setFilter] = useState('All');

  const rows = docs.filter((d) => filter === 'All' || d.type === filter);
  const addFiles = (type) => (files) => {
    const arr = Array.isArray(files) ? files : [files];
    arr.forEach((f) => setDocs((s) => [{
      id: 'd' + Date.now() + Math.random().toString(36).slice(2, 5),
      name: f.name, type, size: `${(f.size / 1024).toFixed(0)} KB`, uploaded: new Date().toISOString().slice(0, 10),
    }, ...s]));
    toast(`${arr.length} file(s) uploaded to ${type}.`, 'success');
  };

  return (
    <div>
      <PageHeader title="Documents" subtitle="CVs, cover letters and certifications used in your applications." />
      <div className="d-flex gap-2 mb-3" style={{ overflowX: 'auto', paddingBottom: '.3rem' }}>
        {['All', ...DOC_TYPES].map((t) => (
          <button key={t} className={`jh-btn jh-btn-sm ${filter === t ? 'jh-btn-primary' : 'jh-btn-outline'}`} onClick={() => setFilter(t)}>{t}</button>
        ))}
      </div>
      <div className="row g-3">
        <div className="col-lg-7">
          <Card pad={false}>
            {rows.length === 0 ? <EmptyState title="No documents" text="Upload your first document below." /> : rows.map((d) => (
              <div key={d.id} className="jh-file-row" style={{ border: 0, borderBottom: '1px solid var(--jh-border)', borderRadius: 0 }}>
                <FileText size={18} style={{ color: 'var(--jh-blue)', flex: 'none' }} />
                <div className="min-w-0 flex-grow-1">
                  <div style={{ fontSize: '.88rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</div>
                  <div className="jh-muted" style={{ fontSize: '.75rem' }}>{d.type} · {d.size} · {d.uploaded}</div>
                </div>
                <button className="jh-icon-btn" style={{ width: 34, height: 34 }} onClick={() => toast('Download started (demo).', 'info')} aria-label="Download"><Download size={14} /></button>
                <button className="jh-icon-btn" style={{ width: 34, height: 34 }} onClick={() => { setDocs((s) => s.filter((x) => x.id !== d.id)); toast('Document removed.', 'info'); }} aria-label="Remove"><Trash2 size={14} /></button>
              </div>
            ))}
          </Card>
        </div>
        <div className="col-lg-5">
          <Card>
            <h3 style={{ fontSize: '.98rem', marginBottom: '.3rem' }}>Upload document</h3>
            <p className="jh-muted" style={{ fontSize: '.82rem', marginBottom: '1rem' }}>Choose a document type, then drop files (PDF/DOCX, max 10MB).</p>
            <div className="d-flex flex-column gap-3">
              {DOC_TYPES.map((t) => (
                <div key={t}>
                  <div className="form-label-jh" style={{ marginBottom: '.4rem' }}>{t}</div>
                  <FileDrop compact multiple={t !== 'CV'} accept=".pdf,.doc,.docx" onFiles={addFiles(t)} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

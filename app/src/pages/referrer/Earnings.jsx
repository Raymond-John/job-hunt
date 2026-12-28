import React, { useState } from 'react';
import { COMMISSIONS, WITHDRAWALS, BANK_ACCOUNTS, REFERRER_BALANCE, MIN_WITHDRAWAL } from '../../data/index.js';
import { PageHeader, Card, CardTitle, DataTable, Badge, StatCard, Field, Modal, ConfirmDialog, Switch, useToast, Icon, Note } from '../../components/ui.jsx';
import { Wallet, Clock, BadgeCheck, Banknote, Plus, Pencil, Trash2, Landmark } from 'lucide-react';

const NG_BANKS = ['GTBank', 'Access Bank', 'Zenith Bank', 'UBA', 'First Bank', 'Kuda', 'OPay', 'PalmPay', 'Sterling Bank', 'FCMB'];

/* ---------------- Commissions ---------------- */
export function CommissionsPage() {
  const [status, setStatus] = useState('All');
  const rows = COMMISSIONS.filter((c) => status === 'All' || c.status === status);
  return (
    <div>
      <PageHeader title="Commissions" subtitle="Commission earned on paid subscriptions from your referrals." />
      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3"><StatCard icon={Wallet} label="Available Balance" value={`₦${REFERRER_BALANCE.available.toLocaleString()}`} tone="green" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={Clock} label="Pending" value={`₦${COMMISSIONS.filter(c=>c.status==='Pending').reduce((s,c)=>s+c.amount,0).toLocaleString()}`} tone="amber" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={BadgeCheck} label="Approved" value={`₦${COMMISSIONS.filter(c=>c.status==='Approved').reduce((s,c)=>s+c.amount,0).toLocaleString()}`} tone="blue" /></div>
        <div className="col-6 col-xl-3"><StatCard icon={Banknote} label="Paid Out" value={`₦${COMMISSIONS.filter(c=>c.status==='Paid').reduce((s,c)=>s+c.amount,0).toLocaleString()}`} tone="cyan" /></div>
      </div>
      <Card>
        <div className="d-flex gap-2 mb-3" style={{ overflowX: 'auto' }}>
          {['All', 'Pending', 'Approved', 'Paid', 'Rejected'].map((s) => (
            <button key={s} className={`jh-btn jh-btn-sm ${status === s ? 'jh-btn-primary' : 'jh-btn-outline'}`} onClick={() => setStatus(s)}>{s}</button>
          ))}
        </div>
        <DataTable
          columns={[
            { key: 'referral', label: 'Referral' },
            { key: 'planAmount', label: 'Subscription', render: (r) => `₦${r.planAmount.toLocaleString()}` },
            { key: 'pct', label: 'Rate', render: (r) => `${r.pct}%` },
            { key: 'amount', label: 'Commission', render: (r) => <b>₦{r.amount.toLocaleString()}</b> },
            { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
            { key: 'date', label: 'Date' },
          ]}
          rows={rows}
        />
      </Card>
    </div>
  );
}

/* ---------------- Withdrawals ---------------- */
export function WithdrawalsPage() {
  const toast = useToast();
  const [accounts, setAccounts] = useState(BANK_ACCOUNTS);
  const [amount, setAmount] = useState('');
  const [acctId, setAcctId] = useState(accounts.find((a) => a.isDefault)?.id || '');
  const [history, setHistory] = useState(WITHDRAWALS);
  const [confirm, setConfirm] = useState(false);
  const [err, setErr] = useState('');

  const amt = Number(amount) || 0;
  const submit = () => {
    if (amt < MIN_WITHDRAWAL) return setErr(`Minimum withdrawal is ₦${MIN_WITHDRAWAL.toLocaleString()}.`);
    if (amt > REFERRER_BALANCE.available) return setErr('Amount exceeds available balance.');
    if (!acctId) return setErr('Select a bank account.');
    setErr(''); setConfirm(true);
  };
  const doSubmit = () => {
    const acct = accounts.find((a) => a.id === acctId);
    setHistory((s) => [{ id: 'WD-' + Date.now(), amount: amt, bank: `${acct.bank} ···· ${acct.accountNumber.slice(-4)}`, date: new Date().toISOString().slice(0, 10), status: 'Pending' }, ...s]);
    toast(`Withdrawal request for ₦${amt.toLocaleString()} submitted.`, 'success');
    setAmount('');
  };

  return (
    <div>
      <PageHeader title="Withdrawals" subtitle={`Minimum withdrawal: ₦${MIN_WITHDRAWAL.toLocaleString()}`} />
      <div className="row g-3">
        <div className="col-lg-5">
          <Card>
            <CardTitle>Request withdrawal</CardTitle>
            <div className="jh-muted" style={{ fontSize: '.82rem', marginBottom: '1rem' }}>
              Available balance: <b style={{ color: 'var(--jh-navy)' }}>₦{REFERRER_BALANCE.available.toLocaleString()}</b>
            </div>
            <Field label="Amount (₦)" error={err}>
              <input type="number" className={`jh-input ${err ? 'is-invalid' : ''}`} placeholder={`Min ₦${MIN_WITHDRAWAL.toLocaleString()}`} value={amount} onChange={(e) => { setAmount(e.target.value); setErr(''); }} />
            </Field>
            <Field label="Bank Account">
              <select className="jh-select" value={acctId} onChange={(e) => setAcctId(e.target.value)}>
                {accounts.map((a) => <option key={a.id} value={a.id}>{a.bank} ···· {a.accountNumber.slice(-4)} — {a.accountName}</option>)}
              </select>
            </Field>
            <Note tone="blue"><Icon name="info" size={16} /> Withdrawals are processed manually after review — typically within 2–3 business days.</Note>
            <button className="jh-btn jh-btn-primary jh-btn-block mt-3" onClick={submit} disabled={!amt}>Submit Request</button>
          </Card>
        </div>
        <div className="col-lg-7">
          <Card>
            <CardTitle>Withdrawal history</CardTitle>
            <DataTable
              columns={[
                { key: 'id', label: 'Reference' },
                { key: 'amount', label: 'Amount', render: (r) => `₦${r.amount.toLocaleString()}` },
                { key: 'bank', label: 'Bank' },
                { key: 'date', label: 'Date' },
                { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
              ]}
              rows={history}
            />
          </Card>
        </div>
      </div>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={doSubmit}
        title="Confirm withdrawal" text={`Withdraw ₦${amt.toLocaleString()} to your selected bank account? This request cannot be edited once submitted.`} confirmLabel="Submit Request" />
    </div>
  );
}

/* ---------------- Bank accounts ---------------- */
export function BankAccountsPage() {
  const toast = useToast();
  const [accounts, setAccounts] = useState(BANK_ACCOUNTS);
  const [modal, setModal] = useState(null); // null | 'add' | account
  const [form, setForm] = useState({ bank: '', accountNumber: '', accountName: '' });
  const [errs, setErrs] = useState({});
  const [confirmDel, setConfirmDel] = useState(null);

  const openAdd = () => { setForm({ bank: '', accountNumber: '', accountName: '' }); setErrs({}); setModal('add'); };
  const openEdit = (a) => { setForm({ ...a }); setErrs({}); setModal(a); };
  const save = () => {
    const er = {};
    if (!form.bank) er.bank = 'Select a bank.';
    if (!/^\d{10}$/.test(form.accountNumber)) er.accountNumber = 'Enter a valid 10-digit NUBAN.';
    if (form.accountName.trim().length < 3) er.accountName = 'Enter the account name.';
    setErrs(er);
    if (Object.keys(er).length) return;
    if (modal === 'add') {
      setAccounts((s) => [...s, { id: 'B-' + Date.now(), ...form, isDefault: s.length === 0 }]);
      toast('Bank account added.', 'success');
    } else {
      setAccounts((s) => s.map((a) => a.id === modal.id ? { ...a, ...form } : a));
      toast('Bank account updated.', 'success');
    }
    setModal(null);
  };
  const setDefault = (a) => { setAccounts((s) => s.map((x) => ({ ...x, isDefault: x.id === a.id }))); toast(`${a.bank} set as default.`, 'success'); };
  const del = () => { setAccounts((s) => s.filter((x) => x.id !== confirmDel.id)); setConfirmDel(null); toast('Bank account removed.', 'info'); };

  return (
    <div>
      <PageHeader title="Bank Accounts" subtitle="Accounts used for commission withdrawals."
        actions={<button className="jh-btn jh-btn-primary jh-btn-sm" onClick={openAdd}><Plus size={15} /> Add Account</button>} />
      <div className="d-flex flex-column gap-3" style={{ maxWidth: 720 }}>
        {accounts.map((a) => (
          <Card key={a.id}>
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <span className="jh-notif-ico" style={{ background: 'var(--jh-blue-soft)', color: 'var(--jh-blue)' }}><Landmark size={18} /></span>
              <div className="flex-grow-1 min-w-0">
                <div className="d-flex align-items-center gap-2">
                  <b style={{ color: 'var(--jh-navy)' }}>{a.bank}</b>
                  {a.isDefault && <span className="jh-chip" style={{ background: 'var(--jh-green-soft)', color: '#15803d' }}>Default</span>}
                </div>
                <div className="jh-muted" style={{ fontSize: '.84rem' }}>{a.accountName} · {a.accountNumber}</div>
              </div>
              {!a.isDefault && <button className="jh-btn jh-btn-outline jh-btn-sm" onClick={() => setDefault(a)}>Set Default</button>}
              <button className="jh-icon-btn" style={{ width: 34, height: 34 }} onClick={() => openEdit(a)} aria-label="Edit"><Pencil size={14} /></button>
              <button className="jh-icon-btn" style={{ width: 34, height: 34, color: 'var(--jh-red)' }} onClick={() => setConfirmDel(a)} aria-label="Remove"><Trash2 size={14} /></button>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === 'add' ? 'Add bank account' : 'Edit bank account'}
        footer={<><button className="jh-btn jh-btn-ghost" onClick={() => setModal(null)}>Cancel</button><button className="jh-btn jh-btn-primary" onClick={save}>Save</button></>}>
        <Field label="Bank" required error={errs.bank}>
          <select className={`jh-select ${errs.bank ? 'is-invalid' : ''}`} value={form.bank} onChange={(e) => setForm((s) => ({ ...s, bank: e.target.value }))}>
            <option value="">Select bank…</option>
            {NG_BANKS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
        <Field label="Account Number" required error={errs.accountNumber}>
          <input className={`jh-input ${errs.accountNumber ? 'is-invalid' : ''}`} value={form.accountNumber} onChange={(e) => setForm((s) => ({ ...s, accountNumber: e.target.value.replace(/\D/g, '').slice(0, 10) }))} placeholder="10-digit NUBAN" inputMode="numeric" />
        </Field>
        <Field label="Account Name" required error={errs.accountName} hint="Must match the name on the bank account.">
          <input className={`jh-input ${errs.accountName ? 'is-invalid' : ''}`} value={form.accountName} onChange={(e) => setForm((s) => ({ ...s, accountName: e.target.value }))} placeholder="e.g. Amara Nwosu" />
        </Field>
      </Modal>

      <ConfirmDialog open={!!confirmDel} onClose={() => setConfirmDel(null)} onConfirm={del} danger
        title="Remove bank account" text={`Remove ${confirmDel?.bank} ···· ${confirmDel?.accountNumber.slice(-4)}? Future withdrawals cannot use this account.`} confirmLabel="Remove" />
    </div>
  );
}

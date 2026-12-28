/* Demo referral, commission and withdrawal data. */
export const REFERRAL_CODE = 'AMARA-7F2K';
export const REFERRAL_LINK = 'https://jobhunt.ai/r/AMARA-7F2K';

export const REFERRALS = [
  { id: 'RF-01', name: 'Kelechi Umeh', email: 'kelechi.um@example.com', joined: '2026-11-19', plan: 'Advanced', payment: 'Paid', commission: 'Approved', amount: 500 },
  { id: 'RF-02', name: 'Aisha Bello', email: 'aisha.bello@example.com', joined: '2026-11-28', plan: 'Basic', payment: 'Paid', commission: 'Pending', amount: 250 },
  { id: 'RF-03', name: 'Femi Ojo', email: 'femi.ojo@example.com', joined: '2026-12-03', plan: 'Pro', payment: 'Paid', commission: 'Pending', amount: 750 },
  { id: 'RF-04', name: 'Ngozi Eze', email: 'ngozi.eze@example.com', joined: '2026-12-08', plan: 'Basic', payment: 'Awaiting payment', commission: 'Pending', amount: 250 },
  { id: 'RF-05', name: 'Yusuf Abdullahi', email: 'yusuf.a@example.com', joined: '2026-12-12', plan: 'Advanced', payment: 'Paid', commission: 'Paid', amount: 500 },
  { id: 'RF-06', name: 'Titi Adebayo', email: 'titi.adebayo@example.com', joined: '2026-12-17', plan: 'Pro', payment: 'Awaiting payment', commission: 'Pending', amount: 750 },
  { id: 'RF-07', name: 'Obinna Kalu', email: 'obinna.k@example.com', joined: '2026-12-21', plan: 'Basic', payment: 'Paid', commission: 'Pending', amount: 250 },
];

export const COMMISSIONS = [
  { id: 'CM-01', referral: 'Yusuf Abdullahi', planAmount: 5000, pct: 10, amount: 500, status: 'Paid', date: '2026-12-12' },
  { id: 'CM-02', referral: 'Kelechi Umeh', planAmount: 5000, pct: 10, amount: 500, status: 'Approved', date: '2026-11-19' },
  { id: 'CM-03', referral: 'Aisha Bello', planAmount: 2500, pct: 10, amount: 250, status: 'Pending', date: '2026-11-28' },
  { id: 'CM-04', referral: 'Femi Ojo', planAmount: 7500, pct: 10, amount: 750, status: 'Pending', date: '2026-12-03' },
  { id: 'CM-05', referral: 'Ngozi Eze', planAmount: 2500, pct: 10, amount: 250, status: 'Rejected', date: '2026-12-08' },
  { id: 'CM-06', referral: 'Obinna Kalu', planAmount: 2500, pct: 10, amount: 250, status: 'Pending', date: '2026-12-21' },
  { id: 'CM-07', referral: 'Titi Adebayo', planAmount: 7500, pct: 10, amount: 750, status: 'Pending', date: '2026-12-17' },
];

export const WITHDRAWALS = [
  { id: 'WD-01', amount: 5000, bank: 'GTBank ···· 4521', date: '2026-12-10', status: 'Paid' },
  { id: 'WD-02', amount: 3000, bank: 'Access Bank ···· 8834', date: '2026-11-20', status: 'Paid' },
  { id: 'WD-03', amount: 4500, bank: 'GTBank ···· 4521', date: '2026-12-19', status: 'Processing' },
  { id: 'WD-04', amount: 2000, bank: 'Zenith Bank ···· 1190', date: '2026-12-23', status: 'Pending' },
];

export const BANK_ACCOUNTS = [
  { id: 'B-1', bank: 'GTBank', accountNumber: '0123456789', accountName: 'Amara Nwosu', isDefault: true },
  { id: 'B-2', bank: 'Access Bank', accountNumber: '0987654321', accountName: 'Amara Nwosu', isDefault: false },
];

export const COMMISSION_RATE = 10; // percent
export const MIN_WITHDRAWAL = 2000;
export const REFERRER_BALANCE = { available: 8750, pending: 2000, approved: 500, lifetime: 11250 };

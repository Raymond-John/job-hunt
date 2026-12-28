/* Demo payments — Paystack integration is a future backend step. */
export const PLANS = [
  { id: 'basic', name: 'Basic', price: 2500, interviews: 1, featured: false,
    features: ['1 successful interview opportunity', 'Personalized job matching', 'Application preparation', 'Application tracking', 'Dashboard access'] },
  { id: 'advanced', name: 'Advanced', price: 5000, interviews: 2, featured: true,
    features: ['2 successful interview opportunities', 'Personalized job matching', 'Application preparation', 'Application tracking', 'Dashboard access', 'Interview notifications'] },
  { id: 'pro', name: 'Pro', price: 7500, interviews: 3, featured: false,
    features: ['3 successful interview opportunities', 'Personalized job matching', 'Application preparation', 'Application tracking', 'Dashboard access', 'Priority processing'] },
];
export const planById = (id) => PLANS.find((p) => p.id === id) || PLANS[0];

export const PAYMENTS = [
  { id: 'PAY-9001', ref: 'JH-2026-88412', customer: 'Amara Nwosu', email: 'amara.nwosu@example.com', amount: 5000, method: 'Paystack · Card', plan: 'Advanced', date: '2026-11-02', status: 'Successful' },
  { id: 'PAY-9002', ref: 'JH-2026-90177', customer: 'Tunde Bakare', email: 'tunde.bakare@example.com', amount: 7500, method: 'Paystack · Bank Transfer', plan: 'Pro', date: '2026-10-18', status: 'Successful' },
  { id: 'PAY-9003', ref: 'JH-2026-91503', customer: 'Funke Adeyemi', email: 'funke.adeyemi@example.com', amount: 2500, method: 'Paystack · USSD', plan: 'Basic', date: '2026-12-01', status: 'Successful' },
  { id: 'PAY-9004', ref: 'JH-2026-92011', customer: 'Chidi Okonkwo', email: 'chidi.okonkwo@example.com', amount: 5000, method: 'Paystack · Card', plan: 'Advanced', date: '2026-09-21', status: 'Successful' },
  { id: 'PAY-9005', ref: 'JH-2026-93390', customer: 'Blessing Eze', email: 'blessing.eze@example.com', amount: 7500, method: 'Paystack · Card', plan: 'Pro', date: '2026-11-25', status: 'Failed' },
  { id: 'PAY-9006', ref: 'JH-2026-94012', customer: 'Ibrahim Musa', email: 'ibrahim.musa@example.com', amount: 2500, method: 'Paystack · Card', plan: 'Basic', date: '2026-10-30', status: 'Successful' },
  { id: 'PAY-9007', ref: 'JH-2026-94877', customer: 'Chioma Obi', email: 'chioma.obi@example.com', amount: 5000, method: 'Paystack · Bank Transfer', plan: 'Advanced', date: '2026-12-10', status: 'Processing' },
  { id: 'PAY-9008', ref: 'JH-2026-95230', customer: 'Segun Alabi', email: 'segun.alabi@example.com', amount: 7500, method: 'Paystack · Card', plan: 'Pro', date: '2026-09-05', status: 'Successful' },
  { id: 'PAY-9009', ref: 'JH-2026-96114', customer: 'Halima Yusuf', email: 'halima.yusuf@example.com', amount: 2500, method: 'Paystack · USSD', plan: 'Basic', date: '2026-12-15', status: 'Successful' },
  { id: 'PAY-9010', ref: 'JH-2026-96885', customer: 'Emeka Nwachukwu', email: 'emeka.n@example.com', amount: 5000, method: 'Paystack · Card', plan: 'Advanced', date: '2026-08-14', status: 'Successful' },
];

export const USER_PAYMENTS = PAYMENTS.filter((p) => p.email === 'amara.nwosu@example.com');

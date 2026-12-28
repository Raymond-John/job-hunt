/* Demo applications — sample content. Statuses reflect the
   platform workflow; "Submitted" means an admin verified the
   submission, never an automatic claim. */
export const APPLICATION_STATUSES = [
  'Matched', 'Pending Review', 'Approved', 'Submitted',
  'Under Review', 'Interview Invitation Received', 'Rejected',
];

export const APPLICATIONS = [
  { id: 'A-101', jobId: 'J-006', title: 'Frontend Developer (React)', company: 'Cloudnine Systems', location: 'Remote', applied: '2026-12-23', status: 'Under Review', updated: '2026-12-26', salary: '₦350,000 – ₦500,000', type: 'Remote',
    timeline: [
      { label: 'Matched by AI agent', date: '2026-12-22', done: true },
      { label: 'Application prepared', date: '2026-12-23', done: true },
      { label: 'Admin approved for submission', date: '2026-12-24', done: true },
      { label: 'Submitted to employer channel', date: '2026-12-24', done: true },
      { label: 'Employer response', date: '', done: false, current: true },
    ] },
  { id: 'A-102', jobId: 'J-003', title: 'Junior Data Analyst', company: 'Meridian Analytics', location: 'Remote', applied: '2026-12-19', status: 'Interview Invitation Received', updated: '2026-12-27', salary: '₦220,000 – ₦300,000', type: 'Remote',
    timeline: [
      { label: 'Matched by AI agent', date: '2026-12-18', done: true },
      { label: 'Application prepared', date: '2026-12-18', done: true },
      { label: 'Admin approved', date: '2026-12-19', done: true },
      { label: 'Submitted', date: '2026-12-19', done: true },
      { label: 'Employer response received', date: '2026-12-27', done: true },
      { label: 'Interview invitation verified', date: '2026-12-27', done: true, current: true },
    ] },
  { id: 'A-103', jobId: 'J-001', title: 'Customer Success Associate', company: 'Brightwave Bank', location: 'Lagos', applied: '2026-12-10', status: 'Rejected', updated: '2026-12-20', salary: '₦180,000 – ₦240,000', type: 'Hybrid',
    timeline: [
      { label: 'Matched by AI agent', date: '2026-12-09', done: true },
      { label: 'Application prepared', date: '2026-12-09', done: true },
      { label: 'Submitted', date: '2026-12-10', done: true },
      { label: 'Employer response: not shortlisted', date: '2026-12-20', done: true, current: true },
    ] },
  { id: 'A-104', jobId: 'J-011', title: 'Quality Assurance Analyst', company: 'Mediplus Diagnostics', location: 'Lagos', applied: '2026-12-15', status: 'Pending Review', updated: '2026-12-22', salary: '₦170,000 – ₦220,000', type: 'Hybrid',
    timeline: [
      { label: 'Matched by AI agent', date: '2026-12-14', done: true },
      { label: 'Application prepared', date: '2026-12-15', done: true },
      { label: 'Awaiting admin review', date: '', done: false, current: true },
    ] },
  { id: 'A-105', jobId: 'J-002', title: 'Logistics Coordinator', company: 'Northgate Logistics', location: 'Port Harcourt', applied: '2026-12-05', status: 'Completed', updated: '2026-12-18', salary: '₦150,000 – ₦200,000', type: 'On-site',
    timeline: [
      { label: 'Matched by AI agent', date: '2026-12-04', done: true },
      { label: 'Application prepared', date: '2026-12-04', done: true },
      { label: 'Submitted', date: '2026-12-05', done: true },
      { label: 'Interview completed', date: '2026-12-18', done: true, current: true },
    ] },
];

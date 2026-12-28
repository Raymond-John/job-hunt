/* Misc demo content: activity, notifications, testimonials,
   FAQs, agent telemetry, admin analytics series. */

/* ---------- User dashboard ---------- */
export const USER_ACTIVITY = [
  { icon: 'sparkles', text: 'AI agent matched you to Frontend Developer (React) at Cloudnine Systems', time: '2 hours ago', done: true },
  { icon: 'file-text', text: 'Application prepared for Junior Data Analyst at Meridian Analytics', time: 'Yesterday', done: true },
  { icon: 'send', text: 'Application submitted for Quality Assurance Analyst (pending admin review)', time: 'Dec 22', done: true },
  { icon: 'mail', text: 'Employer response received — interview invitation for Meridian Analytics', time: 'Dec 27', done: true },
  { icon: 'calendar-check', text: 'Interview confirmed: Junior Data Analyst, Jan 6 at 10:00 AM', time: 'Dec 27', done: false, current: true },
];

export const NOTIFICATIONS = [
  { id: 'N-1', cat: 'Interview Invitations', title: 'Interview confirmed — Meridian Analytics', text: 'Your interview for Junior Data Analyst is confirmed for Jan 6, 2027 at 10:00 AM WAT.', time: '2 hours ago', read: false, icon: 'calendar-check', tone: 'green' },
  { id: 'N-2', cat: 'Job Matches', title: 'New match: Frontend Developer (React)', text: 'Cloudnine Systems · Remote · 97% match score.', time: '5 hours ago', read: false, icon: 'sparkles', tone: 'blue' },
  { id: 'N-3', cat: 'Application Updates', title: 'Application under review', text: 'Your application to Mediplus Diagnostics is awaiting admin approval.', time: 'Yesterday', read: false, icon: 'file-search', tone: 'amber' },
  { id: 'N-4', cat: 'Subscription Updates', title: 'Subscription renews soon', text: 'Your Advanced plan is active until Feb 2, 2027.', time: 'Dec 26', read: true, icon: 'credit-card', tone: 'violet' },
  { id: 'N-5', cat: 'Platform Announcements', title: 'New job sources added', text: 'The agent now monitors 5 additional regional job boards.', time: 'Dec 20', read: true, icon: 'megaphone', tone: 'cyan' },
  { id: 'N-6', cat: 'Job Matches', title: '3 new matches this week', text: 'HR Coordinator, QA Analyst and Logistics Coordinator matched your profile.', time: 'Dec 18', read: true, icon: 'briefcase', tone: 'blue' },
];

/* ---------- Public site ---------- */
export const STATS = [
  { label: 'Job opportunities discovered', value: '12,400+', icon: 'search' },
  { label: 'Applications prepared', value: '8,900+', icon: 'file-text' },
  { label: 'Candidates supported', value: '3,200+', icon: 'users' },
  { label: 'Interview opportunities secured', value: '1,450+', icon: 'calendar-check' },
];
export const STATS_NOTE = 'Figures shown are illustrative demo values, not verified platform achievements.';

export const HOW_STEPS = [
  { icon: 'user-plus', title: 'Create Your Account', text: 'Register in minutes and complete your profile and CV so our team understands your strengths.' },
  { icon: 'credit-card', title: 'Choose Your Subscription', text: 'Pick Basic, Advanced or Pro depending on how many interview opportunities you want.' },
  { icon: 'search-check', title: 'Let Our Team Find Opportunities', text: 'Our team and AI agent review your profile and match you with suitable openings.' },
  { icon: 'calendar-check', title: 'Receive Interview Invitations', text: 'Verified interview details appear in your dashboard once an employer confirms them.' },
];

export const BENEFITS = [
  { icon: 'sparkles', title: 'Personalized Job Matching', text: 'AI scoring matches your skills, experience and preferences to real openings.' },
  { icon: 'file-edit', title: 'AI-Assisted Applications', text: 'Tailored CV and cover letter drafts prepared for each opportunity.' },
  { icon: 'briefcase', title: 'Professional Preparation', text: 'Human review ensures every application meets employer expectations.' },
  { icon: 'list-checks', title: 'Application Tracking', text: 'Follow every application stage from your personal dashboard.' },
  { icon: 'bell', title: 'Interview Notifications', text: 'Get alerted the moment a verified interview invitation arrives.' },
  { icon: 'headset', title: 'Human Supervision', text: 'A dedicated team oversees matching, submissions and employer communication.' },
];

export const TESTIMONIALS = [
  { quote: 'The team handled my applications while I kept my day job. I had three interviews in six weeks — something I never managed applying alone.', name: 'Demo User · Lagos', role: 'Data Analyst' },
  { quote: 'I was skeptical about paying for job help, but the transparency is real. I always knew exactly where each application stood.', name: 'Demo User · Abuja', role: 'Operations Associate' },
  { quote: 'The interview prep notes they sent made a huge difference. I walked in knowing the company, the role and what to expect.', name: 'Demo User · Port Harcourt', role: 'Customer Success' },
];
export const TESTIMONIAL_NOTE = 'Demonstration testimonials — replace with genuine member feedback when available.';

export const FAQS = [
  { q: 'How does the service work?', a: 'You register, choose a subscription plan, and our team plus AI agent find suitable roles, prepare applications and submit them through permitted channels. Verified interview invitations appear in your dashboard.' },
  { q: 'What happens after payment?', a: 'Your subscription activates immediately. Our team reviews your profile and begins matching you with opportunities included in your plan.' },
  { q: 'How are jobs selected?', a: 'Jobs are discovered by the agent and reviewed by our team. Matches are scored on skills, experience and location before reaching you.' },
  { q: 'What counts as a successful interview?', a: 'An interview invitation that is verified by our team and confirmed by the employer. Only verified interviews count toward your plan allowance.' },
  { q: 'Can I change my job preferences?', a: 'Yes. Update your preferred role, skills, location and employment type anytime from your profile settings.' },
  { q: 'Is employment guaranteed?', a: 'No. We provide matching, application preparation and interview access. Hiring decisions always rest with the employer.' },
  { q: 'What happens when my interview allowance is exhausted?', a: 'Your dashboard shows remaining interviews clearly. You can upgrade your plan at any time to access more opportunities.' },
];

/* ---------- Admin analytics ---------- */
export const REVENUE_SERIES = [
  { month: 'Jul', revenue: 420000, subs: 34 }, { month: 'Aug', revenue: 510000, subs: 41 },
  { month: 'Sep', revenue: 480000, subs: 38 }, { month: 'Oct', revenue: 620000, subs: 47 },
  { month: 'Nov', revenue: 735000, subs: 55 }, { month: 'Dec', revenue: 810000, subs: 61 },
];
export const SIGNUPS_SERIES = [
  { day: 'Mon', signups: 12 }, { day: 'Tue', signups: 18 }, { day: 'Wed', signups: 15 },
  { day: 'Thu', signups: 22 }, { day: 'Fri', signups: 19 }, { day: 'Sat', signups: 9 }, { day: 'Sun', signups: 7 },
];
export const PLAN_SPLIT = [
  { name: 'Basic', value: 46 }, { name: 'Advanced', value: 38 }, { name: 'Pro', value: 16 },
];
export const PLAN_COLORS = { Basic: '#64748b', Advanced: '#2563eb', Pro: '#16a34a' };
export const STATUS_SPLIT = [
  { name: 'Submitted', value: 38 }, { name: 'Under Review', value: 21 }, { name: 'Interview', value: 17 }, { name: 'Rejected', value: 14 }, { name: 'Matched', value: 10 },
];
export const AGENT_ACTIVITY_30D = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`, jobs: 8 + ((i * 7) % 15), matches: 20 + ((i * 11) % 30), prepared: 5 + ((i * 5) % 12),
}));

/* ---------- AI Agent ---------- */
export const AGENT_STATUS = {
  state: 'Running', lastRun: '2026-12-28 06:00', nextRun: '2026-12-29 06:00',
  uptime: '99.7%', version: 'agent-v2.4.1',
};
export const AGENT_METRICS = [
  { label: 'Jobs discovered (24h)', value: '142', delta: '+18%', tone: 'blue', icon: 'search' },
  { label: 'Jobs matched', value: '37', delta: '+6', tone: 'green', icon: 'sparkles' },
  { label: 'Applications prepared', value: '21', delta: '+4', tone: 'violet', icon: 'file-edit' },
  { label: 'Applications submitted', value: '17', delta: '+3', tone: 'cyan', icon: 'send' },
  { label: 'Errors (24h)', value: '2', delta: '-1', tone: 'red', icon: 'alert-triangle' },
];
export const AGENT_LOGS = [
  { time: '06:00:12', icon: 'play', text: 'Scheduled run started — scanning 5 job sources', tone: 'blue' },
  { time: '06:00:41', icon: 'search', text: 'Discovered 34 new vacancies on LinkedIn Nigeria', tone: 'blue' },
  { time: '06:02:03', icon: 'search', text: 'Discovered 22 vacancies on Jobberman', tone: 'blue' },
  { time: '06:04:18', icon: 'sparkles', text: 'Analyzed requirements for 56 listings — 12 passed relevance filter', tone: 'violet' },
  { time: '06:05:44', icon: 'users', text: 'Matched 8 candidates to open roles (threshold ≥ 70%)', tone: 'green' },
  { time: '06:07:20', icon: 'file-edit', text: 'Prepared 4 applications (CV + cover letter drafts)', tone: 'cyan' },
  { time: '06:08:02', icon: 'send', text: 'Queued 3 applications for admin review — none auto-submitted', tone: 'amber' },
  { time: '06:09:31', icon: 'alert-triangle', text: 'Warning: Jobberman feed returned partial data — retry scheduled', tone: 'red' },
  { time: '06:10:14', icon: 'check-circle', text: 'Run completed in 10m 02s — 142 jobs discovered, 0 submissions sent', tone: 'green' },
];
export const AGENT_MATCHES = [
  { candidate: 'Amara Nwosu', job: 'Frontend Developer (React) — Cloudnine', score: 97, skills: 'React, JS, CSS', exp: '3y / req 3y', loc: 'Remote / Remote', status: 'Approved' },
  { candidate: 'Tunde Bakare', job: 'Accountant — Verdant Foods', score: 84, skills: 'Excel, QuickBooks', exp: '4y / req 3y', loc: 'Ibadan / Remote', status: 'Pending' },
  { candidate: 'Funke Adeyemi', job: 'HR Coordinator — Solstice', score: 78, skills: 'Recruitment, Admin', exp: '2y / req 1y', loc: 'Abuja / Lagos', status: 'Pending' },
  { candidate: 'Chioma Obi', job: 'QA Analyst — Mediplus', score: 91, skills: 'QA, ISTQB', exp: '3y / req 2y', loc: 'Lagos / Lagos', status: 'Approved' },
  { candidate: 'Ibrahim Musa', job: 'Warehouse Supervisor — Apex', score: 66, skills: 'Inventory, Safety', exp: '1y / req 2y', loc: 'Lagos / Lagos', status: 'Rejected' },
];
export const AGENT_QUEUE = [
  { id: 'PQ-1', candidate: 'Amara Nwosu', job: 'Frontend Developer (React)', type: 'Cover letter + CV', status: 'Awaiting review', prepared: '2026-12-28 05:41' },
  { id: 'PQ-2', candidate: 'Chioma Obi', job: 'QA Analyst — Mediplus', type: 'Cover letter + CV', status: 'Awaiting review', prepared: '2026-12-28 05:44' },
  { id: 'PQ-3', candidate: 'Tunde Bakare', job: 'Accountant — Verdant Foods', type: 'Cover letter only', status: 'Awaiting review', prepared: '2026-12-28 05:52' },
  { id: 'PQ-4', candidate: 'Funke Adeyemi', job: 'HR Coordinator — Solstice', type: 'CV rewrite', status: 'Awaiting review', prepared: '2026-12-28 06:01' },
];
export const AGENT_SOURCES = [
  { name: 'LinkedIn Nigeria', enabled: true, frequency: 'Every 6h', found: 34, errors: 0 },
  { name: 'Jobberman', enabled: true, frequency: 'Every 6h', found: 22, errors: 1 },
  { name: 'Indeed NG', enabled: true, frequency: 'Every 12h', found: 18, errors: 0 },
  { name: 'Company career pages', enabled: true, frequency: 'Every 12h', found: 11, errors: 0 },
  { name: 'Internal partner feed', enabled: false, frequency: 'Every 24h', found: 0, errors: 0 },
];

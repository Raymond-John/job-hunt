/* Demo interviews — only "Confirmed" items count as verified
   employer invitations; everything else is pending review. */
export const INTERVIEWS = [
  { id: 'I-01', applicationId: 'A-102', job: 'Junior Data Analyst', company: 'Meridian Analytics', date: '2027-01-06', time: '10:00 AM WAT', type: 'Video call (Google Meet)', link: 'https://meet.google.com/abc-defg-hij', status: 'Confirmed', instructions: 'Prepare a 5-minute walkthrough of your Meridian application project. Have your CV and a notebook ready. The panel includes the Head of Analytics.', counted: true },
  { id: 'I-02', applicationId: 'A-105', job: 'Logistics Coordinator', company: 'Northgate Logistics', date: '2026-12-18', time: '2:30 PM WAT', type: 'In-person', link: '', status: 'Completed', instructions: 'Report to the Northgate head office, 14 Trans-Amadi Road, Port Harcourt. Bring original certificates.', counted: true },
  { id: 'I-03', applicationId: 'A-104', job: 'Quality Assurance Analyst', company: 'Mediplus Diagnostics', date: '', time: '', type: 'TBD', link: '', status: 'Pending Verification', instructions: 'Employer invitation received — details are being verified by the platform team before confirmation.', counted: false },
];

export const INTERVIEW_STATS = { total: 2, remaining: 1, upcoming: 1, completed: 1 };

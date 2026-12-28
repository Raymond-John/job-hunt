/* Demo user records — sample content only. */
export const CURRENT_USER = {
  id: 'U-1001', name: 'Amara Nwosu', first: 'Amara',
  email: 'amara.nwosu@example.com', phone: '+234 803 555 0142',
  role: 'user', plan: 'Advanced', planId: 'advanced',
  subscriptionStatus: 'Active', interviewsAllowed: 2, interviewsUsed: 1,
  joined: '2026-11-02', location: 'Lagos',
};

export const DEMO_USERS = [
  { id: 'U-1001', name: 'Amara Nwosu', email: 'amara.nwosu@example.com', phone: '+234 803 555 0142', plan: 'Advanced', interviews: 1, joined: '2026-11-02', status: 'Active', cvScore: 86 },
  { id: 'U-1002', name: 'Tunde Bakare', email: 'tunde.bakare@example.com', phone: '+234 805 221 7781', plan: 'Pro', interviews: 2, joined: '2026-10-18', status: 'Active', cvScore: 74 },
  { id: 'U-1003', name: 'Funke Adeyemi', email: 'funke.adeyemi@example.com', phone: '+234 809 664 1209', plan: 'Basic', interviews: 0, joined: '2026-12-01', status: 'Active', cvScore: 68 },
  { id: 'U-1004', name: 'Chidi Okonkwo', email: 'chidi.okonkwo@example.com', phone: '+234 701 339 4450', plan: 'Advanced', interviews: 2, joined: '2026-09-21', status: 'Suspended', cvScore: 91 },
  { id: 'U-1005', name: 'Blessing Eze', email: 'blessing.eze@example.com', phone: '+234 812 907 3321', plan: 'Pro', interviews: 1, joined: '2026-11-25', status: 'Active', cvScore: 79 },
  { id: 'U-1006', name: 'Ibrahim Musa', email: 'ibrahim.musa@example.com', phone: '+234 706 118 9904', plan: 'Basic', interviews: 1, joined: '2026-10-30', status: 'Active', cvScore: 63 },
  { id: 'U-1007', name: 'Chioma Obi', email: 'chioma.obi@example.com', phone: '+234 818 452 6617', plan: 'Advanced', interviews: 0, joined: '2026-12-10', status: 'Active', cvScore: 84 },
  { id: 'U-1008', name: 'Segun Alabi', email: 'segun.alabi@example.com', phone: '+234 803 778 2210', plan: 'Pro', interviews: 1, joined: '2026-09-05', status: 'Inactive', cvScore: 58 },
  { id: 'U-1009', name: 'Halima Yusuf', email: 'halima.yusuf@example.com', phone: '+234 905 330 7782', plan: 'Basic', interviews: 0, joined: '2026-12-15', status: 'Active', cvScore: 71 },
  { id: 'U-1010', name: 'Emeka Nwachukwu', email: 'emeka.n@example.com', phone: '+234 809 115 4438', plan: 'Advanced', interviews: 1, joined: '2026-08-14', status: 'Active', cvScore: 88 },
];

export const PROFILE = {
  personal: { name: 'Amara Nwosu', email: 'amara.nwosu@example.com', phone: '+234 803 555 0142' },
  career: {
    position: 'Data Analyst', skills: ['SQL', 'Excel', 'Python', 'Tableau', 'Communication'],
    experience: '3', location: 'Lagos', employmentType: 'Hybrid',
  },
  links: { linkedin: 'https://linkedin.com/in/amara-nwosu', github: '', portfolio: 'https://amaranwosu.dev' },
  documents: [
    { id: 'd1', name: 'Amara_Nwosu_CV.pdf', type: 'CV', size: '184 KB', uploaded: '2026-11-03' },
    { id: 'd2', name: 'Cover_Letter_Meridian.docx', type: 'Cover Letter', size: '62 KB', uploaded: '2026-12-18' },
    { id: 'd3', name: 'Data_Analytics_Cert.pdf', type: 'Certification', size: '410 KB', uploaded: '2026-11-20' },
  ],
};

export const MODEL_WISE_BUSINESS_CARDS = [
  {
    id: "free-job-posting",
    icon: "briefcase",
    title: "Free Job Posting",
    subtitle: "Recruiter self-service · no posting fee",
    metrics: [
      { label: "Total recruiters using free plan", value: "980" },
      { label: "Free jobs posted", value: "214" },
      { label: "Free internships posted", value: "138" },
      { label: "Applications received", value: "14,820" },
    ],
    rulesBox: {
      title: "Free-plan rules",
      items: [
        "5 free jobs per recruiter / month",
        "50 applications per job / month",
        "Independent 50-application allowance per job",
        "Monthly quota reset on the 1st",
      ],
    },
    chart: {
      type: "bars",
      title: "Free postings vs application volume",
      badge: "Chart",
      items: [
        { label: "214", value: 214, color: "#1D63ED" },
        { label: "138", value: 138, color: "#1D63ED" },
        { label: "148k", value: 148, color: "#10B981" },
      ],
    },
  },
  {
    id: "paid-job-posting",
    icon: "sparkles",
    title: "Paid Job Posting",
    subtitle: "Additional recruiter posting capacity",
    metrics: [
      { label: "Total recruiters using paid jobs", value: "245" },
      { label: "Total paid jobs posted", value: "1,435" },
      { label: "Applications received", value: "71,200" },
      { label: "Paid jobs posted this month", value: "42" },
    ],
    revenue: {
      label: "Revenue collected",
      value: "₹1,25,958",
    },
    chart: {
      type: "trend",
      title: "Paid job posting & revenue trend",
      badge: "₹2,999 / job",
      items: [
        { label: "Aug", value: 52, color: "#1D63ED" },
        { label: "Sep", value: 64, color: "#1D63ED" },
        { label: "Oct", value: 76, color: "#1D63ED" },
        { label: "Nov", value: 92, color: "#1D63ED" },
        { label: "Dec", value: 42, color: "#10B981" },
      ],
    },
  },
  {
    id: "managed-hiring",
    icon: "users",
    title: "Managed Hiring / Premium Opportunities",
    subtitle: "One model · B2B and B2C naming",
    metrics: [
      { label: "Companies using Managed Hiring", value: "84" },
      { label: "Managed Hiring HR accounts", value: "32" },
      { label: "Active manager accounts", value: "14" },
      { label: "Student applications received", value: "1,640" },
      { label: "Candidates selected", value: "118" },
      { label: "Application fee revenue", value: "₹4,90,360" },
    ],
    chart: {
      type: "funnel",
      title: "Managed hiring selection funnel",
      badge: "₹299 / app",
      items: [
        { label: "Applied", valueText: "1,640", percent: 100, color: "#1D63ED" },
        { label: "Screened", valueText: "890", percent: 54, color: "#1D63ED" },
        { label: "Selected", valueText: "118", percent: 18, color: "#10B981" },
      ],
    },
  },
  {
    id: "career-support",
    title: "Career Support",
    subtitle: "Student career development plans",
    icon: "compass",
    metrics: [
      { label: "Total enrollment", value: "3,480" },
      { label: "Active enrollment", value: "1,120" },
      { label: "Expired enrollment", value: "2,360" },
      { label: "Pending sessions (in line)", value: "214" },
      { label: "Total closed tickets", value: "2,890" },
      { label: "Revenue collected", value: "₹1,48,200" },
    ],
    chart: {
      type: "donut",
      title: "Active / Expired / Pending sessions",
      rightText: "214 queued",
      percent: 32,
      items: [
        { label: "Active", valueText: "(1,120)", percent: 75, color: "#1D63ED" },
        { label: "Expired", valueText: "(2,360)", percent: 90, color: "#94A3B8" },
        { label: "Pending Sessions", valueText: "(214)", percent: 45, color: "#F59E0B" },
      ],
    },
  },
  {
    id: "internship-program",
    title: "Internship Program",
    subtitle: "Paid student program",
    icon: "graduationCap",
    metrics: [
      { label: "Total enrollment", value: "1,145" },
      { label: "Active enrollment", value: "412" },
      { label: "Completed program", value: "733" },
      { label: "In progress", value: "364" },
      { label: "Total enquiries", value: "196" },
      { label: "Revenue collected", value: "₹4,20,000" },
    ],
    chart: {
      type: "columns",
      title: "Internship cohort progress",
      badge: "₹10,000 / seat",
      items: [
        { label: "Active", valueText: "412", percent: 62, color: "#1D63ED" },
        { label: "In progress", valueText: "364", percent: 55, color: "#F59E0B" },
        { label: "Completed", valueText: "733", percent: 100, color: "#10B981" },
      ],
    },
  },
  {
    id: "corporate-launchpad",
    title: "Corporate Launchpad",
    subtitle: "Corporate placement pathway",
    icon: "rocket",
    metrics: [
      { label: "Total candidates enrolled", value: "628" },
      { label: "Total registrations", value: "684" },
      { label: "Approved candidates", value: "592" },
      { label: "Payment pending (candidates)", value: "148" },
      { label: "Payment completed (candidates)", value: "444" },
      { label: "Total enquiries", value: "168" },
      { label: "Revenue collected", value: "₹8,45,000" },
    ],
    chart: {
      type: "columns",
      title: "Registration to full payment stage",
      badge: "60-day deployment",
      items: [
        { label: "Registered", valueText: "684", percent: 100, color: "#0B2E7A" },
        { label: "Approved", valueText: "592", percent: 86, color: "#1D63ED" },
        { label: "Paid", valueText: "444", percent: 65, color: "#10B981" },
      ],
    },
  },
  // Add the remaining 3 cards (e.g., Campus / College Drives, Resume / Career Services, Featured / Spotlight)
];
export const PLATFORM_OVERVIEW_CARDS = [
  {
    id: "total-registered-students",
    label: "Total Registered Students",
    value: "48,420",
    subtext: "All registered student accounts",
    subtextTone: "emerald",
    badge: { label: "Active", tone: "emerald" },
  },
  {
    id: "total-selected-students",
    label: "Total Selected Students",
    value: "6,840",
    subtext: "Selections across platform",
    subtextTone: "blue",
  },
  {
    id: "active-students",
    label: "Active Students",
    value: "34,190",
    subtext: "Active on portal in last 30 days",
    subtextTone: "slate",
  },
  {
    id: "total-active-recruiters",
    label: "Total Active Recruiters",
    value: "1,640",
    subtext: "Active employer accounts",
    subtextTone: "emerald",
    badge: { label: "Active", tone: "emerald" },
  },
  {
    id: "verified-recruiters",
    label: "Verified Recruiters",
    value: "1,412",
    subtext: "KYC & company verified",
    subtextTone: "blue",
  },
  {
    id: "total-companies",
    label: "Total Companies",
    value: "1,185",
    subtext: "Companies listed on platform",
    subtextTone: "slate",
  },
  {
    id: "active-jobs",
    label: "Active Jobs",
    value: "842",
    subtext: "Live full-time job openings",
    subtextTone: "emerald",
  },
  {
    id: "active-internships",
    label: "Active Internships",
    value: "442",
    subtext: "Live internship openings",
    subtextTone: "blue",
  },
  {
    id: "active-premium-opportunities",
    label: "Active Premium Opportunities",
    value: "218",
    subtext: "Managed hiring opportunities",
    subtextTone: "purple",
  },
  {
    id: "jobs-internships-under-review",
    label: "Jobs/Internships Under Review",
    value: "48",
    subtext: "Pending admin moderation",
    subtextTone: "amber",
  },
  {
    id: "total-applications",
    label: "Total Applications",
    value: "2,45,400",
    subtext: "Applications across all posts",
    subtextTone: "slate",
  },
  {
    id: "active-manager-accounts",
    label: "Active Manager Accounts",
    value: "14",
    subtext: "Managed hiring team managers",
    subtextTone: "blue",
  },
  {
    id: "active-premium-jobs-recruiter-accounts",
    label: "Active Premium Jobs Recruiter Accounts",
    value: "32",
    subtext: "Dedicated managed hiring HRs",
    subtextTone: "emerald",
  },
];

export const REVENUE_KPI_CARDS = [
  {
    id: "total-revenue",
    label: "Total Revenue",
    value: "₹8,45,600",
    subtext: "All-time successful revenue",
    subtextTone: "slate",
    icon: "rupee",
    iconTone: "blue",
  },
  {
    id: "today-revenue",
    label: "Today's Revenue",
    value: "₹18,500",
    subtext: "Successful transactions today",
    subtextTone: "slate",
    icon: "rupee",
    iconTone: "emerald",
  },
  {
    id: "month-revenue",
    label: "This Month's Revenue",
    value: "₹1,42,000",
    subtext: "↑ 18.6% vs previous month",
    subtextTone: "emerald",
    icon: "rupee",
    iconTone: "purple",
  },
  {
    id: "successful-txns",
    label: "Successful Transactions",
    value: "1,284",
    subtext: "All service payments",
    subtextTone: "slate",
    icon: "receipt",
    iconTone: "amber",
  },
];

export const REVENUE_GROWTH_SERIES = [
  { month: "Jun", current: 78, previous: 62 },
  { month: "Jul", current: 96, previous: 74 },
  { month: "Aug", current: 108, previous: 86 },
  { month: "Sep", current: 118, previous: 94 },
  { month: "Oct", current: 126, previous: 109 },
  { month: "Nov", current: 142, previous: 120 },
];

export const SERVICE_DONUT_SLICES = [
  { label: "Corporate Launchpad", percent: 55, color: "#1D63ED" },
  { label: "Internship Program", percent: 23, color: "#10B981" },
  { label: "Managed Hiring", percent: 13, color: "#F59E0B" },
  { label: "Other services", percent: 9, color: "#8B5CF6" },
];

export const SERVICE_REVENUE_BREAKDOWN = [
  { service: "Corporate Launchpad", payments: "2", revenue: "₹2,40,000", share: "28.4%" },
  { service: "Internship Program", payments: "3", revenue: "₹30,000", share: "3.5%" },
  { service: "Premium Job Posts", payments: "2", revenue: "₹5,998", share: "0.7%" },
  { service: "Managed Hiring", payments: "684", revenue: "₹2,04,516", share: "24.2%" },
  { service: "Career Support", payments: "3", revenue: "₹2,997", share: "0.4%" },
];

// const DEC_2026 = {
//   kpis: [
//     { id: "mh-hr", label: "Total Active HR / Recruiter Accounts", value: "32", tone: "slate" },
//     { id: "mh-mgr", label: "Total Active Manager Accounts", value: "14", tone: "slate" },
//     { id: "mh-apps", label: "Total Paid Applications Received", value: "1,640", tone: "indigo" },
//     { id: "mh-done", label: "Interviews Completed", value: "1,120", tone: "teal" },
//     { id: "mh-pend", label: "Pending Interviews", value: "520", tone: "amber" },
//   ],
//   funnel: [
//     { label: "Received", count: 1640, display: "1,640", color: "#1E1B4B" },
//     { label: "Completed", count: 1120, display: "1,120", color: "#4F46E5" },
//     { label: "Pending", count: 520, display: "520", color: "#D97706" },
//     { label: "Selected", count: 302, display: "302", color: "#0D9488" },
//   ],
// };

const fmt = (n) => n.toLocaleString("en-IN");

const buildPeriod = (badge, v) => ({
  badge,
  kpis: [
    { id: "mh-hr", label: "Total Active HR / Recruiter Accounts", value: String(v.hr), tone: "slate" },
    { id: "mh-mgr", label: "Total Active Manager Accounts", value: String(v.mgr), tone: "slate" },
    { id: "mh-apps", label: "Total Paid Applications Received", value: fmt(v.received), tone: "indigo" },
    { id: "mh-done", label: "Interviews Completed", value: fmt(v.completed), tone: "teal" },
    { id: "mh-pend", label: "Pending Interviews", value: fmt(v.pending), tone: "amber" },
  ],
  funnel: [
    ["Received", v.received, "#1E1B4B"],
    ["Completed", v.completed, "#4F46E5"],
    ["Pending", v.pending, "#D97706"],
    ["Selected", v.selected, "#0D9488"],
  ].map(([label, count, color]) => ({ label, count, display: fmt(count), color })),
});

const DEC_2026 = { hr: 32, mgr: 14, received: 1640, completed: 1120, pending: 520, selected: 302 };

export const MANAGED_HIRING_PERIOD_DATA = {
  THIS_MONTH: buildPeriod("This Month", DEC_2026),
  "2026-12": buildPeriod("December 2026", DEC_2026),
  "2026-11": buildPeriod("November 2026", {
    hr: 30, mgr: 13, received: 1490, completed: 1040, pending: 450, selected: 274,
  }),
  ALL_TIME: buildPeriod("All Time", {
    hr: 32, mgr: 14, received: 9840, completed: 7420, pending: 2420, selected: 1680,
  }),
};

export const HR_PERFORMANCE_RANKINGS = [
  { rank: "#1", name: "Priya Deshpande", target: 160, monthlyApps: 154, today: 14, interviewsDone: 138, pending: 16, progress: 96 },
  { rank: "#2", name: "Ankit Kulkarni", target: 150, monthlyApps: 141, today: 12, interviewsDone: 124, pending: 17, progress: 94 },
  { rank: "#3", name: "Sneha Nair", target: 150, monthlyApps: 136, today: 11, interviewsDone: 119, pending: 17, progress: 91 },
  { rank: "#4", name: "Rahul Chaturvedi", target: 140, monthlyApps: 122, today: 9, interviewsDone: 104, pending: 18, progress: 87 },
  { rank: "#5", name: "Divya Krishnan", target: 140, monthlyApps: 115, today: 10, interviewsDone: 96, pending: 19, progress: 82 },
];

export const INTERVIEW_STATUS_METRICS = [
  { label: "Applications received", value: 684, tone: "slate" },
  { label: "Interviews completed", value: 559, tone: "emerald", barPercent: 82, barColor: "#1D63ED" },
  { label: "Interviews pending", value: 125, tone: "amber", barPercent: 18, barColor: "#F59E0B" },
  { label: "Selected candidates", value: 46, tone: "slate" },
  { label: "Joining completed", value: 24, tone: "slate" },
];


export const JOBS_INTERNSHIP_KPI_CARDS = [
  {
    id: "full-time-posts",
    label: "Total Full-Time Job Posts",
    value: "286",
    subtext: "All job records",
    icon: "briefcase",
    iconTone: "blue",
  },
  {
    id: "internship-posts",
    label: "Total Internship Posts",
    value: "200",
    subtext: "All internship records",
    icon: "graduationCap",
    iconTone: "emerald",
  },
  {
    id: "active-opps-count",
    label: "Active Opportunities",
    value: "486",
    subtext: "Currently published",
    icon: "check",
    iconTone: "amber",
  },
  {
    id: "expired-opps-count",
    label: "Expired Opportunities",
    value: "74",
    subtext: "Past closing date",
    icon: "clock",
    iconTone: "rose",
  },
];

export const OPPORTUNITY_STATUS_ROWS = [
  {
    type: "Full-Time Jobs",
    totalPosts: "286",
    freePosts: "236",
    premiumPosts: "50",
    active: "275",
    applications: "5,830",
  },
  {
    type: "Internships",
    totalPosts: "200",
    freePosts: "200",
    premiumPosts: "0",
    active: "211*",
    applications: "2,820",
  },
];

export const LIVE_VACANCY_KPI_CARDS = [
  {
    id: "vac-fulltime",
    value: "1,250",
    label: "Full-Time Vacancies",
    subtext: "All active full-time openings",
    footer: "275 active job posts",
    icon: "briefcase",
    iconTone: "blue",
  },
  {
    id: "vac-internship",
    value: "850",
    label: "Internship Vacancies",
    subtext: "All active internship openings",
    footer: "Active internship posts",
    icon: "graduationCap",
    iconTone: "emerald",
  },
  {
    id: "vac-fresher",
    value: "620",
    label: "Fresher Vacancies",
    subtext: "Subset of full-time vacancies",
    footer: "0–2 years experience criteria",
    icon: "userPlus",
    iconTone: "amber",
  },
  {
    id: "vac-experienced",
    value: "630",
    label: "Experienced Vacancies",
    subtext: "Subset of full-time vacancies",
    footer: "Experienced candidate criteria",
    icon: "award",
    iconTone: "purple",
  },
];

export const VACANCY_TYPE_DISTRIBUTION = [
  { label: "Full-time Jobs", count: "1,250", percent: 82, color: "#1D63ED" },
  { label: "Internships", count: "850", percent: 60, color: "#10B981" },
  { label: "Fresher (inside full-time)", count: "620", percent: 45, color: "#F59E0B" },
  { label: "Experienced (inside full-time)", count: "630", percent: 46, color: "#64748B" },
];

export const WORK_MODE_DISTRIBUTION = [
  { label: "On-site", count: "1,080", percent: 76, color: "#1D63ED" },
  { label: "Remote", count: "620", percent: 48, color: "#10B981" },
  { label: "Hybrid", count: "400", percent: 32, color: "#8B5CF6" },
];

export const VACANCY_INVENTORY_ROWS = [
  { metric: "Vacancies Added Today", count: "85", description: "New openings published today" },
  { metric: "Vacancies Added This Month", count: "420", description: "New opening inventory" },
  { metric: "Vacancies Filled", count: "428", description: "Positions marked as filled" },
  { metric: "Expired Opportunities", count: "74", description: "Expired posts, not live inventory" },
  { metric: "Closed Opportunities", count: "32", description: "Closed by recruiter or admin" },
];

export const CANDIDATE_ACTIVITY_KPI_CARDS = [
  {
    id: "new-reg",
    label: "New Registrations",
    value: "245",
    subtext: "This month",
    icon: "userPlus",
    iconTone: "blue",
  },
  {
    id: "completed-profiles",
    label: "Completed Profiles",
    value: "9,850",
    subtext: "Profile completion",
    icon: "check",
    iconTone: "emerald",
  },
  {
    id: "open-to-work",
    label: "Open to Work",
    value: "6,240",
    subtext: "Available candidates",
    icon: "briefcase",
    iconTone: "amber",
  },
  {
    id: "cand-job-apps",
    label: "Job Applications",
    value: "8,650",
    subtext: "All-time applications",
    icon: "fileText",
    iconTone: "purple",
  },
];

export const CANDIDATE_PREFERENCES_ROWS = [
  { category: "Internship Only", candidates: "2,150", share: "17.3%" },
  { category: "Internship + Fresher Job", candidates: "4,250", share: "34.1%" },
  { category: "Fresher Job Only", candidates: "3,100", share: "24.9%" },
  { category: "Experienced Job Only", candidates: "2,950", share: "23.7%" },
];

export const PLATFORM_ACTIVITY_SUMMARY = [
  { label: "Free Job Applications", value: "5,420" },
  { label: "Premium Job Applications", value: "3,230" },
  { label: "Career Support Enrollments", value: "125" },
  { label: "Internship Program Enrollments", value: "85" },
  { label: "Corporate Launchpad", value: "42" },
  { label: "Candidates Selected", value: "428" },
];

export const RECRUITER_ANALYTICS_KPI_CARDS = [
  {
    id: "total-rec-acc",
    label: "Total Recruiter Accounts",
    value: "325",
    icon: "building",
    iconTone: "blue",
  },
  {
    id: "verified-rec-acc",
    label: "Verified Accounts",
    value: "278",
    icon: "check",
    iconTone: "emerald",
  },
  {
    id: "under-verification",
    label: "Under Verification",
    value: "12",
    icon: "clock",
    iconTone: "amber",
  },
  {
    id: "blocked-accounts",
    label: "Blocked Accounts",
    value: "5",
    icon: "ban",
    iconTone: "rose",
  },
];

export const RECRUITER_PLAN_COMPANIES = [
  {
    company: "Eduvera",
    recruiters: 4,
    totalPosts: 24,
    freePosts: 18,
    paidPosts: 6,
    hired: 9,
    status: { label: "Verified", tone: "emerald" },
  },
  {
    company: "Tech Solutions",
    recruiters: 3,
    totalPosts: 18,
    freePosts: 14,
    paidPosts: 4,
    hired: 5,
    status: { label: "Verified", tone: "emerald" },
  },
  {
    company: "ABC Technologies",
    recruiters: 2,
    totalPosts: 12,
    freePosts: 12,
    paidPosts: 0,
    hired: 2,
    status: { label: "Under Review", tone: "amber" },
  },
];

export const ENQUIRY_KPI_CARDS = [
  { id: "total-enq", label: "Total Enquiries", value: "1,245", icon: "mail", iconTone: "blue" },
  { id: "pending-enq", label: "New / Pending", value: "18", icon: "clock", iconTone: "amber" },
  { id: "resolved-enq", label: "Resolved", value: "1,050", icon: "check", iconTone: "emerald" },
  { id: "converted-enq", label: "Converted", value: "177", icon: "trendingUp", iconTone: "purple" },
];

export const ENQUIRY_SOURCE_ROWS = [
  { category: "Student Contact Us", today: 4, month: 42, total: 380, status: { label: "18 Pending", tone: "amber" } },
  { category: "Career Support", today: 2, month: 28, total: 220, status: { label: "Follow-up", tone: "blue" } },
  { category: "College Partnership", today: 1, month: 15, total: 125, status: { label: "8 Pending", tone: "amber" } },
  { category: "Company Enquiries", today: 3, month: 33, total: 180, status: { label: "Active", tone: "emerald" } },
  { category: "Internship Program", today: 2, month: 20, total: 210, status: { label: "Follow-up", tone: "blue" } },
  { category: "Corporate Launchpad", today: 1, month: 12, total: 130, status: { label: "Active", tone: "emerald" } },
];

export const COLLEGE_PARTNERSHIP_KPI_CARDS = [
  { id: "college-enq", label: "Total College Enquiries", value: "125", icon: "graduationCap", iconTone: "blue" },
  { id: "college-confirmed", label: "Partnership Confirmed", value: "28", icon: "check", iconTone: "emerald" },
  { id: "college-followup", label: "Follow-ups Pending", value: "17", icon: "clock", iconTone: "amber" },
  { id: "college-registered", label: "Registered Colleges", value: "42", icon: "landmark", iconTone: "purple" },
];

export const COLLEGE_PIPELINE_ROWS = [
  { stage: "New Enquiry", colleges: 12, description: "Recently submitted enquiry" },
  { stage: "Contacted", colleges: 24, description: "Initial communication completed" },
  { stage: "Follow-up", colleges: 17, description: "Awaiting response" },
  { stage: "Partnership Confirmed", colleges: 28, description: "Partnership completed" },
];

export const PENDING_TASKS_LIST = [
  {
    title: "Recruiter Verification",
    subtitle: "Accounts awaiting approval",
    count: 12,
    icon: "shieldAlert",
    tone: "amber",
    path: "/admin/recruiter-accounts",
  },
  {
    title: "New Enquiries",
    subtitle: "Need quick follow-up",
    count: 18,
    icon: "mail",
    tone: "blue",
    path: "/admin/student-enquiries",
  },
  {
    title: "Pending Interviews",
    subtitle: "Managed hiring follow-up",
    count: 125,
    icon: "clock",
    tone: "purple",
    path: "/admin/premium-jobs-hr-recruiter",
  },
  {
    title: "Expiring Opportunities",
    subtitle: "Posts approaching expiry",
    count: 9,
    icon: "alertTriangle",
    tone: "rose",
    path: "/admin/posted-jobs",
  },
  {
    title: "HR Targets Below Progress",
    subtitle: "HR employees needing support",
    count: 2,
    icon: "trendingUp",
    tone: "slate",
    path: "/admin/premium-jobs-hr-recruiter",
  },
];

export const BUSINESS_FOLLOWUP_LIST = [
  {
    title: "Company Enquiry Follow-up",
    subtitle: "Contact pending",
    count: 6,
    icon: "building",
    tone: "blue",
    path: "/admin/managed-hiring-enquiries",
  },
  {
    title: "College Partnership Follow-up",
    subtitle: "TPO communication pending",
    count: 8,
    icon: "graduationCap",
    tone: "emerald",
    path: "/admin/college-tpo-enquiries",
  },
  {
    title: "Internship Enrollment Follow-up",
    subtitle: "Student interest",
    count: 5,
    icon: "fileText",
    tone: "purple",
    path: "/admin/internship-program-enrollments",
  },
  {
    title: "Corporate Launchpad Leads",
    subtitle: "Conversion follow-up",
    count: 4,
    icon: "rocket",
    tone: "amber",
    path: "/admin/corporate-launchpad-enrollments",
  },
];

export const RECENT_ADMIN_ACTIVITIES = [
  {
    title: "Recruiter account approved",
    meta: "Admin · Today, 10:30 AM",
    dotColor: "bg-blue-600",
  },
  {
    title: "New HR account created",
    meta: "Admin · Today, 11:15 AM",
    dotColor: "bg-emerald-500",
  },
  {
    title: "Monthly HR target updated",
    meta: "Manager · Yesterday, 4:20 PM",
    dotColor: "bg-amber-500",
  },
  {
    title: "Company visibility changed",
    meta: "Sub-admin · Yesterday, 3:45 PM",
    dotColor: "bg-purple-500",
  },
  {
    title: "Pricing plan updated",
    meta: "Super Admin · Yesterday, 2:10 PM",
    dotColor: "bg-rose-500",
  },
];

export const SYSTEM_HEALTH_ROWS = [
  { label: "Platform status", type: "badge", value: "Active", tone: "emerald" },
  { label: "Database connection", type: "badge", value: "Connected*", tone: "emerald" },
  { label: "Payment gateway", type: "badge", value: "Configured*", tone: "blue" },
  { label: "Last database sync", type: "text", value: "Demo timestamp" },
  { label: "Failed background tasks", type: "text", value: "—" },
  { label: "Last admin login", type: "text", value: "Today" },
];

export const QUICK_ADMIN_ACTIONS = [
  {
    title: "Add HR Account",
    subtitle: "Managed hiring",
    icon: "userPlus",
    path: "/admin/premium-jobs-hr-recruiter",
  },
  {
    title: "Manage Recruiters",
    subtitle: "Account management",
    icon: "building",
    path: "/admin/recruiter-accounts",
  },
  {
    title: "View Opportunities",
    subtitle: "Jobs & internships",
    icon: "briefcase",
    path: "/admin/posted-jobs",
  },
  {
    title: "View Enquiries",
    subtitle: "Follow-up management",
    icon: "mail",
    path: "/admin/student-enquiries",
  },
  {
    title: "Payment Management",
    subtitle: "Transactions and revenue",
    icon: "rupee",
    path: "/admin/payment-management",
  },
  {
    title: "Student Accounts",
    subtitle: "Candidate profiles",
    icon: "users",
    path: "/admin/student-accounts",
  },
  {
    title: "College Partnerships",
    subtitle: "TPO enquiries",
    icon: "graduationCap",
    path: "/admin/college-tpo-enquiries",
  },
  {
    title: "Pending Tasks",
    subtitle: "Admin follow-ups",
    icon: "alertTriangle",
    scrollToId: "pending-actions",
  },
];



// Mock data for Corporate Launchpad Program

export const LAUNCHPAD_STATS = {
  all: 248,
  rejected: 49,
  approved: 51,
  paymentDue: 51,
  paymentCompleted: 49,
  onboarded: 48,
};

export const JOB_ROLES = [
  "All Roles",
  "Software Developer",
  "Data Analyst",
  "Frontend Developer",
  "UI/UX Designer",
  "Full Stack Developer",
  "Business Analyst",
  "Data Engineer",
];

export const AVATAR_COLORS = [
  { bg: "bg-purple-100", text: "text-purple-700" },
  { bg: "bg-blue-100", text: "text-blue-700" },
  { bg: "bg-amber-100", text: "text-amber-700" },
  { bg: "bg-emerald-100", text: "text-emerald-700" },
  { bg: "bg-indigo-100", text: "text-indigo-700" },
  { bg: "bg-sky-100", text: "text-sky-700" },
  { bg: "bg-orange-100", text: "text-orange-700" },
  { bg: "bg-teal-100", text: "text-teal-700" },
];

export const CURRENT_YEAR = new Date().getFullYear();

// Helper: format a Date as "DD Mon YYYY"
const _M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmt = (d) => `${d.getDate()} ${_M[d.getMonth()]} ${d.getFullYear()}`;
const daysAgo = (n) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return fmt(d);
};

export const INITIAL_STUDENTS_DATA = [
  {
    id: 1, sNo: 1, uniqueId: "HLCP00123",
    name: "Aarav Sharma", avatar: "AS",
    avatarColor: { bg: "bg-purple-100", text: "text-purple-700" },
    email: "aarav.sharma@mail.com", phone: "+91 98765 43210",
    jobRole: "Software Developer",
    registrationDate: "10 Apr 2026",
    approvedDate: "—", paymentCompleteDate: "—",
    currentStatus: "Registration Completed",
    paidAmount: "₹1,000", totalAmount: "₹1,19,000",
    fee: 120000, program: "Corporate Launchpad",
    college: "IIT Delhi", degree: "B.Tech Computer Science",
    payments: [],
  },
  {
    id: 2, sNo: 2, uniqueId: "HLCP00124",
    name: "Priya Rao", avatar: "PR",
    avatarColor: { bg: "bg-blue-100", text: "text-blue-700" },
    email: "priya.rao@mail.com", phone: "+91 87654 32109",
    jobRole: "Data Analyst",
    registrationDate: "11 Apr 2026",
    approvedDate: "—", paymentCompleteDate: "—",
    currentStatus: "Not Approved",
    paidAmount: "₹1,000", totalAmount: "₹1,19,000",
    fee: 120000, program: "Corporate Launchpad",
    college: "BITS Pilani", degree: "B.E. Information Technology",
    payments: [],
  },
  {
    id: 3, sNo: 3, uniqueId: "HLCP00125",
    name: "Rohit Kumar", avatar: "RK",
    avatarColor: { bg: "bg-amber-100", text: "text-amber-700" },
    email: "rohit.kumar@mail.com", phone: "+91 76643 21098",
    jobRole: "Frontend Developer",
    registrationDate: "11 Apr 2026",
    approvedDate: "15 Apr 2026", paymentCompleteDate: "—",
    currentStatus: "Approved/Payment Due",
    paidAmount: "₹1,000", totalAmount: "₹1,19,000",
    fee: 120000, program: "Corporate Launchpad",
    college: "DTU Delhi", degree: "B.Tech Software Engineering",
    payments: [],
  },
  {
    id: 4, sNo: 4, uniqueId: "HLCP00126",
    name: "Neha Singh", avatar: "NS",
    avatarColor: { bg: "bg-emerald-100", text: "text-emerald-700" },
    email: "neha.singh@mail.com", phone: "+91 95432 10987",
    jobRole: "UI/UX Designer",
    registrationDate: "12 Apr 2026",
    approvedDate: "15 Apr 2026", paymentCompleteDate: "18 Apr 2026",
    currentStatus: "Payment Completed",
    paidAmount: "₹1,20,000", totalAmount: "₹1,20,000",
    fee: 120000, program: "Corporate Launchpad",
    college: "NID Ahmedabad", degree: "B.Des Communication Design",
    payments: [],
  },
  {
    id: 5, sNo: 5, uniqueId: "HLCP00127",
    name: "Vikram Iyer", avatar: "VI",
    avatarColor: { bg: "bg-indigo-100", text: "text-indigo-700" },
    email: "vikram.iyer@mail.com", phone: "+91 84321 09876",
    jobRole: "Full Stack Developer",
    registrationDate: daysAgo(45),
    approvedDate: daysAgo(40), paymentCompleteDate: daysAgo(35),
    currentStatus: "Onboarded",
    paidAmount: "₹1,20,000", totalAmount: "₹1,20,000",
    college: "NIT Trichy", degree: "B.Tech Computer Science",
  },
  {
    id: 6, sNo: 6, uniqueId: "HLCP00128",
    name: "Tanya Wilson", avatar: "TW",
    avatarColor: { bg: "bg-sky-100", text: "text-sky-700" },
    email: "tanya.wilson@mail.com", phone: "+91 93210 98765",
    jobRole: "Business Analyst",
    registrationDate: daysAgo(8),
    approvedDate: "—", paymentCompleteDate: "—",
    currentStatus: "Not Approved",
    paidAmount: "₹1,000", totalAmount: "₹1,19,000",
    college: "IIM Bangalore", degree: "MBA Analytics",
  },
  {
    id: 7, sNo: 7, uniqueId: "HLCP00129",
    name: "Karan Bhatia", avatar: "KB",
    avatarColor: { bg: "bg-orange-100", text: "text-orange-700" },
    email: "karan.bhatia@mail.com", phone: "+91 92109 87654",
    jobRole: "Data Engineer",
    registrationDate: daysAgo(35),
    approvedDate: daysAgo(30), paymentCompleteDate: "—",
    currentStatus: "Approved/Payment Due",
    paidAmount: "₹50,000", totalAmount: "₹69,000",
    college: "IIIT Hyderabad", degree: "B.Tech Computer Science",
  },
  {
    id: 8, sNo: 8, uniqueId: "HLCP00130",
    name: "Sneha Saini", avatar: "SS",
    avatarColor: { bg: "bg-teal-100", text: "text-teal-700" },
    email: "sneha.saini@mail.com", phone: "+91 91098 76543",
    jobRole: "Software Developer",
    registrationDate: daysAgo(18),
    approvedDate: "—", paymentCompleteDate: "—",
    currentStatus: "Rejected",
    paidAmount: "₹1,000", totalAmount: "₹1,19,000",
    college: "VIT Vellore", degree: "B.Tech Information Technology",
  },
  {
    id: 9, sNo: 9, uniqueId: "HLCP00131",
    name: "Aditya Roy", avatar: "AR",
    avatarColor: { bg: "bg-purple-100", text: "text-purple-700" },
    email: "aditya.roy@mail.com", phone: "+91 89876 54321",
    jobRole: "Data Analyst",
    registrationDate: daysAgo(55),
    approvedDate: daysAgo(50), paymentCompleteDate: "—",
    currentStatus: "Approved/Payment Due",
    paidAmount: "₹25,000", totalAmount: "₹94,000",
    college: "SRM University", degree: "B.Sc Data Science",
  },
  {
    id: 10, sNo: 10, uniqueId: "HLCP00132",
    name: "Pooja Sharma", avatar: "PS",
    avatarColor: { bg: "bg-blue-100", text: "text-blue-700" },
    email: "pooja.sharma@mail.com", phone: "+91 88765 43219",
    jobRole: "UI/UX Designer",
    registrationDate: daysAgo(3),
    approvedDate: "—", paymentCompleteDate: "—",
    currentStatus: "Not Approved",
    paidAmount: "₹1,000", totalAmount: "₹1,19,000",
    college: "Symbiosis Pune", degree: "B.Des User Experience",
  },
];

// Helper to generate full 248 records matching total
export const generateFullLaunchpadData = () => {
  const result = [...INITIAL_STUDENTS_DATA];
  const statuses = [
    "Rejected",
    "Not Approved",
    "Approved/Payment Due",
    "Payment Completed",
    "Onboarded",
  ];
  const roles = [
    "Software Developer",
    "Data Analyst",
    "Frontend Developer",
    "UI/UX Designer",
    "Full Stack Developer",
    "Business Analyst",
    "Data Engineer",
  ];
  const firstNames = [
    "Ananya", "Rahul", "Deepak", "Simran", "Varun", "Kavya", "Manish", "Divya",
    "Arvind", "Meera", "Siddharth", "Anjali", "Rishi", "Pallavi", "Nikhil"
  ];
  const lastNames = [
    "Verma", "Kapoor", "Patel", "Reddy", "Gupta", "Mishra", "Joshi", "Bansal",
    "Nair", "Das", "Choudhury", "Pillai", "Saxena", "Chawla", "Deshmukh"
  ];

  for (let i = 11; i <= 248; i++) {
    const fn = firstNames[i % firstNames.length];
    const ln = lastNames[(i * 3) % lastNames.length];
    const role = roles[(i * 2) % roles.length];
    const status = statuses[i % statuses.length];

    // Spread registration dates across last 0–65 days for realistic time cycles
    const dBack = (i * 7) % 65;
    const registrationDate = daysAgo(dBack);
    const approvedDBack = Math.max(0, dBack - 5);

    const approvedDate =
      status === "Approved/Payment Due" || status === "Payment Completed" || status === "Onboarded"
        ? daysAgo(approvedDBack)
        : "—";
    const paymentCompleteDate =
      status === "Payment Completed" || status === "Onboarded"
        ? daysAgo(Math.max(0, approvedDBack - 3))
        : "—";

    const paid =
      status === "Payment Completed" || status === "Onboarded"
        ? "₹1,20,000"
        : status === "Approved/Payment Due"
        ? `₹${((i % 4) + 1) * 25},000`
        : "₹1,000";
    const total =
      status === "Payment Completed" || status === "Onboarded"
        ? "₹1,20,000"
        : "₹1,19,000";

    result.push({
      id: i,
      sNo: i,
      uniqueId: `HLCP${String(i).padStart(5, "0")}`,
      name: `${fn} ${ln}`,
      avatar: `${fn[0]}${ln[0]}`,
      avatarColor: AVATAR_COLORS[i % AVATAR_COLORS.length],
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@mail.com`,
      phone: `+91 9${String(100000000 + i * 371).slice(0, 9)}`,
      jobRole: role,
      registrationDate,
      approvedDate,
      paymentCompleteDate,
      currentStatus: status,
      paidAmount: paid,
      totalAmount: total,
      college: "University of Delhi",
      degree: "B.Tech Computer Science",
    });
  }

  return result;
};

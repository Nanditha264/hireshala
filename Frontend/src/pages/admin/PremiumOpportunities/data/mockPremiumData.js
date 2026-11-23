export const MOCK_PREMIUM_STATS = {
  totalOpportunities: 248,
  thisMonth: 32,
  thisYear: 186,
  active: 196,
  inactive: 52,
  totalApplications: "8,426",
};

const BASE_RECRUITERS = [
  { name: "Priya Sharma", id: "REC-1012", mobile: "+91 98111 22334", email: "priya@designco.in" },
  { name: "Neha Verma", id: "REC-1020", mobile: "+91 98770 44556", email: "neha@marketwise.in" },
  { name: "Ishita Rao", id: "REC-1006", mobile: "+91 97660 77889", email: "ishita@codeworks.in" },
  { name: "Sana Khan", id: "REC-1018", mobile: "+91 98980 11220", email: "sana@peoplefirst.in" },
  { name: "Rohan Mehra", id: "REC-1002", mobile: "+91 98123 45678", email: "rohan@techcorp.in" },
  { name: "Ananya Sen", id: "REC-1014", mobile: "+91 98234 56789", email: "ananya@finanalytics.io" },
  { name: "Vikram Patel", id: "REC-1008", mobile: "+91 98345 67890", email: "vikram@cloudscale.net" },
  { name: "Meera Iyer", id: "REC-1015", mobile: "+91 98456 78901", email: "meera@growthhub.com" },
  { name: "Kunal Ghosh", id: "REC-1024", mobile: "+91 98567 89012", email: "kunal@apexlabs.com" },
  { name: "Deepika Joshi", id: "REC-1011", mobile: "+91 98678 90123", email: "deepika@innovate.co" },
];

const BASE_PROFILES = [
  { title: "UI/UX Design Intern", type: "Internship", company: "DesignCo Studios", location: "Bengaluru, Hybrid" },
  { title: "Digital Marketing Intern", type: "Internship", company: "MarketWise Media", location: "Mumbai, On-site" },
  { title: "Python Developer Intern", type: "Internship", company: "CodeWorks Systems", location: "Pune, Remote" },
  { title: "HR Operations Intern", type: "Internship", company: "PeopleFirst HR", location: "Delhi NCR, Hybrid" },
  { title: "Senior Frontend Engineer", type: "Job", company: "TechCorp Labs", location: "Bengaluru, Hybrid" },
  { title: "Data Scientist", type: "Job", company: "FinAnalytics Inc", location: "Hyderabad, On-site" },
  { title: "Backend Go Developer", type: "Job", company: "CloudScale Networks", location: "Pune, Remote" },
  { title: "Product Growth Manager", type: "Job", company: "GrowthHub Global", location: "Gurugram, Hybrid" },
  { title: "Full Stack Engineer", type: "Job", company: "Apex Digital Labs", location: "Noida, On-site" },
  { title: "React Native Mobile Intern", type: "Internship", company: "Mobility Apps", location: "Bengaluru, Remote" },
  { title: "Cloud DevOps Engineer", type: "Job", company: "InfraCloud Inc", location: "Chennai, Hybrid" },
  { title: "Business Intelligence Intern", type: "Internship", company: "DataPulse Corp", location: "Mumbai, Hybrid" },
];

// Generate exactly 248 records matching KPI stats: 196 Active, 52 Inactive
export const INITIAL_PREMIUM_OPPORTUNITIES = (() => {
  const records = [
    // The exact 4 records from screenshot
    {
      id: 1,
      sNo: 1,
      jobId: "INT-24017",
      profile: "UI/UX Design Intern",
      type: "Internship",
      recruiterName: "Priya Sharma",
      recruiterId: "REC-1012",
      mobile: "+91 98111 22334",
      email: "priya@designco.in",
      postedDate: "17 Nov 2026",
      rawPostedDate: "2026-11-17",
      totalApplications: 186,
      today: 9,
      thisMonth: 54,
      pendingInterviews: 14,
      completedInterviews: 21,
      status: "Active",
      companyName: "DesignCo Studios",
      location: "Bengaluru, Hybrid",
      stipendSalary: "₹25,000 / month",
      openings: 3,
      description: "Design intuitive user flows, build high-fidelity Figma components, and assist product squads.",
    },
    {
      id: 2,
      sNo: 2,
      jobId: "INT-24015",
      profile: "Digital Marketing Intern",
      type: "Internship",
      recruiterName: "Neha Verma",
      recruiterId: "REC-1020",
      mobile: "+91 98770 44556",
      email: "neha@marketwise.in",
      postedDate: "12 Nov 2026",
      rawPostedDate: "2026-11-12",
      totalApplications: 98,
      today: 4,
      thisMonth: 32,
      pendingInterviews: 8,
      completedInterviews: 16,
      status: "Inactive",
      companyName: "MarketWise Media",
      location: "Mumbai, On-site",
      stipendSalary: "₹18,000 / month",
      openings: 2,
      description: "Execute organic and paid search campaigns, track analytics, and generate growth reports.",
    },
    {
      id: 3,
      sNo: 3,
      jobId: "INT-24013",
      profile: "Python Developer Intern",
      type: "Internship",
      recruiterName: "Ishita Rao",
      recruiterId: "REC-1006",
      mobile: "+91 97660 77889",
      email: "ishita@codeworks.in",
      postedDate: "04 Nov 2026",
      rawPostedDate: "2026-11-04",
      totalApplications: 153,
      today: 7,
      thisMonth: 49,
      pendingInterviews: 11,
      completedInterviews: 24,
      status: "Active",
      companyName: "CodeWorks Systems",
      location: "Pune, Remote",
      stipendSalary: "₹22,000 / month",
      openings: 4,
      description: "Develop Python automation scripts, test REST endpoints, and support data engineering pipelines.",
    },
    {
      id: 4,
      sNo: 4,
      jobId: "INT-24011",
      profile: "HR Operations Intern",
      type: "Internship",
      recruiterName: "Sana Khan",
      recruiterId: "REC-1018",
      mobile: "+91 98980 11220",
      email: "sana@peoplefirst.in",
      postedDate: "21 Oct 2026",
      rawPostedDate: "2026-10-21",
      totalApplications: 117,
      today: 2,
      thisMonth: 16,
      pendingInterviews: 6,
      completedInterviews: 19,
      status: "Active",
      companyName: "PeopleFirst HR",
      location: "Delhi NCR, Hybrid",
      stipendSalary: "₹15,000 / month",
      openings: 2,
      description: "Coordinate candidate screening, interview scheduling, and candidate documentation management.",
    },
  ];

  // Inactive target: 52 total. Record #2 is Inactive, so we need 51 more Inactive records out of 244.
  let remainingInactive = 51;

  for (let i = 5; i <= 248; i++) {
    const prof = BASE_PROFILES[(i - 1) % BASE_PROFILES.length];
    const rec = BASE_RECRUITERS[(i - 1) % BASE_RECRUITERS.length];
    const isInternship = prof.type === "Internship";
    const prefix = isInternship ? "INT" : "JOB";
    const jobId = `${prefix}-${24000 + (250 - i)}`;

    // Set 51 items as inactive evenly distributed
    let isInactive = false;
    if (remainingInactive > 0 && i % 4 === 0) {
      isInactive = true;
      remainingInactive--;
    } else if (remainingInactive > 0 && 248 - i < remainingInactive) {
      isInactive = true;
      remainingInactive--;
    }

    const apps = 50 + ((i * 17) % 280);
    const today = (apps % 12) + 1;
    const thisMonth = Math.min(apps, Math.round(apps * 0.35) + 5);
    const pending = (apps % 15) + 3;
    const completed = (apps % 25) + 8;

    records.push({
      id: i,
      sNo: i,
      jobId,
      profile: prof.title,
      type: prof.type,
      recruiterName: rec.name,
      recruiterId: rec.id,
      mobile: rec.mobile,
      email: rec.email,
      postedDate: `${String((i % 28) + 1).padStart(2, "0")} Nov 2026`,
      rawPostedDate: `2026-11-${String((i % 28) + 1).padStart(2, "0")}`,
      totalApplications: apps,
      today,
      thisMonth,
      pendingInterviews: pending,
      completedInterviews: completed,
      status: isInactive ? "Inactive" : "Active",
      companyName: prof.company,
      location: prof.location,
      stipendSalary: isInternship ? "₹20,000 / month" : "12 - 18 LPA",
      openings: (i % 5) + 1,
      description: `Premium opportunity for ${prof.title} with high career growth and competitive compensation.`,
    });
  }

  return records;
})();

const RAW_INTERNSHIPS = [
  ["Software Engineering Intern", "HireShala", "Pune, Maharastra", "HYBRID", "2 Months", "₹ 20k - 30k / Month", "MANAGED BY HIRESHALA"],
  ["Research Intern (Technology)", "Microsoft", "Bengaluru, Karnataka", "HYBRID", "6 Months", "₹ 40k - 50k / Month", "POSTED DIRECTLY BY COMPANY"],
  ["Associate Business Intern", "Swiggy", "Pune, Maharastra", "On-site", "8 Months", "₹ 25k - 25k / Month", "POSTED DIRECTLY BY COMPANY"],
  ["Software Engineer Trainee", "HireShala", "Kolkata, West Bengal", "HYBRID", "6 Months", "₹ 22k - 30k / Month", "MANAGED BY HIRESHALA"],
  ["Frontend Developer Intern", "Google", "Hyderabad, Telangana", "HYBRID", "6 Months", "₹ 45k - 60k / Month", "POSTED DIRECTLY BY COMPANY"],
];

const RAW_JOBS = [
  ["Software Development Engineer", "HireShala", "Bengaluru, Karnataka", "HYBRID", "0-1 year", "₹ 6.0 - 9.0 LPA", "MANAGED BY HIRESHALA"],
  ["Associate Product Manager", "Swiggy", "Gurugram, Haryana", "HYBRID", "4-5 Year", "₹ 7.0 - 10.0 LPA", "POSTED DIRECTLY BY COMPANY"],
  ["Assistance System Engineer", "Tata Consultancy Services", "Bhopal, Madhya Pradesh", "On-site", "2-3 Year", "₹ 3.2-6.7 LPA", "POSTED DIRECTLY BY COMPANY"],
  ["Full Stack Developer", "Swiggy", "Pune, Maharashtra", "HYBRID", "1-2 Year", "₹ 8.0 - 12.0 LPA", "POSTED DIRECTLY BY COMPANY"],
  ["Backend Cloud Engineer", "Amazon", "Bengaluru, Karnataka", "HYBRID", "1-3 Year", "₹ 12.0 - 18.0 LPA", "POSTED DIRECTLY BY COMPANY"],
];

const buildOppList = (tuples, isJob) =>
  tuples.map(([title, company, location, workMode, val, det, badge], index) => ({
    id: `mock-${isJob ? "job" : "internship"}-${index}`,
    slug: `mock-${isJob ? "job" : "internship"}-${index}`,
    title,
    company,
    location,
    workMode,
    ...(isJob
      ? { experience: val, package: det, opportunityType: "JOB" }
      : { duration: val, stipend: det, opportunityType: "INTERNSHIP" }),
    badge,
    isManaged:
      badge?.toLowerCase().includes("managed") ||
      company?.toLowerCase().includes("hireshala"),
  }));

export const mockInternships = buildOppList(RAW_INTERNSHIPS, false);
export const mockJobs = buildOppList(RAW_JOBS, true);


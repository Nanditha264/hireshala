export const CURRENT_YEAR = new Date().getFullYear();

export const BASE_CONTACT_ENQUIRIES = [
  {
    id: 1,
    sNo: 1,
    uniqueId: "CLT500123",
    name: "Aditi Sharma",
    email: "aditi@example.com",
    mobile: "9876543210",
    subject: "General Inquiry",
    enquiryDate: `14 Apr ${CURRENT_YEAR}, 10:24 AM`,
    rawDate: `${CURRENT_YEAR}-04-14`,
    status: "Pending",
    description: "General question regarding candidate onboarding and verification timeline on the platform.",
  },
  {
    id: 2,
    sNo: 2,
    uniqueId: "CLT500124",
    name: "Rohan Mehta",
    email: "rohan@example.com",
    mobile: "9876501234",
    subject: "Partnership Opportunity",
    enquiryDate: `13 Apr ${CURRENT_YEAR}, 04:17 PM`,
    rawDate: `${CURRENT_YEAR}-04-13`,
    status: "Resolved",
    description: "Inquired about institutional partnership and college placement cell integration.",
  },
  {
    id: 3,
    sNo: 3,
    uniqueId: "CLT500125",
    name: "Sneha Verma",
    email: "sneha@example.com",
    mobile: "9123456780",
    subject: "Product Inquiry",
    enquiryDate: `12 Apr ${CURRENT_YEAR}, 11:03 AM`,
    rawDate: `${CURRENT_YEAR}-04-12`,
    status: "Resolved",
    description: "Asked about recruiter dashboard analytics tools and candidate shortlisting features.",
  },
  {
    id: 4,
    sNo: 4,
    uniqueId: "CLT500126",
    name: "Arjun Singh",
    email: "arjun@example.com",
    mobile: "9888776665",
    subject: "Event Collaboration",
    enquiryDate: `11 Apr ${CURRENT_YEAR}, 02:45 PM`,
    rawDate: `${CURRENT_YEAR}-04-11`,
    status: "Pending",
    description: "Proposed joint hackathon and campus hiring drive sponsorship.",
  },
  {
    id: 5,
    sNo: 5,
    uniqueId: "CLT500127",
    name: "Priya Nair",
    email: "priya@example.com",
    mobile: "9012345678",
    subject: "Support / Help",
    enquiryDate: `10 Apr ${CURRENT_YEAR}, 09:32 AM`,
    rawDate: `${CURRENT_YEAR}-04-10`,
    status: "Resolved",
    description: "Assisted with recruiter account password reset and MFA verification.",
  },
  {
    id: 6,
    sNo: 6,
    uniqueId: "CLT500128",
    name: "Karan Desai",
    email: "karan@example.com",
    mobile: "8765432109",
    subject: "Career Guidance",
    enquiryDate: `09 Apr ${CURRENT_YEAR}, 03:18 PM`,
    rawDate: `${CURRENT_YEAR}-04-09`,
    status: "Pending",
    description: "Looking for 1-on-1 resume review session with industry mentor.",
  },
  {
    id: 7,
    sNo: 7,
    uniqueId: "CLT500129",
    name: "Neha Gupta",
    email: "neha@example.com",
    mobile: "9345678901",
    subject: "Feedback",
    enquiryDate: `08 Apr ${CURRENT_YEAR}, 12:07 PM`,
    rawDate: `${CURRENT_YEAR}-04-08`,
    status: "Resolved",
    description: "Provided feedback on the mobile navigation experience. Acknowledged by product team.",
  },
  {
    id: 8,
    sNo: 8,
    uniqueId: "CLT500130",
    name: "Sarthak Jain",
    email: "sarthak@example.com",
    mobile: "9456789012",
    subject: "Website Issue",
    enquiryDate: `07 Apr ${CURRENT_YEAR}, 04:52 PM`,
    rawDate: `${CURRENT_YEAR}-04-07`,
    status: "Pending",
    description: "Reported intermittent loading issue on job search filters.",
  },
  {
    id: 9,
    sNo: 9,
    uniqueId: "CLT500131",
    name: "Isha Khan",
    email: "isha@example.com",
    mobile: "9210987654",
    subject: "Other",
    enquiryDate: `06 Apr ${CURRENT_YEAR}, 11:36 AM`,
    rawDate: `${CURRENT_YEAR}-04-06`,
    status: "Resolved",
    description: "Inquiry about CSR initiatives and NGO collaboration resolved.",
  },
  {
    id: 10,
    sNo: 10,
    uniqueId: "CLT500132",
    name: "Dev Patel",
    email: "dev@example.com",
    mobile: "9088765432",
    subject: "Business Collaboration",
    enquiryDate: `05 Apr ${CURRENT_YEAR}, 02:21 PM`,
    rawDate: `${CURRENT_YEAR}-04-05`,
    status: "Pending",
    description: "Proposed B2B training program for engineering graduates.",
  },
];

// Generate exactly 620 records (98 Pending, 522 Resolved) matching Screenshot 1
export const generateContactEnquiries = (totalCount = 620) => {
  const list = [];
  const targetPending = 98;
  const targetResolved = totalCount - targetPending; // 522

  let pendingCount = 0;
  let resolvedCount = 0;

  for (let i = 1; i <= totalCount; i++) {
    const base = BASE_CONTACT_ENQUIRIES[(i - 1) % BASE_CONTACT_ENQUIRIES.length];

    let status = "Resolved";
    if (i <= 10) {
      status = base.status;
      if (status === "Pending") pendingCount++;
      else resolvedCount++;
    } else {
      if (pendingCount < targetPending && (i % 6 === 0 || resolvedCount >= targetResolved)) {
        status = "Pending";
        pendingCount++;
      } else {
        status = "Resolved";
        resolvedCount++;
      }
    }

    const uniqueNum = 500123 + (i - 1);
    list.push({
      ...base,
      id: i,
      sNo: i,
      uniqueId: `CLT${uniqueNum}`,
      status,
    });
  }

  return list;
};

export const INITIAL_CONTACT_ENQUIRIES = generateContactEnquiries(620);

export const computeContactStats = (enquiries = []) => {
  const total = enquiries.length;
  const pending = enquiries.filter((e) => e.status === "Pending").length;
  const resolved = enquiries.filter((e) => e.status === "Resolved").length;
  return { total, pending, resolved };
};

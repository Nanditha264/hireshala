export const CURRENT_YEAR = new Date().getFullYear();

export const BASE_ENQUIRIES = [
  {
    id: 1,
    sNo: 1,
    uniqueId: "HR500123",
    name: "Aditi Sharma",
    email: "aditi@example.com",
    mobile: "9876543210",
    internshipProfile: "Marketing",
    enquiryDate: `14 Apr ${CURRENT_YEAR}, 10:24 AM`,
    rawDate: `${CURRENT_YEAR}-04-14`,
    status: "Pending",
    description: "Interested in the Marketing internship program. Wants to know more about the live project deliverables and stipend structure.",
  },
  {
    id: 2,
    sNo: 2,
    uniqueId: "HR500124",
    name: "Rohan Mehta",
    email: "rohan@example.com",
    mobile: "9876501234",
    internshipProfile: "Finance",
    enquiryDate: `13 Apr ${CURRENT_YEAR}, 04:17 PM`,
    rawDate: `${CURRENT_YEAR}-04-13`,
    status: "Resolved",
    description: "Inquired about financial modeling modules and mentorship hours. Support provided curriculum brochure and resolved query.",
  },
  {
    id: 3,
    sNo: 3,
    uniqueId: "HR500125",
    name: "Sneha Verma",
    email: "sneha@example.com",
    mobile: "9123456780",
    internshipProfile: "HR",
    enquiryDate: `12 Apr ${CURRENT_YEAR}, 11:03 AM`,
    rawDate: `${CURRENT_YEAR}-04-12`,
    status: "Resolved",
    description: "Had doubts regarding batch timing and weekend schedule. Successfully answered and resolved.",
  },
  {
    id: 4,
    sNo: 4,
    uniqueId: "HR500126",
    name: "Arjun Singh",
    email: "arjun@example.com",
    mobile: "9888776665",
    internshipProfile: "Data Analytics",
    enquiryDate: `11 Apr ${CURRENT_YEAR}, 02:45 PM`,
    rawDate: `${CURRENT_YEAR}-04-11`,
    status: "Pending",
    description: "Requested details on tools covered (Python, SQL, Tableau) and placement support guarantee.",
  },
  {
    id: 5,
    sNo: 5,
    uniqueId: "HR500127",
    name: "Priya Nair",
    email: "priya@example.com",
    mobile: "9012345678",
    internshipProfile: "Operations",
    enquiryDate: `10 Apr ${CURRENT_YEAR}, 09:32 AM`,
    rawDate: `${CURRENT_YEAR}-04-10`,
    status: "Resolved",
    description: "Inquired if college NOC is required. Clarified that program is fully online and self-paced alongside college.",
  },
  {
    id: 6,
    sNo: 6,
    uniqueId: "HR500128",
    name: "Karan Desai",
    email: "karan@example.com",
    mobile: "8765432109",
    internshipProfile: "Content Writing",
    enquiryDate: `09 Apr ${CURRENT_YEAR}, 03:18 PM`,
    rawDate: `${CURRENT_YEAR}-04-09`,
    status: "Pending",
    description: "Looking for SEO content writing and copywriting tracks. Waiting for course counselor callback.",
  },
  {
    id: 7,
    sNo: 7,
    uniqueId: "HR500129",
    name: "Neha Gupta",
    email: "neha@example.com",
    mobile: "9345678901",
    internshipProfile: "Design",
    enquiryDate: `08 Apr ${CURRENT_YEAR}, 12:07 PM`,
    rawDate: `${CURRENT_YEAR}-04-08`,
    status: "Resolved",
    description: "Asked about UI/UX tools and portfolio building guidance. Shared mentor details and resolved.",
  },
  {
    id: 8,
    sNo: 8,
    uniqueId: "HR500130",
    name: "Sarthak Jain",
    email: "sarthak@example.com",
    mobile: "9456789012",
    internshipProfile: "IT / Development",
    enquiryDate: `07 Apr ${CURRENT_YEAR}, 04:52 PM`,
    rawDate: `${CURRENT_YEAR}-04-07`,
    status: "Pending",
    description: "Full stack MERN internship query. Inquiring about scholarship test and enrollment link.",
  },
  {
    id: 9,
    sNo: 9,
    uniqueId: "HR500131",
    name: "Isha Khan",
    email: "isha@example.com",
    mobile: "9210987654",
    internshipProfile: "Research",
    enquiryDate: `06 Apr ${CURRENT_YEAR}, 11:36 AM`,
    rawDate: `${CURRENT_YEAR}-04-06`,
    status: "Resolved",
    description: "Academic market research project enquiry. Answered and resolved.",
  },
  {
    id: 10,
    sNo: 10,
    uniqueId: "HR500132",
    name: "Dev Patel",
    email: "dev@example.com",
    mobile: "9088765432",
    internshipProfile: "Business Development",
    enquiryDate: `05 Apr ${CURRENT_YEAR}, 02:21 PM`,
    rawDate: `${CURRENT_YEAR}-04-05`,
    status: "Pending",
    description: "Inquired about lead generation and corporate partnership modules. Follow-up scheduled.",
  },
];

// Generate 900 records with exactly 125 Pending and 775 Resolved matching screenshot numbers
export const generateEnquiries = (totalCount = 900) => {
  const list = [];
  const targetPending = 125;
  const targetResolved = totalCount - targetPending; // 775

  let pendingCount = 0;
  let resolvedCount = 0;

  for (let i = 1; i <= totalCount; i++) {
    const base = BASE_ENQUIRIES[(i - 1) % BASE_ENQUIRIES.length];

    // Determine status so totals match screenshot: 125 Pending, 775 Resolved
    let status = "Resolved";
    if (i <= 10) {
      status = base.status;
      if (status === "Pending") pendingCount++;
      else resolvedCount++;
    } else {
      if (pendingCount < targetPending && (i % 7 === 0 || resolvedCount >= targetResolved)) {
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
      uniqueId: `HR${uniqueNum}`,
      status,
    });
  }

  return list;
};

export const INITIAL_ENQUIRIES = generateEnquiries(900);

export const computeStats = (enquiries = []) => {
  const total = enquiries.length;
  const pending = enquiries.filter((e) => e.status === "Pending").length;
  const resolved = enquiries.filter((e) => e.status === "Resolved").length;
  return { total, pending, resolved };
};

export const STATUS_OPTIONS = ["All", "Pending", "Resolved"];

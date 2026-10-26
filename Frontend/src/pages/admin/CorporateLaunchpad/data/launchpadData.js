export const CURRENT_YEAR = new Date().getFullYear();

export const BASE_LAUNCHPAD_ENQUIRIES = [
  {
    id: 1,
    sNo: 1,
    uniqueId: "CLP500123",
    name: "Aditi Sharma",
    email: "aditi@example.com",
    mobile: "9876543210",
    topic: "Business Strategy",
    enquiryDate: `14 Apr ${CURRENT_YEAR}, 10:24 AM`,
    rawDate: `${CURRENT_YEAR}-04-14`,
    status: "Pending",
    description: "Interested in the Business Strategy module of Corporate Launchpad. Inquired about live executive coaching and corporate case studies.",
  },
  {
    id: 2,
    sNo: 2,
    uniqueId: "CLP500124",
    name: "Rohan Mehta",
    email: "rohan@example.com",
    mobile: "9876501234",
    topic: "Marketing",
    enquiryDate: `13 Apr ${CURRENT_YEAR}, 04:17 PM`,
    rawDate: `${CURRENT_YEAR}-04-13`,
    status: "Resolved",
    description: "Inquired about growth marketing curriculum and corporate certifications. Program advisor provided complete brochure.",
  },
  {
    id: 3,
    sNo: 3,
    uniqueId: "CLP500125",
    name: "Sneha Verma",
    email: "sneha@example.com",
    mobile: "9123456780",
    topic: "Finance",
    enquiryDate: `12 Apr ${CURRENT_YEAR}, 11:03 AM`,
    rawDate: `${CURRENT_YEAR}-04-12`,
    status: "Resolved",
    description: "Financial modeling and corporate valuation queries addressed by mentor.",
  },
  {
    id: 4,
    sNo: 4,
    uniqueId: "CLP500126",
    name: "Arjun Singh",
    email: "arjun@example.com",
    mobile: "9888776665",
    topic: "Product Management",
    enquiryDate: `11 Apr ${CURRENT_YEAR}, 02:45 PM`,
    rawDate: `${CURRENT_YEAR}-04-11`,
    status: "Pending",
    description: "Looking for corporate PM readiness and mock interview schedules.",
  },
  {
    id: 5,
    sNo: 5,
    uniqueId: "CLP500127",
    name: "Priya Nair",
    email: "priya@example.com",
    mobile: "9012345678",
    topic: "Operations",
    enquiryDate: `10 Apr ${CURRENT_YEAR}, 09:32 AM`,
    rawDate: `${CURRENT_YEAR}-04-10`,
    status: "Resolved",
    description: "Supply chain and business operations track query answered.",
  },
  {
    id: 6,
    sNo: 6,
    uniqueId: "CLP500128",
    name: "Karan Desai",
    email: "karan@example.com",
    mobile: "8765432109",
    topic: "Data Analytics",
    enquiryDate: `09 Apr ${CURRENT_YEAR}, 03:18 PM`,
    rawDate: `${CURRENT_YEAR}-04-09`,
    status: "Pending",
    description: "Corporate analytics tooling (Power BI, Advanced SQL) enquiry.",
  },
  {
    id: 7,
    sNo: 7,
    uniqueId: "CLP500129",
    name: "Neha Gupta",
    email: "neha@example.com",
    mobile: "9345678901",
    topic: "Sales",
    enquiryDate: `08 Apr ${CURRENT_YEAR}, 12:07 PM`,
    rawDate: `${CURRENT_YEAR}-04-08`,
    status: "Resolved",
    description: "Enterprise sales methodology enquiry resolved.",
  },
  {
    id: 8,
    sNo: 8,
    uniqueId: "CLP500130",
    name: "Sarthak Jain",
    email: "sarthak@example.com",
    mobile: "9456789012",
    topic: "HR",
    enquiryDate: `07 Apr ${CURRENT_YEAR}, 04:52 PM`,
    rawDate: `${CURRENT_YEAR}-04-07`,
    status: "Pending",
    description: "HR business partner and talent acquisition track enquiry.",
  },
  {
    id: 9,
    sNo: 9,
    uniqueId: "CLP500131",
    name: "Isha Khan",
    email: "isha@example.com",
    mobile: "9210987654",
    topic: "Content & Communication",
    enquiryDate: `06 Apr ${CURRENT_YEAR}, 11:36 AM`,
    rawDate: `${CURRENT_YEAR}-04-06`,
    status: "Resolved",
    description: "Corporate PR and communication strategy enquiry resolved.",
  },
  {
    id: 10,
    sNo: 10,
    uniqueId: "CLP500132",
    name: "Dev Patel",
    email: "dev@example.com",
    mobile: "9088765432",
    topic: "IT & Development",
    enquiryDate: `05 Apr ${CURRENT_YEAR}, 02:21 PM`,
    rawDate: `${CURRENT_YEAR}-04-05`,
    status: "Pending",
    description: "Cloud architecture and enterprise development enquiry.",
  },
];

// Generate exactly 620 records (98 Pending, 522 Resolved)
export const generateLaunchpadEnquiries = (totalCount = 620) => {
  const list = [];
  const targetPending = 98;
  const targetResolved = totalCount - targetPending; // 522

  let pendingCount = 0;
  let resolvedCount = 0;

  for (let i = 1; i <= totalCount; i++) {
    const base = BASE_LAUNCHPAD_ENQUIRIES[(i - 1) % BASE_LAUNCHPAD_ENQUIRIES.length];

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
      uniqueId: `CLP${uniqueNum}`,
      status,
    });
  }

  return list;
};

export const INITIAL_LAUNCHPAD_ENQUIRIES = generateLaunchpadEnquiries(620);

export const computeLaunchpadStats = (enquiries = []) => {
  const total = enquiries.length;
  const pending = enquiries.filter((e) => e.status === "Pending").length;
  const resolved = enquiries.filter((e) => e.status === "Resolved").length;
  return { total, pending, resolved };
};

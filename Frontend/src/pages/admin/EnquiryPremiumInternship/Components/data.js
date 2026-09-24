// Dummy data for the Premium Internship Program enquiry table.
// 40 unique records used to populate the table and the "Enquiry Details" modal.

const descriptions = {
  Resolved: [
    'My problem was resolved. Thank you for the quick support.',
    'Got the internship details sorted, issue closed on my end.',
    'The team helped me fix my enrollment problem, all good now.',
    'Payment issue was resolved after the call with support.',
    'Query regarding certificate was answered, marking as done.',
  ],
  Pending: [
    'Waiting for a response regarding my internship enrollment.',
    'Still waiting to hear back about the interview schedule.',
    'Submitted documents, awaiting verification from the team.',
    'Asked about fee structure, response pending from support.',
    'Requested a callback to discuss program details.',
  ],
  Rejected: [
    'Application did not meet the eligibility criteria this time.',
    'Enquiry closed as duplicate entry was already resolved.',
    'Could not proceed due to incomplete profile information.',
    'Program slot was full at the time of enquiry.',
    'Request was withdrawn by the applicant before processing.',
  ],
};

const rawNames = [
  'Rohit Sharma', 'Rohan Sharma', 'Anjanay Verma', 'Vikram Singh', 'Neha Patel',
  'Arjun Mehta', 'Sneha Iyer', 'Sakshi Mehra', 'Ananya Kapoor', 'Mohan Verma',
  'Sumanth Reddy', 'Priya Nair', 'Karthik Raman', 'Ishita Bose', 'Devansh Gupta',
  'Kavya Reddy', 'Aditya Joshi', 'Meera Pillai', 'Rahul Kapoor', 'Tanvi Desai',
  'Siddharth Rao', 'Pooja Choudhary', 'Nikhil Bansal', 'Ritika Malhotra', 'Varun Kulkarni',
  'Shreya Agarwal', 'Aman Tiwari', 'Divya Menon', 'Harsh Vora', 'Nandini Iyer',
  'Yash Thakur', 'Simran Kaur', 'Abhishek Nair', 'Ritu Chawla', 'Manish Pandey',
  'Swati Deshmukh', 'Gaurav Saxena', 'Anjali Bhatt', 'Kunal Khanna', 'Priyanka Sinha',
];

const statuses = ['Resolved', 'Pending', 'Rejected'];

function toEmail(name) {
  return name.toLowerCase().replace(/\s+/g, '.') + '@gmail.com';
}

function toPhone(seed) {
  // Deterministic 10-digit Indian-style mobile number starting 6-9.
  const first = 6 + (seed % 4);
  let rest = '';
  let n = seed * 7919 + 104729; // pseudo-random spread
  for (let i = 0; i < 9; i++) {
    rest += Math.abs(Math.floor(n / Math.pow(10, i))) % 10;
    n = n * 31 + 17;
  }
  return `+91 ${first}${rest}`.slice(0, 15);
}

export const dummyEnquiries = rawNames.map((name, index) => {
  const status = statuses[index % statuses.length];
  const descPool = descriptions[status];
  const description = descPool[index % descPool.length];
  const phone = toPhone(index + 1);

  return {
    id: index + 1,
    sNo: index + 1,
    name,
    email: toEmail(name),
    whatsapp: phone,
    mobile: phone,
    status,
    description,
  };
});

export const statusOptions = ['All', 'Pending', 'Resolved', 'Rejected'];

export function computeStats(enquiries) {
  const total = enquiries.length;
  const pending = enquiries.filter((e) => e.status === 'Pending').length;
  const resolved = enquiries.filter((e) => e.status === 'Resolved').length;
  const rejected = enquiries.filter((e) => e.status === 'Rejected').length;
  // "Enrolled" isn't a status in the table itself (it is a separate downstream
  // metric), so we derive a stable illustrative figure from resolved entries.
  const enrolled = resolved + Math.max(0, Math.round(rejected * 0.4));
  return { total, pending, resolved, rejected, enrolled };
}

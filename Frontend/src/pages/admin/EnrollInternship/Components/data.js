import { UserPlus, Briefcase, ClipboardList, CheckCircle2, Clock } from "lucide-react";

// ---------- Dummy candidate data (30 entries) ----------
const FIRST_NAMES = [
  "Rohan", "Anjanay", "Vikram", "Neha", "Arjun", "Sneha", "Sakshi", "Ananya",
  "Mohan", "Sumanth", "Priya", "Karan", "Ishita", "Devansh", "Riya", "Aditya",
  "Meera", "Yash", "Tanvi", "Rahul", "Pooja", "Siddharth", "Kavya", "Nikhil",
  "Divya", "Aryan", "Simran", "Harsh", "Nandini", "Varun",
];

const LAST_NAMES = [
  "Sharma", "Verma", "Singh", "Patel", "Mehta", "Iyer", "Mehra", "Kapoor",
  "Verma", "Reddy", "Nair", "Malhotra", "Rao", "Gupta", "Bose", "Chauhan",
  "Joshi", "Kulkarni", "Menon", "Bhatt", "Desai", "Pillai", "Agarwal", "Shetty",
  "Saxena", "Khanna", "Trivedi", "Chopra", "Bakshi", "Ghosh",
];

const DESCRIPTIONS = [
  "My internship experience was great and I learned a lot from the team.",
  "I would like to know about the next batch starting date.",
  "The placement support provided was excellent and very helpful.",
  "I am facing issues with my certificate. Please help me resolve it.",
  "My problem was resolved by the support team quickly.",
  "Interested in extending my internship for another month.",
  "The mentorship sessions were very informative and productive.",
  "I need help with my project submission portal access.",
  "Overall experience was wonderful. Highly recommend this program.",
  "Looking forward to the upcoming workshop mentioned in the newsletter.",
  "Please update my profile details on the portal.",
  "I completed all tasks successfully and awaiting feedback.",
  "The skill development sessions helped me grow professionally.",
  "Requesting a letter of recommendation from my mentor.",
  "I have submitted all assignments and waiting for evaluation.",
  "The team collaboration was smooth and very productive.",
  "Need to reschedule my final presentation due to health issues.",
  "The program exceeded my expectations in every aspect.",
  "I am grateful for the opportunity and hands-on experience gained.",
  "My internship is ongoing and I am enjoying the work environment.",
  "Please guide me on how to download my completion certificate.",
  "The project I worked on has been deployed successfully.",
  "I would like to provide feedback on the program curriculum.",
  "Looking for referral opportunities after completing the internship.",
  "Facing login issues on the student dashboard. Please assist.",
  "The resources provided during the internship were very useful.",
  "I have pending dues that need to be cleared before completion.",
  "Requesting clarification on the evaluation criteria for projects.",
  "My internship duration has been extended as per new guidelines.",
  "Thank you for the support throughout my internship journey.",
];

export const STATUSES = ["Completed", "Pending", "Ongoing"];

export const DUMMY_DATA = Array.from({ length: 30 }, (_, i) => {
  const first = FIRST_NAMES[i];
  const last = LAST_NAMES[i];
  const status = STATUSES[i % STATUSES.length];
  const days = 2 + ((i * 7) % 28);
  return {
    sno: i + 1,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@gmail.com`,
    phone: `+91 9${(100000000 + i * 7919 * 13).toString().slice(0, 9)}`,
    status,
    days,
    description: DESCRIPTIONS[i],
  };
});

export const STATUS_STYLES = {
  Completed: "text-emerald-600",
  Pending: "text-orange-500",
  Ongoing: "text-blue-600",
};

export const STATUS_DOT = {
  Completed: "bg-emerald-500",
  Pending: "bg-orange-500",
  Ongoing: "bg-blue-500",
};

// ---------- Status filter dropdown options ----------
// NOTE: "ALL" / "Ongoing" / "Pending" / "Completed" only — "Rejected" intentionally excluded.
export const FILTER_OPTIONS = [
  { label: "ALL", value: "ALL", color: "text-gray-900" },
  { label: "Ongoing", value: "Ongoing", color: "text-indigo-600" },
  { label: "Pending", value: "Pending", color: "text-orange-500" },
  { label: "Completed", value: "Completed", color: "text-emerald-600" },
];

// ---------- Top summary stat cards ----------
export const STATS = [
  { label: "TOTAL\nCANDIDATE", value: 128, icon: UserPlus, bg: "bg-blue-50", fg: "text-gray-700" },
  { label: "TOTAL\nCOMPANIES", value: 20, icon: Briefcase, bg: "bg-blue-50", fg: "text-blue-700" },
  { label: "ONGOING\nINTERNSHIP", value: 59, icon: ClipboardList, bg: "bg-indigo-50", fg: "text-indigo-600" },
  { label: "COMPLETED\nINTERNSHIP", value: 56, icon: CheckCircle2, bg: "bg-emerald-50", fg: "text-emerald-600" },
  { label: "PENDING\nINTERNSHIP", value: 14, icon: Clock, bg: "bg-orange-50", fg: "text-orange-500" },
];

export const ROWS_PER_PAGE_DEFAULT = 10;
export const ROWS_PER_PAGE_OPTIONS = [10, 20, 50];
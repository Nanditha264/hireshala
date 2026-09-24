import { initialEnquiries } from "../../CorporateLaunchpad/data/mockEnquiries";

export const initialStats = [
  { id: "candidate", title: "TOTAL\nCANDIDATE", value: "128", iconType: "candidate", iconBg: "bg-[#EBF2FE]", textColor: "text-[#002068]" },
  { id: "companies", title: "TOTAL\nCOMPANIES", value: "20", iconType: "companies", iconBg: "bg-[#E0F2FE]", textColor: "text-[#0284C7]" },
  { id: "ongoing", title: "ONGOING\nLAUNCHPAD", value: "59", iconType: "ongoing", iconBg: "bg-[#EFF6FF]", textColor: "text-[#2563EB]" },
  { id: "completed", title: "COMPLETED\nLAUNCHPAD", value: "56", iconType: "completed", iconBg: "bg-[#DCFCE7]", textColor: "text-[#16A34A]" },
  { id: "pending", title: "PENDING\nLAUNCHPAD", value: "14", iconType: "pending", iconBg: "bg-[#FFEDD5]", textColor: "text-[#EA580C]" },
];

const STATUS_MAP = ["Completed", "Completed", "Pending", "Pending", "Running", "Completed", "Running", "Pending", "Pending", "Pending"];
const TIME_CYCLES = ["25 Days", "21 Days", "02 Days", "14 Days", "26 Days", "21 Days", "17 Days", "19 Days", "20 Days", "13 Days"];

export const initialEnrollments = initialEnquiries.map((item, idx) => ({
  id: item.id,
  name: item.name,
  email: item.email,
  phone: item.whatsapp,
  status: STATUS_MAP[idx % STATUS_MAP.length] || (item.status === "Resolved" ? "Completed" : item.status === "Rejected" ? "Running" : "Pending"),
  timeCycle: TIME_CYCLES[idx % TIME_CYCLES.length] || `${(idx * 3 + 5) % 30 + 1} Days`,
  appliedDate: item.appliedDate,
  requirement: item.requirement,
}));

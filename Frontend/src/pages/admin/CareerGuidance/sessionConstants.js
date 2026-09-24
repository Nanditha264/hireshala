export const SESSION_STATUS = {
  COMPLETED: {
    label: "Completed",
    badge: "bg-[#DCFCE7] text-[#15803D]",
    modalBadge: "border-[#A7E8B9] bg-[#F0FFF4] text-[#008A2E]",
    button: "border-[#B7E8C4] bg-[#E9FAED] text-[#008A2E]",
  },

  PENDING: {
    label: "Pending",
    badge: "bg-[#FFF7ED] text-[#F97316]",
    modalBadge: "border-[#F8DCC0] bg-[#FFF9F3] text-[#F97316]",
    button: "border-[#F8DCC0] bg-[#FFF9F3] text-[#F97316]",
  },

  "ON HOLD": {
    label: "On Hold",
    badge: "bg-[#F3E8FF] text-[#9333EA]",
    modalBadge: "border-[#E4D3FA] bg-[#FBF5FF] text-[#8B5CF6]",
    button: "border-[#E4D3FA] bg-[#FBF5FF] text-[#8B5CF6]",
  },
};

export const STATUS_OPTIONS = ["PENDING", "COMPLETED", "ON HOLD"];

export const FILTER_LABELS = {
  "All Status": "Status",
  COMPLETED: "Completed",
  PENDING: "Pending",
  "ON HOLD": "On Hold",
};
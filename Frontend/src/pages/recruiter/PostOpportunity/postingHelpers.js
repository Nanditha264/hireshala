import {
  Briefcase,
  Users,
  Building,
  Calendar,
  Heart,
  Clock,
  Zap,
  Gift,
  BookOpen,
  Home,
  Wifi,
  UtensilsCrossed,
  Truck,
  Car,
  TrendingUp,
} from "lucide-react";

// --- STATIC DROPDOWN & SELECTION CONSTANTS ---

export const EXPERIENCE_LEVEL_OPTIONS = [
  "Fresher",
  "0-1 Years",
  "1-2 Years",
  "2-4 Years",
  "5+ Years",
];

export const JOB_CATEGORY_OPTIONS = [
  "Engineering",
  "Design",
  "Product",
  "Marketing",
  "Sales",
  "HR & Operations",
  "Finance & Accounting",
  "Customer Support",
  "Operations",
  "Legal",
  "Business Development",
  "Content & Communications",
  "Quality Assurance",
  "Supply Chain & Logistics",
  "Research & Development",
  "Administration",
];

export const DOMAIN_OPTIONS = [
  "Quantum Computing",
  "AR/VR (Augmented & Virtual Reality)",
  "Internet of Things (IoT)",
  "Network Engineering",
  "Cloud Computing",
  "Data Analytics",
  "Software Development",
  "Web Development",
  "Mobile App Development",
  "Artificial Intelligence (AI)",
  "Machine Learning (ML)",
  "Data Science",
  "Ethical Hacking",
  "System Administration",
  "Database Administration",
  "Data Engineering",
  "DevOps",
  "Cybersecurity",
  "Blockchain",
  "UI/UX Design",
  "Game Development",
  "Embedded Systems",
  "Robotics",
  "Big Data",
  "Natural Language Processing (NLP)",
  "Computer Vision",
  "E-commerce",
  "FinTech",
  "EdTech",
  "HealthTech",
];

export const WORK_MODE_OPTIONS = ["On-site", "Remote", "Hybrid", "Open to all"];

export const RECOMMENDED_SKILLS = [
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Redux",
  "REST API",
  "Next.js",
  "Docker",
  "GraphQL",
  "PostgreSQL",
  "Kubernetes",
  "Python",
  "Figma",
];

export const AVAILABLE_HIGHLIGHTS = [
  "Fast Hiring",
  "Immediate Joiners Preferred",
  "Flexible Culture",
  "Career Growth",
  "Startup Environment",
  "Product Company",
  "MNC",
];

export const DEPARTMENT_OPTIONS = [
  "Engineering",
  "Marketing",
  "Design",
  "Sales",
  "HR",
  "Finance",
  "Operations",
  "Customer Support",
  "Legal",
  "Business Development",
  "Content & Communications",
  "Quality Assurance",
  "Supply Chain & Logistics",
  "Research & Development",
  "Administration",
];

export const CATEGORY_OPTIONS = DOMAIN_OPTIONS;

export const DURATION_OPTIONS = ["2 Months", "3 Months", "6 Months"];

export const INTERNSHIP_TYPE_OPTIONS = ["Paid", "Unpaid"];

export const BENEFITS_LIST = [
  { key: "healthInsurance", label: "Health Insurance", icon: Heart },
  { key: "providentFund", label: "Provident Fund", icon: Building },
  { key: "paidLeaves", label: "Paid Leaves", icon: Calendar },
  { key: "flexibleHours", label: "Flexible Working Hours", icon: Clock },
  { key: "performanceBonus", label: "Performance Bonus", icon: Zap },
  { key: "annualBonus", label: "Annual Bonus", icon: Gift },
  { key: "learningDevelopment", label: "Learning & Development", icon: BookOpen },
  { key: "workFromHome", label: "Work From Home", icon: Home },
  { key: "internetReimbursement", label: "Internet Reimbursement", icon: Wifi },
  { key: "foodCoupons", label: "Food Coupons", icon: UtensilsCrossed },
  { key: "employeeWellness", label: "Employee Wellness", icon: Heart },
  { key: "maternityPaternity", label: "Maternity & Paternity", icon: Users },
  { key: "relocationAssistance", label: "Relocation Assistance", icon: Truck },
  { key: "cabFacility", label: "Cab Facility", icon: Car },
  { key: "gratuity", label: "Gratuity", icon: Briefcase },
  { key: "employeeStockOptions", label: "Employee Stock Options", icon: TrendingUp },
];

export const INITIAL_JOB_BENEFITS = {
  healthInsurance: false,
  providentFund: false,
  paidLeaves: false,
  flexibleHours: false,
  performanceBonus: false,
  annualBonus: false,
  learningDevelopment: false,
  workFromHome: false,
  internetReimbursement: false,
  foodCoupons: false,
  employeeWellness: false,
  maternityPaternity: false,
  relocationAssistance: false,
  cabFacility: false,
  gratuity: false,
  employeeStockOptions: false,
};

export const INITIAL_INTERNSHIP_INCENTIVES = {
  informalDressCode: false,
  certificate: false,
  flexibleHours: false,
  letterOfRec: false,
  fiveDaysAWeek: false,
  freeSnacks: false,
};

// --- DATA NORMALIZATION & SANITIZATION HELPERS ---

export const safeParse = (val) => {
  if (typeof val === "string") {
    try {
      return JSON.parse(val);
    } catch {
      return val;
    }
  }
  return val;
};

export const parseLocationString = (loc) => {
  if (!loc) return "";
  if (typeof loc === "string") return loc;
  const parts = [];
  if (loc.city) parts.push(loc.city);
  if (loc.state) parts.push(loc.state);
  return parts.join(", ") || loc.country || "";
};

export const parseLocationObject = (locationStr) => {
  const locString = (locationStr || "").trim();
  const locParts = locString.split(",").map((s) => s.trim()).filter(Boolean);
  return {
    city: locParts[0] || "Default City",
    state: locParts[1] || locParts[0] || "Default State",
    country: "India",
  };
};

export const mapWorkModeToBackend = (workMode) => {
  if (workMode === "Remote" || workMode === "Open to all" || workMode === "REMOTE") return "REMOTE";
  if (workMode === "Hybrid" || workMode === "HYBRID") return "HYBRID";
  return "WORK_FROM_OFFICE";
};

export const mapWorkModeToFrontend = (workMode) => {
  const normalized = String(workMode || "").toUpperCase();
  if (normalized === "REMOTE") return "Remote";
  if (normalized === "HYBRID") return "Hybrid";
  return "On-site";
};

export const sanitizeHtml = (htmlStr) => {
  if (!htmlStr || typeof htmlStr !== "string") return htmlStr || "";
  const trimmed = htmlStr.trim();
  if (trimmed === "<p></p>" || trimmed === "<p><br></p>") return "";
  return trimmed
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "");
};

export const cleanSingleText = (htmlStr) => {
  if (!htmlStr || typeof htmlStr !== "string") return htmlStr || "";
  return sanitizeHtml(htmlStr);
};

export const cleanArrayText = (val, defaultVal) => {
  if (!val) return [defaultVal];
  if (Array.isArray(val)) {
    const cleaned = val.map(sanitizeHtml).filter(Boolean);
    return cleaned.length ? cleaned : [defaultVal];
  }
  if (typeof val === "string" && val.trim()) {
    const sanitized = sanitizeHtml(val);
    return sanitized ? [sanitized] : [defaultVal];
  }
  return [defaultVal];
};

export const cleanItemStr = (val) => {
  if (Array.isArray(val)) {
    return val
      .map((s) => (typeof s === "string" ? s.replace(/<[^>]*>?/gm, "").trim() : s))
      .filter(Boolean)
      .join("\n");
  }
  if (typeof val === "string" && val.trim()) {
    if (val.includes("<p>") || val.includes("<li>")) {
      return val
        .split(/<\/(?:p|li)>/i)
        .map((s) => s.replace(/<[^>]*>?/gm, "").trim())
        .filter(Boolean)
        .join("\n");
    }
    return val;
  }
  return "";
};

export const joinArr = (primary, fallback) => {
  return cleanItemStr(primary) || cleanItemStr(fallback) || "";
};

export const formatDeadlineDate = (deadlineVal) => {
  if (!deadlineVal) return "";
  try {
    return new Date(deadlineVal).toISOString().split("T")[0];
  } catch {
    return String(deadlineVal).split("T")[0];
  }
};

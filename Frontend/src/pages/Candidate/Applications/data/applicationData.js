import { FileText, FileBadge2, UserRoundCheck } from "lucide-react";

// Statistics Cards (default values set to 0, dynamically populated from API)
export const statsCards = [
  {
    id: "applications",
    icon: FileText,
    iconColor: "#2563EB",
    iconBg: "#EFF6FF",
    label: "APPLICATION",
    value: 0,
    description: "Total opportunities applied for",
  },
  {
    id: "job-applications",
    icon: FileBadge2,
    label: "JOB APPLICATION",
    value: 0,
    description: "No of job application you have applied",
    iconColor: "#FB923C",
    iconBg: "#FFF7ED",
  },
  {
    id: "internships",
    icon: FileText,
    iconColor: "#F43F5E",
    iconBg: "#FFF1F2",
    label: "INTERNSHIPS",
    value: 0,
    description: "No of internship application you've applied",
  },
  {
    id: "Premium Opportunities",
    icon: UserRoundCheck,
    iconColor: "#10B981",
    iconBg: "#ECFDF5",
    label: "Premium Opportunities",
    value: 0,
    description: "No of Premium Opportunities applications",
  },
];

// Application Tabs
export const applicationTabs = [
  {
    id: "all",
    label: "All Applications",
  },
  {
    id: "job",
    label: "Job Applications",
  },
  {
    id: "internship",
    label: "Internships",
  },
  {
    id: "managed",
    label: "Premium Opportunities",
  },
];

// Applications list defaults to empty; real applications are loaded from candidate API
export const applications = [];

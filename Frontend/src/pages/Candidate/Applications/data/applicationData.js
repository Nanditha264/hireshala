// 1. data/applicationData.js
import GithubLogo from "../../../../assets/icons/Github 2.svg";
import MicrosoftLogo from "../../../../assets/icons/Microsoft.svg";
import SwiggyLogo from "../../../../assets/icons/swiggy2.svg";
import AmazonLogo from "../../../../assets/icons/Amazon.svg";
import { FileText, FileBadge2 } from "lucide-react";
// Statistics Cards
export const statsCards = [
  {
    id: "applications",
    icon: FileText,
    iconColor: "#2563EB",
    iconBg: "#EFF6FF",
    label: "APPLICATION",
    value: 22,
    description: "Total opportunities applied for",
  },
  {
    id: "job-applications",
    icon: FileBadge2,
    label: "JOB APPLICATION",
    value: 11,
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
    value: 11,
    description: "No of internship application you've applied",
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
];

// Applications
export const applications = [
  {
    id: 1,
    type: "job",
    logo: GithubLogo,
    companyName: "GitHub Tools Inc.",
    jobTitle: "Associate Frontend Developer (React)",
    location: "Remote (US/APAC)",
    salary: "₹ 85K/mo",
    employmentType: "Full-time",
    appliedDate: "10 Mins ago",
    status: "Selected",
  },
  {
    id: 2,
    type: "internship",
    logo: MicrosoftLogo,
    companyName: "Microsoft",
    jobTitle: "Software Engineering Intern",
    location: "Bengaluru, Karnataka",
    salary: "₹ 85K/mo",
    employmentType: "Internship",
    appliedDate: "2 days ago",
    status: "Selected",
  },
  {
    id: 3,
    type: "internship",
    logo: SwiggyLogo,
    companyName: "Swiggy",
    jobTitle: "Associate Business Intern",
    location: "Kolkata, Mumbai",
    salary: "₹ 85K/mo",
    employmentType: "Internship",
    appliedDate: "5 hours ago",
    status: "Selected",
  },
  {
    id: 4,
    type: "job",
    logo: AmazonLogo,
    companyName: "Amazon",
    jobTitle: "Software Engineer",
    location: "Hyderabad, Telangana",
    salary: "₹ 85K/mo",
    employmentType: "Full-time",
    appliedDate: "3 days ago",
    status: "Applied",
  },
  {
    id: 5,
    type: "job",
    logo: GithubLogo,
    companyName: "GitHub Tools Inc.",
    jobTitle: "Associate Frontend Developer (React)",
    location: "Remote (US/APAC)",
    salary: "₹ 85K/mo",
    employmentType: "Full-time",
    appliedDate: "10 Mins ago",
    status: "Applied",
  },
  {
    id: 8,
    type: "internship",
    logo: MicrosoftLogo,
    companyName: "Microsoft",
    jobTitle: "Software Engineering Intern",
    location: "Bengaluru, Karnataka",
    salary: "₹ 85K/mo",
    employmentType: "Internship",
    appliedDate: "2 days ago",
    status: "Applied",
  },
  {
    id: 6,
    type: "internship",
    logo: SwiggyLogo,
    companyName: "Swiggy",
    jobTitle: "Associate Business Intern",
    location: "Kolkata, Mumbai",
    salary: "₹ 85K/mo",
    employmentType: "Internship",
    appliedDate: "5 hours ago",
    status: "Applied",
  },
  {
    id: 7,
    type: "job",
    logo: AmazonLogo,
    companyName: "Amazon",
    jobTitle: "Software Engineer",
    location: "Hyderabad, Telangana",
    salary: "₹ 85K/mo",
    employmentType: "Full-time",
    appliedDate: "3 days ago",
    status: "Applied",
  },
];
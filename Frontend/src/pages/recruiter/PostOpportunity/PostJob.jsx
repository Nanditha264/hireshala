import  { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Briefcase,
  Users,
  Building,
  MapPin,
  Calendar,
  Star,
  Heart,
  Clock,
  Zap,
  Gift,
  BookOpen,
  Home,
  Wifi,
  Grid3X3,
  UtensilsCrossed,
  Truck,
  Car,
  TrendingUp,
  Check,
} from "lucide-react";
import RecuriterNavbar from "../Navbar/RecuriterNavbar";
import RichTextArea from "./components/RichTextArea";
import CustomSelect from "./components/CustomSelect";
import BackButton from "./components/BackButton";
import PageHeader from "./components/PageHeader";
import PostingPlanSelector from "./components/PostingPlanSelector";
import SkillsSection from "./components/SkillsSection";
import FormFooter from "./components/FormFooter";
import UnderReviewModal from "./components/UnderReviewModal";
import { createJob, updateJob } from "../../../services/recuriter/recruiter-job";
import usePostingQuota from "../../../hooks/usePostingQuota";

// --- STATIC CONFIG DATA ---
const EXPERIENCE_LEVEL_OPTIONS = [
  "Fresher",
  "0-1 Years",
  "1-2 Years",
  "2-4 Years",
  "5+ Years",
];
const JOB_CATEGORY_OPTIONS = [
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
const DOMAIN_OPTIONS = [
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
const WORK_MODE_OPTIONS = ["On-site", "Remote", "Hybrid", "Open to all"];
const BENEFITS_LIST = [
  { key: "healthInsurance", label: "Health Insurance", icon: Heart },
  { key: "providentFund", label: "Provident Fund", icon: Building },
  { key: "paidLeaves", label: "Paid Leaves", icon: Calendar },
  { key: "flexibleHours", label: "Flexible Working Hours", icon: Clock },
  { key: "performanceBonus", label: "Performance Bonus", icon: Zap },
  { key: "annualBonus", label: "Annual Bonus", icon: Gift },
  {
    key: "learningDevelopment",
    label: "Learning & Development",
    icon: BookOpen,
  },
  { key: "workFromHome", label: "Work From Home", icon: Home },
  { key: "internetReimbursement", label: "Internet Reimbursement", icon: Wifi },
  { key: "foodCoupons", label: "Food Coupons", icon: UtensilsCrossed },
  { key: "employeeWellness", label: "Employee Wellness", icon: Heart },
  { key: "maternityPaternity", label: "Maternity & Paternity", icon: Users },
  { key: "relocationAssistance", label: "Relocation Assistance", icon: Truck },
  { key: "cabFacility", label: "Cab Facility", icon: Car },
  { key: "gratuity", label: "Gratuity", icon: Briefcase },
  {
    key: "employeeStockOptions",
    label: "Employee Stock Options",
    icon: TrendingUp,
  },
];
// --- HELPER UTILITIES ---
const mapWorkModeToBackend = (workMode) => {
  if (workMode === "Remote" || workMode === "Open to all") return "REMOTE";
  if (workMode === "Hybrid") return "HYBRID";
  return "WORK_FROM_OFFICE";
};

const mapWorkModeToFrontend = (workMode) => {
  if (workMode === "REMOTE") return "Remote";
  if (workMode === "HYBRID") return "Hybrid";
  return "On-site";
};

const sanitizeHtml = (htmlStr) => {
  if (!htmlStr || typeof htmlStr !== "string") return htmlStr || "";
  const trimmed = htmlStr.trim();
  if (trimmed === "<p></p>" || trimmed === "<p><br></p>") return "";
  return trimmed
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "");
};

const cleanSingleText = (htmlStr) => {
  if (!htmlStr || typeof htmlStr !== "string") return htmlStr || "";
  return sanitizeHtml(htmlStr);
};

const cleanArrayText = (val, defaultVal) => {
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

const parseLocationString = (loc) => {
  if (!loc) return "";
  if (typeof loc === "string") return loc;
  const parts = [];
  if (loc.city) parts.push(loc.city);
  if (loc.state) parts.push(loc.state);
  return parts.join(", ");
};

const parseLocationObject = (locationStr) => {
  const locString = (locationStr || "").trim();
  const locParts = locString.split(",").map((s) => s.trim()).filter(Boolean);
  return {
    city: locParts[0] || "Default City",
    state: locParts[1] || locParts[0] || "Default State",
    country: "India",
  };
};

const safeParse = (val) => {
  if (typeof val === "string") {
    try {
      return JSON.parse(val);
    } catch (e) {}
  }
  return val;
};

const getInitialJobData = (editItem) => {
  if (!editItem) return null;

  const empType = (editItem.employmentType === "CONTRACT" || editItem.employmentType === "Contract") ? "Contract" : "Full-time";
  const wm = mapWorkModeToFrontend(editItem.workMode || editItem.mode);
  const locStr = parseLocationString(editItem.location);

  const deadlineVal = editItem.applicationEndDate || editItem.applicationDeadline || editItem.deadline;
  let formattedDeadline = "";
  if (deadlineVal) {
    try {
      formattedDeadline = new Date(deadlineVal).toISOString().split("T")[0];
    } catch (e) {
      formattedDeadline = String(deadlineVal).split("T")[0];
    }
  }

  const parsedPkg = safeParse(editItem.package);
  const parsedStipend = safeParse(editItem.stipend);
  const pkgObj = (parsedPkg && typeof parsedPkg === "object") ? parsedPkg : ((parsedStipend && typeof parsedStipend === "object") ? parsedStipend : {});
  const minVal = pkgObj.minCTC ?? pkgObj.min ?? editItem.ctcMin ?? editItem.minCTC;
  const maxVal = pkgObj.maxCTC ?? pkgObj.max ?? editItem.ctcMax ?? editItem.maxCTC;
  const isUndisclosed = Boolean(pkgObj.isNotDisclosed || editItem.ctcOffered === "undisclosed");

  const rolesRespVal = Array.isArray(editItem.rolesAndResponsibilities)
    ? editItem.rolesAndResponsibilities.join("\n")
    : (Array.isArray(editItem.roleResponsibilities) ? editItem.roleResponsibilities.join("\n") : editItem.rolesAndResponsibilities || editItem.roleResponsibilities || "");

  const reqVal = Array.isArray(editItem.requirements)
    ? editItem.requirements.join("\n")
    : editItem.requirements || "";

  const prefVal = Array.isArray(editItem.preferredQualifications)
    ? editItem.preferredQualifications.join("\n")
    : (Array.isArray(editItem.preferredQualification) ? editItem.preferredQualification.join("\n") : editItem.preferredQualifications || editItem.preferredQualification || "");

  const eligVal = Array.isArray(editItem.eligibility)
    ? editItem.eligibility.join("\n")
    : editItem.eligibility || "";

  return {
    editingJobId: editItem._id || editItem.id,
    formData: {
      jobTitle: editItem.title || "",
      employmentType: empType,
      openings: (editItem.numberOfOpenings ?? editItem.openings ?? "1").toString(),
      experienceLevel: editItem.experience || "",
      jobCategory: editItem.category || "",
      domain: editItem.department || "",
      workMode: wm,
      location: locStr,
      deadline: formattedDeadline,
      aboutRole: editItem.aboutTheRole || editItem.aboutRole || editItem.description || "",
      rolesResp: rolesRespVal,
      requirements: reqVal,
      preferredQual: prefVal,
      eligibility: eligVal,
      additionalInfo: editItem.additionalInfo || "",
      ctcOffered: isUndisclosed ? "undisclosed" : "offered",
      ctcMin: minVal != null ? minVal.toString() : "",
      ctcMax: maxVal != null ? maxVal.toString() : "",
      additionalComp: editItem.additionalCompensation || "",
      additionalBenefits: editItem.additionalEmployeeBenefits || editItem.additionalPerks || "",
      hiringHighlights: "",
    },
    ctcToggle: isUndisclosed ? "undisclosed" : "offered",
    skills: Array.isArray(editItem.skills) && editItem.skills.length > 0 ? editItem.skills : [],
    hiringHighlights: Array.isArray(editItem.hiringHighlights) && editItem.hiringHighlights.length > 0 ? editItem.hiringHighlights : [],
    benefitsList: Array.isArray(editItem.employeeBenefits) ? editItem.employeeBenefits : (Array.isArray(editItem.perks) ? editItem.perks : []),
  };
};

export default function PostJob() {
  const navigate = useNavigate();
  const location = useLocation();

  // Page & API States
  const postingQuota = usePostingQuota();
  const [editingJobId, setEditingJobId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState("jobs");
  const [postingPlan, setPostingPlan] = useState("free");
  const [ctcToggle, setCtcToggle] = useState("offered");
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Form State
  const [formData, setFormData] = useState({
    jobTitle: "",
    employmentType: "Full-time",
    openings: "",
    experienceLevel: "",
    jobCategory: "",
    domain: "",
    workMode: "",
    location: "",
    deadline: "",
    aboutRole: "",
    rolesResp: "",
    requirements: "",
    preferredQual: "",
    eligibility: "",
    additionalInfo: "",
    ctcOffered: "offered",
    ctcMin: "",
    ctcMax: "",
    additionalComp: "",
    additionalBenefits: "",
    hiringHighlights: "",
  });
  // Benefits Toggles
  const [selectedBenefits, setSelectedBenefits] = useState({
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
  });
  // Dynamic Skill Pills State
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const recommendedSkills = [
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
  // Dynamic Highlights Pill State
  const [hiringHighlights, setHiringHighlights] = useState([]);
  const availableHighlights = [
    "Fast Hiring",
    "Immediate Joiners Preferred",
    "Flexible Culture",
    "Career Growth",
    "Startup Environment",
    "Product Company",
    "MNC",
  ];

  // Pre-fill form if editing an existing job
  useEffect(() => {
    const editItem = location.state?.editItem;
    if (editItem) {
      const statusStr = String(editItem.status || editItem.rawStatus || "").toUpperCase();
      if (statusStr && statusStr !== "DRAFT" && statusStr !== "REJECT" && statusStr !== "REJECTED") {
        alert("Only draft or rejected listings can be edited.");
        navigate("/recruiter/jobs", { replace: true });
        return;
      }
    }
    const initial = getInitialJobData(editItem);
    if (!initial) return;

    setEditingJobId(initial.editingJobId);
    setFormData(initial.formData);
    setCtcToggle(initial.ctcToggle);
    if (initial.skills.length > 0) setSkills(initial.skills);
    if (initial.hiringHighlights.length > 0) setHiringHighlights(initial.hiringHighlights);
    if (initial.benefitsList.length > 0) {
      setSelectedBenefits((prev) => {
        const benMap = { ...prev };
        initial.benefitsList.forEach((b) => {
          if (benMap[b] !== undefined) benMap[b] = true;
        });
        return benMap;
      });
    }
  }, [location.state, navigate]);

  // Synchronized Validation State for Minimum & Maximum CTC
  const isCtcInvalid =
    ctcToggle === "offered" &&
    Boolean(formData.ctcMin) &&
    Boolean(formData.ctcMax) &&
    Number(formData.ctcMax) <= Number(formData.ctcMin);

  // Input Handlers
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  const handleNumericInputChange = (field, value, maxLength) => {
    const sanitizedValue = value.replace(/\D/g, "").slice(0, maxLength);
    handleInputChange(field, sanitizedValue);
  };
  const handleBenefitToggle = (key) => {
    setSelectedBenefits((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  // Skill Management
  const addSkill = (skill) => {
    const sanitized = skill.replace(/\d/g, "").trim();
    if (sanitized && !skills.includes(sanitized)) {
      setSkills([...skills, sanitized]);
      setSkillInput("");
    }
  };
  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };
  // Highlights Management
  const addHighlight = (highlight) => {
    const trimmed = highlight.trim();
    if (trimmed && !hiringHighlights.includes(trimmed)) {
      setHiringHighlights([...hiringHighlights, trimmed]);
    }
  };
  const removeHighlight = (highlightToRemove) => {
    setHiringHighlights(
      hiringHighlights.filter((h) => h !== highlightToRemove),
    );
  };
  // Tab Switching
  const handleTabChange = (tab) => {
    if (tab === "internship") {
      navigate("/recruiter/post-internship");
    } else {
      setActiveTab("jobs");
    }
  };

const saveJobOpportunity = async (editingJobId, payload) => {
  if (editingJobId) {
    return await updateJob(editingJobId, payload);
  }
  return await createJob(payload);
};

const buildJobPayload = (formData, selectedBenefits, ctcToggle, skills, hiringHighlights, status = "UNDER_REVIEW", postingPlan = "free") => {
  const empType = formData.employmentType === "Contract" ? "CONTRACT" : "FULL_TIME";
  const wm = mapWorkModeToBackend(formData.workMode);
  const locationObj = parseLocationObject(formData.location);

  const activeBenefits = Object.keys(selectedBenefits).filter(
    (key) => selectedBenefits[key],
  );

  const packageData = {
    isNotDisclosed: ctcToggle === "undisclosed",
    minCTC: ctcToggle === "offered" && formData.ctcMin ? Number(formData.ctcMin) : null,
    maxCTC: ctcToggle === "offered" && formData.ctcMax ? Number(formData.ctcMax) : null,
  };

  const payload = {
    title: formData.jobTitle.trim(),
    employmentType: empType,
    numberOfOpenings: Math.max(1, Number(formData.openings) || 1),
    experience: formData.experienceLevel || "Fresher",
    category: formData.jobCategory || "Engineering",
    department: formData.domain || formData.jobCategory || "Engineering",
    workMode: wm,
    location: locationObj,
    package: packageData,
    aboutTheRole: cleanSingleText(formData.aboutRole) || "Job description",
    roleResponsibilities: cleanArrayText(formData.rolesResp, "Role responsibilities"),
    requirements: cleanArrayText(formData.requirements, "Role requirements"),
    preferredQualifications: cleanArrayText(formData.preferredQual, "Preferred qualifications"),
    eligibility: cleanArrayText(formData.eligibility, "Eligibility criteria"),
    skills: skills.length ? skills : ["React.js", "Node.js"],
    employeeBenefits: activeBenefits,
    additionalEmployeeBenefits: cleanSingleText(formData.additionalBenefits),
    hiringHighlights: hiringHighlights,
    additionalCompensation: cleanSingleText(formData.additionalComp),
    additionalInfo: cleanSingleText(formData.additionalInfo),
    postingPlan,
    plan: postingPlan === "premium" ? "PREMIUM" : "FREE",
    status,
  };

  if (formData.deadline) {
    payload.applicationEndDate = new Date(formData.deadline).toISOString();
  }

  return payload;
};

const validateJobForm = (formData, ctcToggle) => {
  if (!formData.jobTitle.trim()) return "Please enter a Job Title.";
  if (!formData.openings || Number(formData.openings) <= 0) return "Number of Openings must be at least 1.";
  if (!formData.experienceLevel) return "Please select an Experience Level.";
  if (!formData.jobCategory) return "Please select a Job Category.";
  if (!formData.workMode) return "Please select a Work Mode.";
  if (!formData.location.trim()) return "Please enter a Location/Address.";

  const isCtcInvalid = ctcToggle === "offered" && Boolean(formData.ctcMin) && Boolean(formData.ctcMax) && Number(formData.ctcMax) <= Number(formData.ctcMin);
  if (isCtcInvalid) return "Maximum CTC must be greater than Minimum CTC.";
  return null;
};

  // Save Draft
  const [isSavingDraft, setIsSavingDraft] = useState(false);

  const handleSaveDraft = async () => {
    if (!formData.jobTitle.trim()) {
      alert("Please enter at least a Job Title to save a draft.");
      return;
    }
    if (isSavingDraft || isSubmitting) return;
    setIsSavingDraft(true);
    const payload = buildJobPayload(formData, selectedBenefits, ctcToggle, skills, hiringHighlights, "DRAFT", postingPlan);

    try {
      const res = await saveJobOpportunity(editingJobId, payload);
      if (res.success) {
        alert("Draft saved successfully!");
        navigate("/recruiter/jobs");
      } else {
        alert(res.message || res.error?.message || "Failed to save draft.");
      }
    } catch (err) {
      alert("An error occurred: " + err.message);
    } finally {
      setIsSavingDraft(false);
    }
  };

  // Form Submission Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateJobForm(formData, ctcToggle);
    if (validationError) {
      alert(validationError);
      return;
    }

    setIsSubmitting(true);
    const payload = buildJobPayload(formData, selectedBenefits, ctcToggle, skills, hiringHighlights, "UNDER_REVIEW", postingPlan);

    try {
      const res = await saveJobOpportunity(editingJobId, payload);
      if (res.success) {
        setIsModalOpen(true);
      } else {
        alert(res.message || res.error?.message || "Failed to submit job opportunity.");
      }
    } catch (err) {
      alert("An unexpected error occurred: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center pb-20 text-gray-800 antialiased overflow-x-hidden"
      style={{ background: "#FFFFFF" }}
    >
      <RecuriterNavbar toggleSidebar={() => { }} />{" "}
      <div className="w-full">
        <BackButton />
        <main className="w-full max-w-[430px] sm:max-w-[1142px] mx-auto px-2 sm:px-4 md:px-0 mt-0">
          <PageHeader
            activeTab={activeTab}
            subtitle="Fill in the details to start finding the best talent"
            onTabChange={handleTabChange}
            showTabs={false}
          />
          <PostingPlanSelector
            opportunityType="job"
            onTypeChange={handleTabChange}
            selectedPlan={postingPlan}
            onPlanChange={setPostingPlan}
            quota={postingQuota}
          />
          <form
            onSubmit={handleSubmit}
            className="w-full bg-transparent sm:bg-white rounded-none sm:rounded-[28px] border-0 sm:border sm:border-[#C3C6D5] p-0 sm:p-6 md:p-10 shadow-none sm:shadow-sm"
          >
            <h2 className="text-3xl font-bold text-[#012C95] mb-4 sm:mb-6">
              Job Details
            </h2>
            {/* Basic Details */}
            <div className="mb-8">
              <fieldset className="mb-6 border-0 p-0 m-0 mt-4">
                {" "}
                <legend className="block text-base font-bold text-gray-800 mb-3 p-0">
                  {" "}
                  Job Title <span className="text-red-500">*</span>{" "}
                </legend>
                <div className="relative">
                  <Briefcase
                    size={18}
                    className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="e.g. Senior Frontend Developer"
                    value={formData.jobTitle}
                    maxLength={50}
                    onChange={(e) => {
                      const sanitizedValue = e.target.value.replace(/\d/g, "");
                      handleInputChange("jobTitle", sanitizedValue);
                    }}
                    className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    required
                  />
                </div>{" "}
                <span className="text-[11px] text-gray-400 mt-1 block">
                  {" "}
                  Be specific — short titles attract better applicants{" "}
                </span>
              </fieldset>
              <fieldset className="mb-6 border-0 p-0 m-0">
                <legend className="block text-sm font-bold text-gray-800 mb-4 p-0">
                  {" "}
                  Employment Type <span className="text-red-500">*</span>{" "}
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {["Full-time", "Contract"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleInputChange("employmentType", type)}
                      className={`flex-1 sm:flex-none justify-center px-4 sm:px-6 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${formData.employmentType === type ? "bg-white text-blue-600 border-blue-500" : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"}`}
                    >
                      {" "}
                      {type}{" "}
                    </button>
                  ))}
                </div>{" "}
              </fieldset>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mb-6">
                <fieldset className="border-0 p-0 m-0">
                  <legend className="block text-sm font-semibold text-gray-800 mb-1.5 p-0">
                    Number of Openings <span className="text-red-500">*</span>
                  </legend>

                  <div className="relative">
                    <Users
                      size={18}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="openings"
                      name="openings"
                      type="text"
                      inputMode="numeric"
                      placeholder="e.g. 5"
                      value={formData.openings}
                      onKeyDown={(e) => {
                        const allowedKeys = [
                          "Backspace",
                          "Delete",
                          "ArrowLeft",
                          "ArrowRight",
                          "Tab",
                          "Home",
                          "End",
                        ];

                        if (allowedKeys.includes(e.key)) {
                          return;
                        }

                        if (!/^[0-9]$/.test(e.key)) {
                          e.preventDefault();
                        }

                        if (
                          e.key === "0" &&
                          e.currentTarget.value.length === 0
                        ) {
                          e.preventDefault();
                        }
                      }}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "");
                        const sanitizedValue = value.replace(/^0+/, "");
                        handleInputChange("openings", sanitizedValue);
                      }}
                      className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                      required
                    />
                  </div>
                </fieldset>

                <CustomSelect
                  label="Experience Level"
                  value={formData.experienceLevel}
                  onChange={(val) => handleInputChange("experienceLevel", val)}
                  placeholder="Select Experience Level"
                  icon={Star}
                  options={EXPERIENCE_LEVEL_OPTIONS}
                  required={true}
                />

                <CustomSelect
                  label="Job Category"
                  value={formData.jobCategory}
                  onChange={(val) => handleInputChange("jobCategory", val)}
                  placeholder="Select Category"
                  icon={Building}
                  options={JOB_CATEGORY_OPTIONS}
                  required={true}
                />

                <CustomSelect
                  label="Domain"
                  value={formData.domain}
                  onChange={(val) => handleInputChange("domain", val)}
                  placeholder="Select Domain"
                  icon={Grid3X3}
                  options={DOMAIN_OPTIONS}
                  required={false}
                />
              </div>
            </div>
            {/* Location Section */}
            <div className="mb-8">
              {" "}
              <h3 className="text-lg font-bold text-gray-900 mb-5">Location</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
                <CustomSelect
                  label="Work Mode"
                  value={formData.workMode}
                  onChange={(val) => handleInputChange("workMode", val)}
                  placeholder="Select mode"
                  icon={Building}
                  options={WORK_MODE_OPTIONS}
                  required={true}
                />
                <fieldset className="border-0 p-0 m-0">
                  {" "}
                  <legend className="block text-sm font-bold text-gray-800 mb-1.5 p-0">
                    {" "}
                    Location <span className="text-red-500">*</span>{" "}
                  </legend>
                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Complete Office Address"
                      maxLength={50}
                      value={formData.location}
                      onChange={(e) => {
                        const val = e.target.value;
                        const totalDigits = val
                          .split("")
                          .filter((char) => char >= "0" && char <= "9").length;
                        if (totalDigits <= 4) {
                          handleInputChange("location", val);
                        }
                      }}
                      className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                      required
                    />
                  </div>{" "}
                </fieldset>
                <div>
                  {" "}
                  <label
                    htmlFor="deadline"
                    className="block text-sm font-bold text-gray-800 mb-1.5"
                  >
                    {" "}
                    Application Deadline{" "}
                  </label>
                  <div className="relative">
                    {" "}
                    <Calendar
                      size={18}
                      className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                    />
                    <input
                      id="deadline"
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={formData.deadline}
                      onKeyDown={(e) => e.preventDefault()}
                      onPaste={(e) => e.preventDefault()}
                      onWheel={(e) => e.currentTarget.blur()}
                      onChange={(e) =>
                        handleInputChange("deadline", e.target.value)
                      }
                      onClick={(e) => e.currentTarget.showPicker?.()}
                      onFocus={(e) => e.currentTarget.showPicker?.()}
                      className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm cursor-pointer"
                    />
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>
            {/* Description Section */}
            <div className="mb-8">
              {" "}
              <h3 className="text-xl font-extrabold text-black mb-5">
                Job Description
              </h3>
              <RichTextArea
                label="About the Role"
                value={formData.aboutRole}
                onChange={(val) => handleInputChange("aboutRole", val)}
              />
              <RichTextArea
                label="Roles and Responsibility"
                value={formData.rolesResp}
                onChange={(val) => handleInputChange("rolesResp", val)}
              />
              <RichTextArea
                label="Requirements"
                value={formData.requirements}
                onChange={(val) => handleInputChange("requirements", val)}
              />
              <RichTextArea
                label="Preferred qualification"
                value={formData.preferredQual}
                onChange={(val) => handleInputChange("preferredQual", val)}
              />
              <RichTextArea
                label="Eligibility"
                value={formData.eligibility}
                onChange={(val) => handleInputChange("eligibility", val)}
              />
              <RichTextArea
                label="Additional info"
                value={formData.additionalInfo}
                onChange={(val) => handleInputChange("additionalInfo", val)}
              />
            </div>{" "}
            {/* Skills Section */}
            <div className="mb-8">
              {" "}
              <h3 className="text-lg font-bold text-black mb-3">
                Skills Required
              </h3>
              <SkillsSection
                skills={skills}
                skillInput={skillInput}
                setSkillInput={setSkillInput}
                addSkill={addSkill}
                removeSkill={removeSkill}
                recommendedSkills={recommendedSkills}
                pillBorderColor="border-[#165DFF]"
              />
            </div>
            {/* Compensation Section */}
            <div className="mb-8">
              {" "}
              <h3 className="text-medium font-bold text-black mb-2">
                Annual CTC Offered?
              </h3>
              <div className="mb-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  {" "}
                  <div className="inline-flex items-center rounded-lg border border-[#B8C3D6] bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setCtcToggle("offered")}
                      className={`flex items-center justify-center rounded-lg px-3.5 sm:px-5 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 ${ctcToggle === "offered" ? "bg-gradient-to-r from-[#003996] to-[#005DF6] text-white shadow-[0_6px_16px_rgba(0,89,246,0.22)]" : "bg-transparent text-[#5B6577] hover:bg-gray-50"}`}
                    >
                      {" "}
                      {ctcToggle === "offered" && (
                        <span className="mr-1">✓</span>
                      )}{" "}
                      CTC Offered{" "}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCtcToggle("notDisclosed")}
                      className={`flex items-center justify-center rounded-lg px-3.5 sm:px-5 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 ${ctcToggle === "notDisclosed" ? "bg-gradient-to-r from-[#003996] to-[#005DF6] text-white shadow-[0_6px_16px_rgba(0,89,246,0.22)]" : "bg-transparent text-[#5B6577] hover:bg-gray-50"}`}
                    >
                      {" "}
                      {ctcToggle === "notDisclosed" && (
                        <span className="mr-1">✓</span>
                      )}{" "}
                      Not Disclosed{" "}
                    </button>
                  </div>{" "}
                </div>{" "}
              </div>
              {ctcToggle === "offered" && (
                <fieldset className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-5">
                  {" "}
                  <legend className="float-none text-xs font-semibold text-[#64748B] pt-8 mb-1 p-0 flex items-center gap-2">
                    {" "}
                    <span className="text-lg ">₹</span> CTC RANGE (ANNUAL){" "}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      {" "}
                      <label
                        htmlFor="ctcMin"
                        className="block text-xs font-semibold text-[#94A3B8] mb-2"
                      >
                        {" "}
                        MINIMUM CTC{" "}
                      </label>
                      <div className="relative">
                        {" "}
                        <span className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                          ₹
                        </span>
                        <input
                          id="ctcMin"
                          type="text"
                          inputMode="numeric"
                          placeholder="4,00,000"
                          value={formData.ctcMin}
                          onChange={(e) =>
                            handleNumericInputChange(
                              "ctcMin",
                              e.target.value,
                              8,
                            )
                          }
                          className={`w-full min-h-[48px] bg-[#F8FAFE] border ${isCtcInvalid ? "border-red-500" : "border-[#D7DFEA]"} rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all shadow-sm`}
                        />{" "}
                      </div>{" "}
                    </div>
                    <div>
                      {" "}
                      <label
                        htmlFor="ctcMax"
                        className="block text-xs font-semibold text-[#94A3B8] mb-2"
                      >
                        {" "}
                        MAXIMUM CTC{" "}
                      </label>
                      <div className="relative">
                        {" "}
                        <span className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                          ₹
                        </span>
                        <input
                          id="ctcMax"
                          type="text"
                          inputMode="numeric"
                          placeholder="12,00,000"
                          value={formData.ctcMax}
                          onChange={(e) =>
                            handleNumericInputChange(
                              "ctcMax",
                              e.target.value,
                              8,
                            )
                          }
                          className={`w-full min-h-[48px] bg-[#F8FAFE] border ${isCtcInvalid ? "border-red-500" : "border-[#D7DFEA]"} rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all shadow-sm`}
                        />
                      </div>{" "}
                    </div>{" "}
                  </div>
                  {/* Synchronized Validation Error Message */}
                  {isCtcInvalid && (
                    <p className="text-xs font-semibold text-red-500 mt-3">
                      {" "}
                      Maximum CTC must be greater than Minimum CTC.{" "}
                    </p>
                  )}{" "}
                </fieldset>
              )}
              <fieldset className="mb-8 border-0 p-0 m-0">
                {" "}
                <legend className="block text-sm font-semibold text-gray-800 mb-2 p-0">
                  {" "}
                  Additional Compensation{" "}
                  <span className="text-gray-400 font-normal">
                    (Optional)
                  </span>{" "}
                </legend>
                <div className="relative">
                  {" "}
                  <Briefcase
                    size={18}
                    className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Performance Bonus, Joining Bonus, ESOPs, Retention Bonus, Variable Pay"
                    value={formData.additionalComp}
                    onChange={(e) =>
                      handleInputChange("additionalComp", e.target.value)
                    }
                    className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
                  />
                </div>{" "}
              </fieldset>{" "}
            </div>
            {/* Benefits Section */}
            <div className="mb-8">
              {" "}
              <h3 className="text-xl font-extrabold text-[#101828] mb-1">
                Employee Benefits
              </h3>
              <p className="text-xs text-[#667085] mb-4">
                {" "}
                Select all benefits offered with this role ·{" "}
                {Object.values(selectedBenefits).filter(Boolean).length}{" "}
                selected{" "}
              </p>
              <div className="grid grid-rows-4 grid-flow-col auto-cols-[220px] sm:auto-cols-auto sm:grid-rows-none sm:grid-cols-3 lg:grid-cols-4 sm:grid-flow-row gap-3 mb-8 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0">
                {" "}
                {BENEFITS_LIST.map((item) => {
                  const isSelected = selectedBenefits[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleBenefitToggle(item.key)}
                      className={`h-[60px] w-full flex items-center gap-2.5 p-2.5 rounded-xl border-2 transition-all text-left ${isSelected ? "bg-blue-50 border-blue-300" : "bg-white border-gray-200 hover:border-gray-300"}`}
                    >
                      <div
                        className={`flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${isSelected ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"}`}
                      >
                        {isSelected && (
                          <Check
                            size={12}
                            strokeWidth={3}
                            className="text-white"
                          />
                        )}{" "}
                      </div>
                      <div className="flex items-center gap-2 min-w-0 pr-1">
                        {" "}
                        <item.icon
                          size={16}
                          className={`flex-shrink-0 ${isSelected ? "text-blue-600" : "text-gray-500"}`}
                        />
                        <span
                          className={`text-xs sm:text-sm font-medium leading-5 line-clamp-2 ${isSelected ? "text-gray-900" : "text-gray-700"}`}
                        >
                          {" "}
                          {item.label}{" "}
                        </span>
                      </div>{" "}
                    </button>
                  );
                })}{" "}
              </div>
              <fieldset className="border-0 p-0 m-0">
                {" "}
                <legend className="block text-sm font-semibold text-gray-800 mb-2 p-0">
                  {" "}
                  Additional Employee Benefits{" "}
                </legend>
                <div className="relative">
                  {" "}
                  <textarea
                    rows={3}
                    placeholder="Describe additional benefits you can provide"
                    value={formData.additionalBenefits}
                    maxLength={150}
                    onChange={(e) =>
                      handleInputChange("additionalBenefits", e.target.value)
                    }
                    className="w-full bg-[#F8FAFE] border border-gray-200 rounded-xl p-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  />{" "}
                </div>
              </fieldset>{" "}
            </div>
            {/* Hiring Highlights */}
            <div className="mb-8">
              {" "}
              <h3 className="text-medium font-bold text-black mb-1">
                Hiring Highlights
              </h3>{" "}
              <p className="text-xs text-gray-500 mb-4">
                {" "}
                Select tags that describe this opportunity — shown prominently
                on the job listing{" "}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {" "}
                {availableHighlights.map((item, index) => {
                  const isSelected = hiringHighlights.includes(item);
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() =>
                        isSelected ? removeHighlight(item) : addHighlight(item)
                      }
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${isSelected ? "bg-blue-50 text-blue-600 border-blue-600" : "bg-white text-gray-500 border-[#B8C3D6] hover:border-blue-400 hover:text-blue-600"}`}
                    >
                      {" "}
                      {isSelected && (
                        <span className="text-[10px]">✓</span>
                      )}{" "}
                      {item}{" "}
                    </button>
                  );
                })}
              </div>{" "}
            </div>
            {/* Footer Action Buttons */}
            <FormFooter
              opportunityType="Job"
              postingPlan={postingPlan}
              onSaveDraft={handleSaveDraft}
              onCancel={() => navigate("/recruiter/jobs")}
              isSavingDraft={isSavingDraft}
              isSubmitting={isSubmitting}
            />
          </form>
        </main>
      </div>
      <UnderReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={formData.jobTitle}
        type="Job"
      />{" "}
    </div>
  );
}

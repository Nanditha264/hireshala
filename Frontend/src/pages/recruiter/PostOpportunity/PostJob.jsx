import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Briefcase,
  Users,
  Building,
  MapPin,
  Calendar,
  Star,
  Grid3X3,
  Check,
  Sparkles,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import RecuriterNavbar from "../Navbar/RecuriterNavbar";
import RichTextArea from "./components/RichTextArea";
import CustomSelect from "./components/CustomSelect";
import BackButton from "./components/BackButton";
import PageHeader from "./components/PageHeader";
import PostingPlanSelector from "./components/PostingPlanSelector";
import SkillsSection from "./components/SkillsSection";
import FormFooter from "./components/FormFooter";
import UnderReviewModal from "./components/UnderReviewModal";
import PublishingPlanModal from "./components/PublishingPlanModal";

import { createJob, updateJob } from "../../../services/recuriter/recruiter-job";
import usePostingQuota from "../../../hooks/usePostingQuota";
import {
  EXPERIENCE_LEVEL_OPTIONS,
  JOB_CATEGORY_OPTIONS,
  DOMAIN_OPTIONS,
  BENEFITS_LIST,
  RECOMMENDED_SKILLS,
  AVAILABLE_HIGHLIGHTS,
  INITIAL_JOB_BENEFITS,
  safeParse,
  parseLocationString,
  parseLocationObject,
  mapWorkModeToBackend,
  mapWorkModeToFrontend,
  cleanSingleText,
  cleanArrayText,
  formatDeadlineDate,
} from "./postingHelpers";

const WORK_MODE_OPTIONS = [
  { id: "Remote", label: "Remote", symbol: "⌘" },
  { id: "On-site", label: "On-site", symbol: "⌖" },
  { id: "Hybrid", label: "Hybrid", symbol: "⇄" },
];

const getInitialJobData = (editItem) => {
  if (!editItem) return null;

  const empType =
    editItem.employmentType === "CONTRACT" || editItem.employmentType === "Contract"
      ? "Contract"
      : "Full-time";
  const wm = mapWorkModeToFrontend(editItem.workMode || editItem.mode);
  const locStr = parseLocationString(editItem.location);

  const deadlineVal =
    editItem.applicationEndDate || editItem.applicationDeadline || editItem.deadline;
  const formattedDeadline = formatDeadlineDate(deadlineVal);

  const parsedPkg = safeParse(editItem.package);
  const parsedStipend = safeParse(editItem.stipend);
  const pkgObj =
    parsedPkg && typeof parsedPkg === "object"
      ? parsedPkg
      : parsedStipend && typeof parsedStipend === "object"
      ? parsedStipend
      : {};
  const minVal = pkgObj.minCTC ?? pkgObj.min ?? editItem.ctcMin ?? editItem.minCTC;
  const maxVal = pkgObj.maxCTC ?? pkgObj.max ?? editItem.ctcMax ?? editItem.maxCTC;
  const isUndisclosed = Boolean(pkgObj.isNotDisclosed || editItem.ctcOffered === "undisclosed");

  const rolesRespVal = Array.isArray(editItem.rolesAndResponsibilities)
    ? editItem.rolesAndResponsibilities.join("\n")
    : Array.isArray(editItem.roleResponsibilities)
    ? editItem.roleResponsibilities.join("\n")
    : editItem.rolesAndResponsibilities || editItem.roleResponsibilities || "";

  const reqVal = Array.isArray(editItem.requirements)
    ? editItem.requirements.join("\n")
    : editItem.requirements || "";

  const prefVal = Array.isArray(editItem.preferredQualifications)
    ? editItem.preferredQualifications.join("\n")
    : Array.isArray(editItem.preferredQualification)
    ? editItem.preferredQualification.join("\n")
    : editItem.preferredQualifications || editItem.preferredQualification || "";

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
      workMode: wm || "On-site",
      location: locStr,
      deadline: formattedDeadline,
      aboutRole: editItem.aboutTheRole || editItem.aboutRole || editItem.description || "",
      rolesResp: rolesRespVal,
      requirements: reqVal,
      preferredQual: prefVal,
      eligibility: eligVal,
      additionalInfo: editItem.additionalInfo || "",
      contactEmail: editItem.contactEmail || editItem.applicationContactEmail || "",
      ctcOffered: isUndisclosed ? "undisclosed" : "offered",
      ctcMin: minVal != null ? minVal.toString() : "",
      ctcMax: maxVal != null ? maxVal.toString() : "",
      additionalComp: editItem.additionalCompensation || "",
      additionalBenefits: editItem.additionalEmployeeBenefits || editItem.additionalPerks || "",
    },
    ctcToggle: isUndisclosed ? "undisclosed" : "offered",
    skills: Array.isArray(editItem.skills) && editItem.skills.length > 0 ? editItem.skills : [],
    hiringHighlights:
      Array.isArray(editItem.hiringHighlights) && editItem.hiringHighlights.length > 0
        ? editItem.hiringHighlights
        : [],
    benefitsList: Array.isArray(editItem.employeeBenefits)
      ? editItem.employeeBenefits
      : Array.isArray(editItem.perks)
      ? editItem.perks
      : [],
  };
};

export default function PostJob() {
  const navigate = useNavigate();
  const location = useLocation();

  // Page & API States
  const postingQuota = usePostingQuota();
  const [editingJobId, setEditingJobId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [activeTab, setActiveTab] = useState("jobs");
  const [postingPlan, setPostingPlan] = useState("free");
  const [ctcToggle, setCtcToggle] = useState("offered");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [confirmAccuracy, setConfirmAccuracy] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    jobTitle: "",
    employmentType: "Full-time",
    openings: "",
    experienceLevel: "",
    jobCategory: "",
    domain: "",
    workMode: "On-site",
    location: "",
    deadline: "",
    aboutRole: "",
    rolesResp: "",
    requirements: "",
    preferredQual: "",
    eligibility: "",
    additionalInfo: "",
    contactEmail: "",
    ctcOffered: "offered",
    ctcMin: "",
    ctcMax: "",
    additionalComp: "",
    additionalBenefits: "",
  });

  // Benefits Toggles
  const [selectedBenefits, setSelectedBenefits] = useState(INITIAL_JOB_BENEFITS);

  // Dynamic Skill Pills State
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const recommendedSkills = RECOMMENDED_SKILLS;

  // Dynamic Highlights Pill State
  const [hiringHighlights, setHiringHighlights] = useState([]);
  const availableHighlights = AVAILABLE_HIGHLIGHTS;

  // Pre-fill form if editing an existing job
  useEffect(() => {
    const editItem = location.state?.editItem;
    if (editItem) {
      const statusStr = String(editItem.status || editItem.rawStatus || "").toUpperCase();
      if (statusStr && statusStr !== "DRAFT" && statusStr !== "REJECT" && statusStr !== "REJECTED") {
        toast.error("Only draft or rejected listings can be edited.");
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

  const handleNumericInputChange = (field, value, maxLength = 8) => {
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
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  // Highlights Management
  const addHighlight = (highlight) => {
    const trimmed = highlight.trim();
    if (trimmed && !hiringHighlights.includes(trimmed)) {
      setHiringHighlights([...hiringHighlights, trimmed]);
    }
  };

  const removeHighlight = (highlightToRemove) => {
    setHiringHighlights(hiringHighlights.filter((h) => h !== highlightToRemove));
  };

  // Tab Switching
  const handleTabChange = (tab) => {
    if (tab === "internship" || tab === "internships") {
      navigate("/recruiter/post-internship");
    } else {
      setActiveTab("jobs");
    }
  };

  const saveJobOpportunity = async (jobId, payload) => {
    if (jobId) {
      return await updateJob(jobId, payload);
    }
    return await createJob(payload);
  };

  const buildJobPayload = (status = "UNDER_REVIEW", planOverride = postingPlan) => {
    const empType = formData.employmentType === "Contract" ? "CONTRACT" : "FULL_TIME";
    const wm = mapWorkModeToBackend(formData.workMode);
    const locationObj = parseLocationObject(formData.location);

    const activeBenefits = Object.keys(selectedBenefits).filter(
      (key) => selectedBenefits[key]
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
      contactEmail: cleanSingleText(formData.contactEmail),
      postingPlan: planOverride,
      plan: planOverride === "premium" ? "PREMIUM" : "FREE",
      status,
    };

    if (formData.deadline) {
      payload.applicationEndDate = new Date(formData.deadline).toISOString();
    }

    return payload;
  };

  const handleSaveDraft = async () => {
    if (!formData.jobTitle.trim()) {
      toast.error("Please enter at least a Job Title to save a draft.");
      return;
    }
    if (isSavingDraft || isSubmitting) return;

    setIsSavingDraft(true);
    const payload = buildJobPayload("DRAFT");

    try {
      const res = await saveJobOpportunity(editingJobId, payload);
      if (res.success) {
        toast.success("Job draft saved successfully!");
        navigate("/recruiter/jobs");
      } else {
        toast.error(res.message || res.error?.message || "Failed to save draft.");
      }
    } catch (err) {
      toast.error("An error occurred: " + err.message);
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.jobCategory) {
      toast.error("Please select a Job Category.");
      return;
    }
    if (!formData.jobTitle.trim()) {
      toast.error("Please enter a Job Title / Profile.");
      return;
    }
    if (!formData.location.trim()) {
      toast.error("Please enter the Office Location.");
      return;
    }
    if (!formData.workMode) {
      toast.error("Please select a Work Mode.");
      return;
    }
    if (!formData.openings || Number(formData.openings) <= 0) {
      toast.error("Number of Openings must be at least 1.");
      return;
    }
    if (!formData.experienceLevel) {
      toast.error("Please select an Experience Level.");
      return;
    }
    if (!formData.deadline) {
      toast.error("Please select an Application Deadline.");
      return;
    }
    if (isCtcInvalid) {
      toast.error("Maximum CTC must be greater than Minimum CTC.");
      return;
    }
    if (!formData.aboutRole.trim()) {
      toast.error("Please provide information in 'About the Role'.");
      return;
    }
    if (!formData.rolesResp.trim()) {
      toast.error("Please list 'Roles & Responsibilities'.");
      return;
    }
    if (skills.length === 0) {
      toast.error("Please add at least one Required Skill.");
      return;
    }
    if (!formData.eligibility.trim()) {
      toast.error("Please specify 'Who Can Apply / Eligibility'.");
      return;
    }
    if (!formData.contactEmail?.trim()) {
      toast.error("Please enter the Admin Contact Email.");
      return;
    }
    if (!confirmAccuracy) {
      toast.error("Please confirm that the information is accurate before submitting.");
      return;
    }

    // Open Publishing Plan Modal
    setIsPlanModalOpen(true);
  };

  const handlePublishWithPlan = async (chosenPlan) => {
    setPostingPlan(chosenPlan);
    setIsSubmitting(true);
    const payload = buildJobPayload("UNDER_REVIEW", chosenPlan);

    try {
      const res = await saveJobOpportunity(editingJobId, payload);
      if (res.success) {
        setIsPlanModalOpen(false);
        setIsModalOpen(true);
      } else {
        toast.error(res.message || res.error?.message || "Failed to submit job opportunity.");
      }
    } catch (err) {
      toast.error("An unexpected error occurred: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center pb-20 text-slate-800 antialiased overflow-x-hidden bg-[#F8FAFC]">
      <RecuriterNavbar toggleSidebar={() => {}} />

      <div className="w-full">
        <BackButton />

        <main className="w-full max-w-[430px] sm:max-w-[1142px] mx-auto px-3 sm:px-4 md:px-0 mt-0">
          <PageHeader
            activeTab="jobs"
            subtitle="Fill in the details to start finding the best talent"
            onTabChange={handleTabChange}
            showTabs={true}
          />

          {/* ---------------- MAIN FORM CARD ---------------- */}
          <form
            id="post-job-form"
            onSubmit={handleSubmit}
            className="w-full bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-7 md:p-8 shadow-sm space-y-10"
          >
            {/* ================= SECTION 01: BASIC DETAILS ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  01
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Job Details</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Specify the role, department, work mode and timeline.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Profile / Role & Job Category Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  {/* Profile / Role * */}
                  <div>
                    <label htmlFor="jobTitle" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Profile / Role <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Briefcase size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="jobTitle"
                        type="text"
                        placeholder="e.g. Senior Frontend Developer"
                        value={formData.jobTitle}
                        maxLength={70}
                        onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                        required
                      />
                    </div>
                    <span className="text-[11px] text-gray-400 mt-1 block">
                      Specific role names attract better applicants.
                    </span>
                  </div>

                  {/* Job Category * */}
                  <div>
                    <CustomSelect
                      label="Job Category"
                      value={formData.jobCategory}
                      onChange={(val) => handleInputChange("jobCategory", val)}
                      placeholder="Select category"
                      icon={Building}
                      options={JOB_CATEGORY_OPTIONS}
                      required={true}
                    />
                  </div>
                </div>

                {/* Domain & Location Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  {/* Domain */}
                  <div>
                    <CustomSelect
                      label="Domain"
                      value={formData.domain}
                      onChange={(val) => handleInputChange("domain", val)}
                      placeholder="Select domain"
                      icon={Grid3X3}
                      options={DOMAIN_OPTIONS}
                      required={false}
                    />
                  </div>

                  {/* Location * */}
                  <div>
                    <label htmlFor="location" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Location <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="location"
                        type="text"
                        placeholder="e.g. Complete Office Address, Bengaluru"
                        value={formData.location}
                        maxLength={100}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Work Mode & Number of Openings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  {/* Work Mode * */}
                  <fieldset className="border-none p-0 m-0">
                    <legend className="block text-sm font-bold text-gray-800 mb-1.5">
                      Work Mode <span className="text-red-500">*</span>
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {WORK_MODE_OPTIONS.map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => handleInputChange("workMode", mode.id)}
                          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-10 min-h-[48px] rounded-[8px] text-xs sm:text-sm font-bold transition-all border-2 ${
                            formData.workMode === mode.id
                              ? "bg-[#F3F6FB] text-blue-600 border-blue-500 shadow-2xs"
                              : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-slate-50"
                          }`}
                        >
                          <span className="font-mono text-base opacity-90">{mode.symbol}</span>
                          <span>{mode.label}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  {/* Number of Openings * */}
                  <div>
                    <label htmlFor="openings" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Number of Openings <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Users size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="openings"
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 5"
                        value={formData.openings}
                        onChange={(e) => {
                          const sanitized = e.target.value.replace(/\D/g, "").replace(/^0+/, "");
                          handleInputChange("openings", sanitized);
                        }}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Employment Type & Experience Level Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  {/* Employment Type * */}
                  <fieldset className="border-none p-0 m-0">
                    <legend className="block text-sm font-bold text-gray-800 mb-1.5">
                      Employment Type <span className="text-red-500">*</span>
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {["Full-time", "Contract"].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => handleInputChange("employmentType", type)}
                          className={`flex-1 sm:flex-none flex items-center justify-center px-8 min-h-[48px] rounded-[8px] text-xs sm:text-sm font-bold transition-all border-2 ${
                            formData.employmentType === type
                              ? "bg-[#F3F6FB] text-blue-600 border-blue-500 shadow-2xs"
                              : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-slate-50"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  {/* Experience Level * */}
                  <div>
                    <CustomSelect
                      label="Experience Level"
                      value={formData.experienceLevel}
                      onChange={(val) => handleInputChange("experienceLevel", val)}
                      placeholder="Select experience level"
                      icon={Star}
                      options={EXPERIENCE_LEVEL_OPTIONS}
                      required={true}
                    />
                  </div>
                </div>

                {/* CTC & Application Deadline Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 items-start">
                  {/* Annual CTC Offered? * */}
                  <div className="p-4 rounded-2xl border border-slate-200/90 bg-[#F8FAFE] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <label className="block text-sm font-bold text-gray-800">
                        Annual CTC Offered? <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        {[
                          { id: "offered", label: "CTC Offered" },
                          { id: "undisclosed", label: "Not Disclosed" },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCtcToggle(item.id)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all border ${
                              ctcToggle === item.id
                                ? "bg-[#F3F6FB] text-blue-600 border-blue-500 shadow-2xs"
                                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-slate-50"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {ctcToggle === "offered" ? (
                      <div className="pt-1 space-y-2">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <span className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Min CTC (₹)
                            </span>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                                ₹
                              </span>
                              <input
                                id="ctcMin"
                                type="text"
                                inputMode="numeric"
                                placeholder="4,00,000"
                                value={formData.ctcMin}
                                onChange={(e) => handleNumericInputChange("ctcMin", e.target.value, 8)}
                                className="w-full min-h-[42px] bg-white border border-[#D7DFEA] rounded-[12px] pl-8 pr-3 py-1.5 text-xs text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <span className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Max CTC (₹)
                            </span>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                                ₹
                              </span>
                              <input
                                id="ctcMax"
                                type="text"
                                inputMode="numeric"
                                placeholder="12,00,000"
                                value={formData.ctcMax}
                                onChange={(e) => handleNumericInputChange("ctcMax", e.target.value, 8)}
                                className={`w-full min-h-[42px] bg-white border ${
                                  isCtcInvalid ? "border-red-500" : "border-[#D7DFEA]"
                                } rounded-[12px] pl-8 pr-3 py-1.5 text-xs text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-xs`}
                              />
                            </div>
                          </div>
                        </div>
                        {isCtcInvalid && (
                          <p className="text-red-500 text-xs font-semibold">
                            Maximum CTC must be greater than Minimum CTC.
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 p-2.5 bg-blue-50/70 border border-blue-200/80 rounded-xl text-blue-900 text-xs font-medium">
                        <Sparkles size={15} className="text-blue-600 shrink-0" />
                        <span>Compensation will not be disclosed to candidates.</span>
                      </div>
                    )}
                  </div>

                  {/* Application Deadline * */}
                  <div>
                    <label htmlFor="deadline" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Application Deadline <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                      <input
                        id="deadline"
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        value={formData.deadline}
                        onChange={(e) => handleInputChange("deadline", e.target.value)}
                        onClick={(e) => e.currentTarget.showPicker?.()}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-100"
                        required
                      />
                    </div>
                    <span className="text-[11px] text-gray-400 mt-1 block">
                      Applications close on the selected date.
                    </span>
                  </div>
                </div>

                {/* Additional Compensation (Optional) */}
                <div>
                  <label htmlFor="additionalComp" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Additional Compensation <span className="text-gray-400 font-normal text-xs">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Briefcase size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      id="additionalComp"
                      type="text"
                      placeholder="e.g. Performance Bonus, Joining Bonus, ESOPs, Retention Bonus, Variable Pay"
                      value={formData.additionalComp}
                      onChange={(e) => handleInputChange("additionalComp", e.target.value)}
                      className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ================= SECTION 02: JOB DESCRIPTION ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  02
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Job Description</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Explain the opportunity and the work candidates will perform.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* About the Role * */}
                <div>
                  <RichTextArea
                    label="About the Role"
                    value={formData.aboutRole}
                    onChange={(val) => handleInputChange("aboutRole", val)}
                    placeholder="Describe the job role, the team, project scope, and company vision..."
                    maxLength={4000}
                  />
                </div>

                {/* Roles and Responsibility * */}
                <div>
                  <RichTextArea
                    label="Roles and Responsibility"
                    value={formData.rolesResp}
                    onChange={(val) => handleInputChange("rolesResp", val)}
                    placeholder="List key responsibilities, daily tasks, core deliverables, and expectations..."
                    maxLength={4000}
                  />
                </div>

                {/* Requirements */}
                <div>
                  <RichTextArea
                    label="Requirements"
                    value={formData.requirements}
                    onChange={(val) => handleInputChange("requirements", val)}
                    placeholder="Describe key qualifications, technical requirements, and core competencies..."
                    maxLength={4000}
                  />
                </div>

                {/* Preferred Qualifications */}
                <div>
                  <RichTextArea
                    label="Preferred Qualifications"
                    value={formData.preferredQual}
                    onChange={(val) => handleInputChange("preferredQual", val)}
                    placeholder="Mention nice-to-have skills, additional certifications, or domain experience..."
                    maxLength={4000}
                  />
                </div>
              </div>
            </section>

            {/* ================= SECTION 03: SKILLS & ELIGIBILITY ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  03
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Skills & Eligibility</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Specify the skills and requirements for applicants.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Required Skills * */}
                <div>
                  <SkillsSection
                    skills={skills}
                    skillInput={skillInput}
                    setSkillInput={setSkillInput}
                    addSkill={addSkill}
                    removeSkill={removeSkill}
                    clearSkills={() => setSkills([])}
                    recommendedSkills={recommendedSkills}
                    pillBorderColor="border-blue-200"
                  />
                  <span className="text-[11px] text-gray-400 mt-1.5 block">
                    Add relevant technical skills, tools, or domain proficiencies.
                  </span>
                </div>

                {/* Who Can Apply / Eligibility * */}
                <div>
                  <label htmlFor="eligibility" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Who Can Apply? <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="eligibility"
                    rows={4}
                    value={formData.eligibility}
                    maxLength={1000}
                    onChange={(e) => handleInputChange("eligibility", e.target.value)}
                    placeholder="Describe eligible experience, degrees, qualifications, minimum years, or other criteria..."
                    className="w-full bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] p-3.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    required
                  />
                  <div className="flex justify-between items-center text-[11px] text-gray-400 mt-1">
                    <span>Clearly explain who is eligible to apply.</span>
                    <span>{formData.eligibility.length}/1000 characters</span>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= SECTION 04: PERKS & BENEFITS ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  04
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Perks & Benefits</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Highlight benefits, perks, and hiring highlights offered with this job.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Employee Benefits */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-bold text-gray-800">Employee Benefits</label>
                    <span className="text-xs text-slate-500 font-medium">
                      {Object.values(selectedBenefits).filter(Boolean).length} selected
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-3.5 gap-x-6">
                    {BENEFITS_LIST.map((item) => {
                      const isSelected = selectedBenefits[item.key];
                      return (
                        <label
                          key={item.key}
                          className="flex items-center gap-2.5 cursor-pointer select-none group"
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleBenefitToggle(item.key)}
                            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer transition-all shrink-0"
                          />
                          <span className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                            {item.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Employee Benefits */}
                <div>
                  <label htmlFor="additionalBenefits" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Additional Employee Benefits
                  </label>
                  <textarea
                    id="additionalBenefits"
                    rows={3}
                    value={formData.additionalBenefits}
                    maxLength={1500}
                    onChange={(e) => handleInputChange("additionalBenefits", e.target.value)}
                    placeholder="Describe additional benefits, health coverage, bonuses, or perks you can provide..."
                    className="w-full bg-white border border-[#D7DFEA] rounded-[14px] p-4 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none shadow-xs"
                  />
                  <div className="text-[11px] text-gray-400 mt-1">
                    <span>{formData.additionalBenefits.length}/1500 characters</span>
                  </div>
                </div>

                {/* Hiring Highlights */}
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">Hiring Highlights</label>
                  <p className="text-xs text-gray-500 mb-3">
                    Select tags that describe this opportunity — shown prominently on the job listing
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {availableHighlights.map((item, index) => {
                      const isSelected = hiringHighlights.includes(item);
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => (isSelected ? removeHighlight(item) : addHighlight(item))}
                          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                            isSelected
                              ? "bg-blue-50 text-blue-600 border-blue-600 shadow-2xs"
                              : "bg-white text-gray-600 border-slate-300 hover:border-blue-400 hover:text-blue-600"
                          }`}
                        >
                          {isSelected && <Check size={12} strokeWidth={3} className="text-blue-600" />}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* ================= SECTION 05: ADDITIONAL INFORMATION ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  05
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Additional Information</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Highlight any other guidance or instructions for applicants.
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="additionalInfo" className="block text-sm font-bold text-gray-800 mb-2">
                  Additional Information
                </label>
                <textarea
                  id="additionalInfo"
                  rows={4}
                  value={formData.additionalInfo}
                  maxLength={1500}
                  onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                  placeholder="Any extra guidance for candidates..."
                  className="w-full bg-white border border-[#D7DFEA] rounded-[14px] p-4 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none shadow-xs"
                />
                <div className="text-[11px] text-gray-400 mt-1">
                  <span>{formData.additionalInfo.length}/1500 characters</span>
                </div>
              </div>
            </section>

            {/* ================= SECTION 06: ADMIN CONTACT INFORMATION ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  06
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Admin Contact Information</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Internal contact information for HireShala admin support.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {/* For admin use only alert box */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm select-none" aria-hidden="true">🔒</span>
                    <h4 className="text-sm font-bold text-slate-900">For admin use only</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    This email is for HireShala admin communication and support related to this job. It will not be displayed to candidates.
                  </p>
                </div>

                {/* Admin Contact Email Field */}
                <div>
                  <label htmlFor="contactEmail" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Admin Contact Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    placeholder="Enter admin contact email"
                    value={formData.contactEmail}
                    maxLength={80}
                    onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                    className="w-full min-h-[48px] bg-white border border-[#D7DFEA] rounded-[14px] px-4 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-xs"
                    required
                  />
                  <span className="text-[11px] sm:text-xs text-gray-400 mt-1.5 block">
                    Use the email address authorized for internal job-related communication.
                  </span>
                </div>
              </div>
            </section>

            {/* ================= SECTION 07: FINAL REVIEW ================= */}
            <section className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  07
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Final Review</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Confirm your details before selecting a publishing plan.
                  </p>
                </div>
              </div>

              {/* Review Card */}
              <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-4">
                <div>
                  <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <ShieldCheck size={20} className="text-[#003996] shrink-0" />
                    <span>Ready to publish your opportunity?</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Review the role, compensation, work mode, responsibilities, eligibility and closing date. Your listing may be reviewed by HireShala before publication.
                  </p>
                </div>

                {/* Checkbox Card */}
                <label
                  htmlFor="confirmAccuracy"
                  className={`flex items-start sm:items-center gap-3 p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer select-none ${
                    confirmAccuracy
                      ? "bg-blue-50/80 border-[#003996] text-[#003996] shadow-2xs ring-2 ring-blue-500/15"
                      : "bg-white border-slate-200 hover:border-slate-300 text-slate-800"
                  }`}
                >
                  <input
                    id="confirmAccuracy"
                    type="checkbox"
                    checked={confirmAccuracy}
                    onChange={(e) => setConfirmAccuracy(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#003996] focus:ring-blue-500 cursor-pointer shrink-0 mt-0.5 sm:mt-0"
                    required
                  />
                  <span className="text-xs sm:text-sm font-semibold leading-snug">
                    I confirm that the information is accurate and the opportunity is genuine.
                  </span>
                </label>
              </div>
            </section>

            {/* ---------------- FOOTER ACTIONS ---------------- */}
            <FormFooter
              opportunityType="Job"
              postingPlan={postingPlan}
              onSaveDraft={handleSaveDraft}
              onCancel={() => navigate("/recruiter/jobs")}
              isSavingDraft={isSavingDraft}
              isSubmitting={isSubmitting}
              showSummary={false}
            />
          </form>
        </main>
      </div>

      <PublishingPlanModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        onSelectPlan={handlePublishWithPlan}
        opportunityType="job"
        isSubmitting={isSubmitting}
      />

      <UnderReviewModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          navigate("/recruiter/jobs");
        }}
        title={formData.jobTitle}
        type="Job"
      />
    </div>
  );
}

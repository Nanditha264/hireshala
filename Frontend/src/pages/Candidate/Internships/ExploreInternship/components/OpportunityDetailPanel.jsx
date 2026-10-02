import React, { useState, useEffect } from "react";
import {
  BadgeCheck,
  MapPin,
  Calendar,
  ArrowRight,
  ArrowLeft,
  Share2,
  Briefcase,
  Building2,
  Clock,
  FileText,
  Check,
  Gift,
  Award,
  Sparkles,
  Info,
  CalendarDays,
  Target,
  Banknote,
  Timer,
  Users,
  Layers,
  Compass,
} from "lucide-react";
import LogoAvatar from "./LogoAvatar";
import ShareApplyModal from "../../../../../components/Common_ui/Modal/ShareApplyModal";
import ConfirmManagedHiringModal from "../../../../../components/Common_ui/Modal/ConfirmManagedHiringModal";
import { Link, useNavigate } from "react-router-dom";
import { getCandidateApplications } from "../../../../../services/candidate/applicationServices";
import { isDeadlineExpired, formatLocation } from "../../../../../utils/helper/opportunityFormatter";

const loadAppliedIdsFromStorage = () => {
  try {
    const stored = localStorage.getItem("hireshala_applied_ids");
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch (err) {
    return new Set();
  }
};

const saveAppliedIdsToStorage = (idsSet) => {
  try {
    localStorage.setItem("hireshala_applied_ids", JSON.stringify(Array.from(idsSet)));
  } catch (err) {
    // Ignore storage errors
  }
};

const formatWorkModeDisplay = (mode) => {
  if (!mode) return "On-site";
  const m = String(mode).toUpperCase();
  if (m === "REMOTE") return "Remote";
  if (m === "HYBRID") return "Hybrid";
  if (m === "OPEN_TO_ALL" || mode === "Open to all") return "Open to all";
  if (
    m === "ONSITE" ||
    m === "WORK_FROM_OFFICE" ||
    m.includes("OFFICE") ||
    mode === "Work From Office" ||
    mode === "Work from office"
  ) {
    return "On-site";
  }
  return mode;
};

const formatDisplayDate = (val, fallback = "-") => {
  if (!val) return fallback;
  if (typeof val === "string" && /^\d{2}\/\d{2}\/\d{4}$/.test(val)) return val;
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return String(val);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const parseListItems = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) {
    return val
      .map((item) => {
        if (!item) return "";
        if (typeof item === "object") {
          return item.label || item.name || item.title || item.point || JSON.stringify(item);
        }
        return String(item).trim();
      })
      .filter(Boolean);
  }
  if (typeof val === "string") {
    if (val.includes("<li>")) {
      const matches = [...val.matchAll(/<li>(.*?)<\/li>/gi)];
      if (matches.length > 0) {
        return matches
          .map((m) => m[1].replace(/<[^>]*>/g, "").trim())
          .filter(Boolean);
      }
    }
    return val
      .split(/\r?\n|•|\u2022|,/)
      .map((s) => s.trim().replace(/^[-*]\s*/, ""))
      .filter(Boolean);
  }
  return [];
};

const cleanLocStr = (val) => {
  if (!val || val === "-") return "Mumbai";
  const formatted = formatLocation(val);
  return formatted && formatted !== "India" ? formatted : "Mumbai";
};

const perkNamesMap = {
  letterofrec: "Letter of Recommendation",
  fivedaysaweek: "5 Days a Week",
  freesnacks: "Free Snacks & Beverages",
  flexiblehours: "Flexible Work Hours",
  certificate: "Certificate of Completion",
  preplacementoffer: "Pre-Placement Offer (PPO)",
  informaldresscode: "Informal Dress Code",
};

const formatPerkLabel = (b) => {
  const label = typeof b === "object" ? b.label || b.name || b.title || JSON.stringify(b) : String(b);
  const cleanKey = label.toLowerCase().replace(/[^a-z0-9]/g, "");
  return perkNamesMap[cleanKey] || label;
};

const getKeyFacts = (item, isJob, normalizedWorkMode) => {
  const formattedLoc = cleanLocStr(item.location);
  if (isJob) {
    return [
      ["Position", item.title || "-"],
      ["Type", item.type || "Full-Time"],
      ["Compensation", item.compensation || item.salary || item.package || "-"],
      ["Location", formattedLoc],
      ["Work Mode", normalizedWorkMode],
      ["Experience", item.experience || "-"],
      ["Job Category", item.jobCategory || item.category || "-"],
      ["Department", item.department || "-"],
    ];
  }
  return [
    ["Position", item.title || "-"],
    ["Type", "Internship"],
    ["Stipend", item.stipend || "-"],
    ["Location", formattedLoc],
    ["Work Mode", normalizedWorkMode],
    ["Duration", item.duration || item.internshipDuration || "-"],
    ["Department", item.department || "-"],
    ["Internship Type", item.internshipType || "Paid"],
  ];
};

const getDates = (item) => [
  ["Post Date", formatDisplayDate(item.postDate || item.datePosted || item.createdAt || item.publishedAt, "Recently")],
  ["Application Deadline", formatDisplayDate(item.deadline || item.applicationDeadline || item.applicationEndDate, "N/A")],
  ["Number Of Opening", item.openings ?? item.numberOfOpenings ?? "-"],
  ["Start Date", formatDisplayDate(item.startDate, "Immediate")],
];

const getBenefitsList = (item) => {
  if (Array.isArray(item.benefits) && item.benefits.length > 0) return item.benefits;
  if (Array.isArray(item.employeeBenefits) && item.employeeBenefits.length > 0) return item.employeeBenefits;
  if (Array.isArray(item.perks) && item.perks.length > 0) return item.perks;
  if (typeof item.benefits === "string") return parseListItems(item.benefits);
  if (typeof item.perks === "string") return parseListItems(item.perks);
  return [];
};

export default function OpportunityDetailPanel({ item, type = "internship", onBack }) {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const navigate = useNavigate();
  const [isConfirmManagedOpen, setIsConfirmManagedOpen] = useState(false);
  const [appliedIds, setAppliedIds] = useState(loadAppliedIdsFromStorage);

  useEffect(() => {
    getCandidateApplications().then((res) => {
      if (!res?.success) return;
      const d = res.data?.data || res.data || {};
      const appsList = Array.isArray(d) ? d : d.applications || d.data?.applications || [];
      const ids = new Set();
      appsList.forEach((app) => {
        const jId = app.jobId?._id || app.jobId;
        const iId = app.internshipId?._id || app.internshipId;
        if (jId) ids.add(String(jId));
        if (iId) ids.add(String(iId));
      });
      setAppliedIds((prev) => {
        const next = new Set([...prev, ...ids]);
        saveAppliedIdsToStorage(next);
        return next;
      });
    });
  }, []);

  if (!item) {
    return (
      <div className="h-[calc(100vh-140px)] min-h-0 w-full min-w-0 flex items-center justify-center bg-white rounded-2xl border border-slate-200/80 text-sm text-slate-500 shadow-xs">
        {type === "job" ? "No job selected" : "No internship selected"}
      </div>
    );
  }

  const workModeStr = String(item?.workMode || item?.mode || "").toLowerCase();
  const isManagedHiring =
    workModeStr.includes("managed") ||
    Boolean(item?.isManaged) ||
    String(item?.badge || "").toLowerCase().includes("managed");

  const isJob = type === "job" || item?.opportunityType === "JOB";
  const currentId = String(item._id || item.id || item.slug || "");
  const applyPath = isJob
    ? currentId
      ? `/student/opportunities/job/apply/${currentId}`
      : `/student/opportunities/job/apply`
    : currentId
      ? `/student/opportunities/internship/apply/${currentId}`
      : `/student/opportunities/internship/apply`;
  const shareLabel = isJob ? "Share job" : "Share internship";

  const isApplied = Boolean(item.isApplied || item.hasApplied || appliedIds.has(currentId));
  const isExpired = isDeadlineExpired(item);

  // Formatted Displays for all 12 Key Attributes
  const positionTitle = item.title || "AI Full Stack Intern";
  const oppType = isJob ? (item.type || item.jobType || "Job") : (item.type || "Internship");
  const workModeDisplay = formatWorkModeDisplay(item.workMode) || "On-site";
  const locationDisplay = cleanLocStr(item.location) || "Mumbai";
  const durationDisplay =
    item.duration ||
    item.internshipDuration ||
    (isJob ? item.experience || "Full-Time" : "3 Months");

  // Format Stipend cleanly
  let rawStipend = String(
    item.stipend ||
    item.compensation ||
    item.salary ||
    item.package ||
    "₹265 - ₹66,567/month"
  );
  rawStipend = rawStipend.replace(/\/month/i, "/mo");
  const stipendDisplay = rawStipend;

  let internshipTypeDisplay = "Paid";
  if (isJob) {
    internshipTypeDisplay = item.type || item.jobType || "Full-Time";
  } else {
    if (item.internshipType && item.internshipType.toLowerCase() === "paid") {
      internshipTypeDisplay = "Paid";
    } else if (item.internshipType && item.internshipType.toLowerCase() === "unpaid") {
      internshipTypeDisplay = "Unpaid";
    } else {
      internshipTypeDisplay = item.internshipType || "Paid";
    }
  }

  const departmentDisplay = item.department || item.category || item.jobCategory || "Design";
  const postDateDisplay = formatDisplayDate(
    item.postDate || item.datePosted || item.createdAt || item.publishedAt,
    "01/10/2026"
  );
  const deadlineDisplay = formatDisplayDate(
    item.deadline || item.applicationDeadline || item.applicationEndDate,
    "07/11/2026"
  );
  const openingsDisplay = String(
    item.openings ?? item.numberOfOpenings ?? item.vacancies ?? "100000"
  );
  const startDateDisplay = formatDisplayDate(item.startDate, "Immediate");

  // Parsed sections
  const aboutText = item.about || item.aboutTheRole || item.description || "";
  const responsibilities = parseListItems(
    item.responsibilities ||
    item.roleResponsibilities ||
    item.rolesAndResponsibilities ||
    item.keyResponsibilities
  );
  const requirements = parseListItems(item.requirements);
  const preferred = parseListItems(item.preferred || item.preferredQualifications);
  const eligibility = parseListItems(item.eligibility);
  const benefits = getBenefitsList(item);
  const skills = parseListItems(item.skills || item.tags || item.requiredSkills || item.keySkills);
  const gains = parseListItems(item.gains);
  const highlights = parseListItems(item.hiringHighlights);

  return (
    <div className="h-[calc(100vh-140px)] overflow-hidden w-full min-w-0 bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.03)] font-sans flex flex-col">
      {/* ================= FIXED HEADER SECTION ================= */}
      <div className="shrink-0 p-4 sm:p-6 pb-4 sm:pb-5 border-b border-slate-100 bg-white z-10 flex flex-col gap-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="lg:hidden inline-flex items-center gap-1.5 text-xs font-bold text-[#0046BD] py-1 px-2.5 rounded-lg bg-blue-50/80 hover:bg-blue-100 transition-colors w-fit cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to list</span>
          </button>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
            <LogoAvatar item={item} size={48} className="md:!w-[52px] md:!h-[52px] flex-shrink-0" />

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="font-bold text-lg sm:text-xl text-slate-900 leading-tight break-words capitalize">
                  {item.company || "Company"}
                </h2>
                <BadgeCheck className="w-5 h-5 text-white fill-[#0046BD] shrink-0" />
              </div>

              <h1 className="font-bold text-xl sm:text-2xl text-slate-950 mt-1 leading-snug break-words">
                {positionTitle}
              </h1>

              <div className="flex items-center gap-2 sm:gap-2.5 mt-2 text-xs sm:text-sm text-slate-600 flex-wrap">
                <span className="inline-flex items-center gap-1 bg-slate-100/80 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                  <Compass className="w-3.5 h-3.5 text-slate-500 stroke-[1.8]" />
                  <span>{workModeDisplay}</span>
                </span>
                {locationDisplay && (
                  <span className="inline-flex items-center gap-1 bg-slate-100/80 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 stroke-[1.8]" />
                    <span>{locationDisplay}</span>
                  </span>
                )}
                {durationDisplay && (
                  <span className="inline-flex items-center gap-1 bg-slate-100/80 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                    <Timer className="w-3.5 h-3.5 text-slate-500 stroke-[1.8]" />
                    <span>{durationDisplay}</span>
                  </span>
                )}
                {departmentDisplay && departmentDisplay !== "-" && (
                  <span className="inline-flex items-center gap-1 bg-blue-50 text-[#0046BD] px-2.5 py-1 rounded-lg font-medium border border-blue-100/60">
                    <Layers className="w-3.5 h-3.5 text-[#0046BD] stroke-[1.8]" />
                    <span>  Opening:{openingsDisplay}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-row sm:flex-col items-center sm:items-stretch gap-2.5 w-full sm:w-36 shrink-0 mt-1 sm:mt-0">
            {isExpired ? (
              <button
                disabled
                type="button"
                className="flex-1 sm:w-full bg-slate-100 border border-slate-200 text-slate-500 font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center cursor-not-allowed"
              >
                Closed
              </button>
            ) : isApplied ? (
              <button
                disabled
                type="button"
                className="flex-1 sm:w-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 cursor-default"
              >
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Applied</span>
              </button>
            ) : isManagedHiring ? (
              <button
                type="button"
                onClick={() => setIsConfirmManagedOpen(true)}
                className="flex-1 sm:w-full bg-[#0046BD] hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            ) : (
              <Link
                to={applyPath}
                state={{ selectedSlug: item.slug || item._id || item.id, jobData: item }}
                className="flex-1 sm:w-full bg-[#0046BD] hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="flex-1 sm:w-full bg-white border border-slate-200 hover:bg-slate-50 text-[#0046BD] font-semibold text-xs sm:text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
              aria-label={shareLabel}
            >
              <Share2 className="w-4 h-4 text-[#0046BD]" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= SCROLLABLE BODY ================= */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-7 space-y-6">

        {/* ================= 4 KEY STAT HIGHLIGHT CARDS ================= */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
          {/* Card 1: Stipend / Compensation */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-xs hover:border-blue-200 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {isJob ? "Salary" : "Stipend"}
              </span>
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                <Banknote className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-slate-900 truncate" title={stipendDisplay}>
                {stipendDisplay}
              </p>
              <span className="inline-block mt-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                {internshipTypeDisplay} Internship
              </span>
            </div>
          </div>

          {/* Card 2: Duration */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-xs hover:border-blue-200 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Duration
              </span>
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                <Timer className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-slate-900 truncate" title={durationDisplay}>
                {durationDisplay}
              </p>
              <span className="inline-block mt-1 text-[11px] font-semibold text-[#0046BD] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                {workModeDisplay}
              </span>
            </div>
          </div>

          {/* Card 3: Start Date */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-xs hover:border-blue-200 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Start Date
              </span>
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                <CalendarDays className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-slate-900 truncate" title={startDateDisplay}>
                {startDateDisplay}
              </p>
              <span className="inline-flex items-center gap-1.5 mt-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Immediate
              </span>
            </div>
          </div>

          {/* Card 4: Openings */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-xs hover:border-blue-200 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Openings
              </span>
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                <Users className="w-4 h-4 stroke-[2]" />
              </div>
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-slate-900 truncate" title={openingsDisplay}>
                {isNaN(Number(openingsDisplay)) ? openingsDisplay : Number(openingsDisplay).toLocaleString()}
              </p>
              <span className="inline-block mt-1 text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                Positions
              </span>
            </div>
          </div>
        </div>

        {/* ================= KEY OPPORTUNITY OVERVIEW CARD (TOP SPECIFICATIONS) ================= */}
        <div className="bg-gradient-to-br from-slate-50/90 via-blue-50/20 to-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-200/70 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#0046BD] stroke-[2.5]" />
              <h3 className="font-bold text-sm sm:text-base text-slate-900">Key Opportunity Details</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Deadline: <strong className="font-semibold">{deadlineDisplay}</strong></span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 text-xs sm:text-sm">
            <div className="bg-white/95 rounded-xl p-3 border border-slate-200/70 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Position</p>
              <p className="font-bold text-slate-900 truncate" title={positionTitle}>{positionTitle}</p>
            </div>

            <div className="bg-white/95 rounded-xl p-3 border border-slate-200/70 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Type</p>
              <p className="font-bold text-slate-900 truncate" title={oppType}>{oppType}</p>
            </div>

            <div className="bg-white/95 rounded-xl p-3 border border-slate-200/70 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Internship Type</p>
              <p className="font-bold text-emerald-700 truncate" title={internshipTypeDisplay}>{internshipTypeDisplay}</p>
            </div>

            <div className="bg-white/95 rounded-xl p-3 border border-slate-200/70 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Department</p>
              <p className="font-bold text-slate-900 truncate" title={departmentDisplay}>{departmentDisplay}</p>
            </div>

            <div className="bg-white/95 rounded-xl p-3 border border-slate-200/70 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Location</p>
              <p className="font-bold text-slate-900 truncate" title={locationDisplay}>{locationDisplay}</p>
            </div>

            <div className="bg-white/95 rounded-xl p-3 border border-slate-200/70 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Work Mode</p>
              <p className="font-bold text-slate-900 truncate" title={workModeDisplay}>{workModeDisplay}</p>
            </div>

            <div className="bg-white/95 rounded-xl p-3 border border-slate-200/70 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Post Date</p>
              <p className="font-bold text-slate-900 truncate" title={postDateDisplay}>{postDateDisplay}</p>
            </div>

            <div className="bg-white/95 rounded-xl p-3 border border-slate-200/70 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Application Deadline</p>
              <p className="font-bold text-amber-700 truncate" title={deadlineDisplay}>{deadlineDisplay}</p>
            </div>
          </div>
        </div>

        {/* ================= ABOUT THE ROLE ================= */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <FileText className="w-5 h-5 text-[#0046BD] stroke-[2]" />
            <h3 className="font-bold text-base sm:text-lg text-slate-900">About the Role</h3>
          </div>

          {aboutText && (
            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-line">
              {/<[a-z][\s\S]*>/i.test(aboutText) ? (
                <div
                  className="[&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5"
                  dangerouslySetInnerHTML={{ __html: aboutText }}
                />
              ) : (
                aboutText
              )}
            </div>
          )}
        </div>

        {/* ================= HIRING HIGHLIGHTS ================= */}
        {highlights.length > 0 && (
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Sparkles className="w-5 h-5 text-[#0046BD] stroke-[2]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">Hiring Highlights</h3>
            </div>
            <div className="space-y-2">
              {highlights.map((h, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046BD] shrink-0 mt-2" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= SKILLS REQUIRED ================= */}
        {skills.length > 0 && (
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Award className="w-5 h-5 text-[#0046BD] stroke-[2]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">Skills Required</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((s, idx) => (
                <span
                  key={idx}
                  className="bg-[#EEF4FF] text-[#0046BD] border border-[#D0E1FD] rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold hover:bg-blue-100/70 transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ================= ROLE RESPONSIBILITIES ================= */}
        {responsibilities.length > 0 && (
          <div className="bg-[#F4F8FD] rounded-2xl p-5 sm:p-6 border border-blue-100/60">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-3.5">
              Role Responsibilities
            </h3>
            <div className="space-y-3">
              {responsibilities.map((resp, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-[#0046BD] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Check className="w-2.5 h-2.5 text-white stroke-[3.5]" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    {resp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= REQUIREMENTS ================= */}
        {requirements.length > 0 && (
          <div>
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-3">Requirements</h3>
            <div className="space-y-2.5">
              {requirements.map((req, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <div className="w-4 h-4 rounded-full bg-blue-100 text-[#0046BD] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-[#0046BD] stroke-[3]" />
                  </div>
                  <span>{req}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= PREFERRED QUALIFICATIONS ================= */}
        {preferred.length > 0 && (
          <div>
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-3">Preferred Qualifications</h3>
            <div className="space-y-2.5">
              {preferred.map((pref, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046BD] shrink-0 mt-2" />
                  <span>{pref}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ELIGIBILITY ================= */}
        {eligibility.length > 0 && (
          <div>
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-3">Eligibility</h3>
            <div className="space-y-2.5">
              {eligibility.map((el, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046BD] shrink-0 mt-2" />
                  <span>{el}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= BENEFITS & PERKS ================= */}
        {benefits.length > 0 && (
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Gift className="w-5 h-5 text-[#0046BD] stroke-[2]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">Benefits & Perks</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-50/70 p-4 rounded-xl border border-slate-100">
              {benefits.map((b, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-medium">{formatPerkLabel(b)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ADDITIONAL COMPENSATION ================= */}
        {item.additionalCompensation && (
          <div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Additional Compensation</h3>
            {/<[a-z][\s\S]*>/i.test(String(item.additionalCompensation)) ? (
              <div
                className="text-xs sm:text-sm text-slate-700 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: item.additionalCompensation }}
              />
            ) : (
              <p className="text-xs sm:text-sm text-slate-700">{item.additionalCompensation}</p>
            )}
          </div>
        )}

        {/* ================= ADDITIONAL EMPLOYEE BENEFITS ================= */}
        {item.additionalEmployeeBenefits && (
          <div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Additional Employee Benefits</h3>
            {/<[a-z][\s\S]*>/i.test(String(item.additionalEmployeeBenefits)) ? (
              <div
                className="text-xs sm:text-sm text-slate-700 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: item.additionalEmployeeBenefits }}
              />
            ) : (
              <p className="text-xs sm:text-sm text-slate-700">{item.additionalEmployeeBenefits}</p>
            )}
          </div>
        )}

        {/* ================= ADDITIONAL INFORMATION ================= */}
        {item.additionalInfo && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-4 h-4 text-[#0046BD]" />
              <h3 className="font-bold text-base text-slate-900">Additional Information</h3>
            </div>
            {/<[a-z][\s\S]*>/i.test(String(item.additionalInfo)) ? (
              <div
                className="text-xs sm:text-sm text-slate-700 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: item.additionalInfo }}
              />
            ) : (
              <p className="text-xs sm:text-sm text-slate-700 whitespace-pre-line">{item.additionalInfo}</p>
            )}
          </div>
        )}

        {/* ================= WHAT YOU'LL GAIN ================= */}
        {gains.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-[#0046BD] stroke-[2]" />
              <h3 className="font-bold text-base sm:text-lg text-slate-900">What You'll Gain</h3>
            </div>
            <div className="space-y-2">
              {gains.map((g, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <div className="w-4 h-4 rounded-full bg-blue-100 text-[#0046BD] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-[#0046BD] stroke-[3]" />
                  </div>
                  <span>{g}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Modals */}
      <ShareApplyModal
        title={item.title}
        company={item.company}
        logo={item.logo}
        badge={item.badge}
        shareUrl={window.location.href}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      <ConfirmManagedHiringModal
        isOpen={isConfirmManagedOpen}
        onClose={() => setIsConfirmManagedOpen(false)}
        opportunity={item}
        onConfirmSuccess={(oppItem) => {
          navigate(applyPath, {
            state: {
              selectedSlug: oppItem?.slug || oppItem?._id || oppItem?.id,
              jobData: oppItem,
              internshipData: oppItem,
            },
          });
        }}
      />
    </div>
  );
}
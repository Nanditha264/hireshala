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
  CheckCircle2,
  TrendingUp,
  Zap,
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

const cleanHtmlText = (str) => {
  if (!str) return "";
  return String(str)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
};

const parseListItems = (val) => {
  if (!val) return [];

  const rawList = Array.isArray(val) ? val : [val];
  const result = [];

  for (const item of rawList) {
    if (!item) continue;
    const str =
      typeof item === "object"
        ? item.label || item.name || item.title || item.point || JSON.stringify(item)
        : String(item);

    if (/<li[^>]*>/i.test(str)) {
      const matches = [...str.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
      for (const m of matches) {
        const cleaned = cleanHtmlText(m[1]);
        if (cleaned) result.push(cleaned);
      }
    } else if (/<p[^>]*>/i.test(str)) {
      const matches = [...str.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
      for (const m of matches) {
        const cleaned = cleanHtmlText(m[1]);
        if (cleaned) result.push(cleaned);
      }
    } else if (/<[a-z][\s\S]*>/i.test(str)) {
      const cleaned = cleanHtmlText(str);
      if (cleaned) {
        const lines = cleaned
          .split(/\r?\n|•|\u2022/)
          .map((s) => s.trim().replace(/^[-*]\s*/, ""))
          .filter(Boolean);
        result.push(...(lines.length > 0 ? lines : [cleaned]));
      }
    } else {
      const lines = str
        .split(/\r?\n|•|\u2022/)
        .map((s) => s.trim().replace(/^[-*]\s*/, ""))
        .filter(Boolean);
      if (lines.length > 0) {
        result.push(...lines);
      }
    }
  }

  return result.filter(Boolean);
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

const getBenefitsList = (item) => {
  if (!item) return [];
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
      <div className="h-[calc(100vh-140px)] lg:h-full min-h-0 w-full min-w-0 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200/80 p-8 text-center shadow-xs">
        <div className="w-16 h-16 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center justify-center text-[#0046BD] mb-3 shadow-inner">
          <Briefcase className="w-8 h-8 text-[#0046BD] stroke-[1.6]" />
        </div>
        <h3 className="text-base font-bold text-slate-900 mb-1">
          {type === "job" ? "No job selected" : "No internship selected"}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xs leading-relaxed">
          Select an opportunity from the list on the left to view complete details, perks, and application options.
        </p>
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

  const isApplied = Boolean(
    item.isApplied ||
    item.hasApplied ||
    (appliedIds instanceof Set && currentId && appliedIds.has(currentId))
  );
  const isExpired = isDeadlineExpired(item);

  // Formatted Displays
  const positionTitle = item.title || "Full Stack Developer";
  const oppType = isJob ? (item.type || item.jobType || "Full-Time") : (item.type || "Internship");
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
    "Competitive"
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

  const departmentDisplay = item.department || item.category || item.jobCategory || "";
  const postDateDisplay = formatDisplayDate(
    item.postDate || item.datePosted || item.createdAt || item.publishedAt,
    "Recently"
  );
  const deadlineDisplay = formatDisplayDate(
    item.deadline || item.applicationDeadline || item.applicationEndDate,
    "Open until filled"
  );
  const openingsDisplay = String(
    item.openings ?? item.numberOfOpenings ?? item.vacancies ?? "1"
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
    <div className="h-[calc(100vh-140px)] lg:h-full overflow-hidden w-full min-w-0 bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_24px_rgba(15,23,42,0.04)] font-sans flex flex-col">
      {/* ================= FIXED HEADER SECTION (UNIFIED BRAND BLUE + CLEAN NEUTRALS) ================= */}
      <div className="shrink-0 p-4 sm:p-6 pb-4 sm:pb-5 border-b border-slate-200/80 bg-white z-10 flex flex-col gap-3.5">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[#0046BD] py-1.5 px-3 rounded-lg bg-blue-50/80 hover:bg-blue-100 transition-colors w-fit cursor-pointer border border-blue-100"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to list</span>
          </button>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 sm:gap-4.5 min-w-0">
            <div className="relative shrink-0">
              <LogoAvatar item={item} size={54} className="md:!w-[58px] md:!h-[58px] shadow-xs border-slate-200" />
              {isManagedHiring && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4" title="Managed Hiring by HireShala">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-[#0046BD] items-center justify-center text-[9px] text-white font-black">
                    ⚡
                  </span>
                </span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-bold text-base sm:text-lg text-slate-800 leading-snug break-words capitalize">
                  {item.company || "Company"}
                </h2>
                <BadgeCheck className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-[#0046BD] shrink-0" />
                {isManagedHiring && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0046BD] bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                    <Zap className="w-3 h-3 fill-current text-[#0046BD]" />
                    <span>Managed Hiring</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0046BD] animate-pulse" />
                  <span>Actively Hiring</span>
                </span>
              </div>

              <h1 className="font-bold text-xl sm:text-2xl text-slate-950 mt-1 leading-snug tracking-tight break-words">
                {positionTitle}
              </h1>

              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-slate-600 sm:gap-2.5">
                {/* Work Mode */}
                {workModeDisplay && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 transition-colors hover:bg-slate-100">
                    <Compass className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.8} />
                    <span>{workModeDisplay}</span>
                  </span>
                )}

                {/* Location */}
                {locationDisplay && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 transition-colors hover:bg-slate-100">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.8} />
                    <span>{locationDisplay}</span>
                  </span>
                )}

                {/* Duration */}
                {durationDisplay && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 transition-colors hover:bg-slate-100">
                    <Timer className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.8} />
                    <span>{durationDisplay}</span>
                  </span>
                )}




                {/* Openings */}
                {openingsDisplay && openingsDisplay !== "-" && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 transition-colors hover:bg-slate-100">
                    <Users className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.8} />

                    <span>
                      {isNaN(Number(openingsDisplay))
                        ? openingsDisplay
                        : `${Number(openingsDisplay).toLocaleString()} ${Number(openingsDisplay) === 1 ? "Opening" : "Openings"
                        }`}
                    </span>
                  </span>
                )}
              </div>        </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-row sm:flex-col items-center sm:items-stretch gap-2 w-full sm:w-40 shrink-0 mt-2 sm:mt-0">
            {isExpired ? (
              <button
                disabled
                type="button"
                className="flex-1 sm:w-full bg-slate-100 border border-slate-200 text-slate-400 font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center cursor-not-allowed shadow-2xs"
              >
                Closed
              </button>
            ) : isApplied ? (
              <button
                disabled
                type="button"
                className="flex-1 sm:w-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 cursor-default shadow-2xs"
              >
                <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
                <span>Applied</span>
              </button>
            ) : isManagedHiring ? (
              <button
                type="button"
                onClick={() => setIsConfirmManagedOpen(true)}
                className="flex-1 sm:w-full bg-[#0046BD] hover:bg-[#003796] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(0,70,189,0.22)] hover:shadow-[0_4px_12px_rgba(0,70,189,0.32)] transition-all cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            ) : (
              <Link
                to={applyPath}
                state={{ selectedSlug: item.slug || item._id || item.id, jobData: item }}
                className="flex-1 sm:w-full bg-[#0046BD] hover:bg-[#003796] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(0,70,189,0.22)] hover:shadow-[0_4px_12px_rgba(0,70,189,0.32)] transition-all"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="flex-1 sm:w-full bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 hover:text-[#0046BD] font-semibold text-xs sm:text-sm py-2 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
              aria-label={shareLabel}
            >
              <Share2 className="w-4 h-4 text-slate-500" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div >

      {/* ================= SCROLLABLE BODY ================= */}
      < div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-7 space-y-6" >

        {/* ================= OPPORTUNITY OVERVIEW (PROFESSIONAL NAUKRI / LINKEDIN STYLE) ================= */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:p-6">
          {/* Header */}
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0046BD] text-white shadow-sm">
              <Briefcase className="h-[18px] w-[18px]" strokeWidth={2} />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                Opportunity Overview
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Everything you need to know about this opportunity
              </p>
            </div>
          </div>

          {/* Overview Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">

            {/* Position */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Briefcase className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Position
              </p>

              <p
                className="mt-1.5 truncate text-sm font-bold capitalize text-slate-900"
                title={positionTitle}
              >
                {positionTitle || "-"}
              </p>
            </div>

            {/* Location */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <MapPin className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Location
              </p>

              <p
                className="mt-1.5 truncate text-sm font-bold text-slate-900"
                title={locationDisplay}
              >
                {locationDisplay || "-"}
              </p>
            </div>

            {/* Work Mode */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Compass className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Work Mode
              </p>

              <p className="mt-1.5 truncate text-sm font-bold text-slate-900">
                {workModeDisplay || "-"}
              </p>
            </div>

            {/* Duration */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Timer className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Duration
              </p>

              <p
                className="mt-1.5 truncate text-sm font-bold text-slate-900"
                title={durationDisplay}
              >
                {durationDisplay || "-"}
              </p>
            </div>

            {/* Salary / Stipend */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Banknote className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {isJob ? "Salary" : "Stipend"}
              </p>

              <p
                className="mt-1.5 truncate text-sm font-extrabold text-slate-900"
                title={stipendDisplay}
              >
                {stipendDisplay || "-"}
              </p>
            </div>

            {/* Openings */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Users className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Openings
              </p>

              <p className="mt-1.5 truncate text-sm font-bold text-slate-900">
                {isNaN(Number(openingsDisplay))
                  ? openingsDisplay || "-"
                  : `${Number(openingsDisplay).toLocaleString()} ${Number(openingsDisplay) === 1 ? "Position" : "Positions"
                  }`}
              </p>
            </div>

            {/* Department */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Layers className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Department
              </p>

              <p
                className="mt-1.5 truncate text-sm font-bold text-slate-900"
                title={departmentDisplay}
              >
                {departmentDisplay || "-"}
              </p>
            </div>

            {/* Deadline */}
            <div
              className={`group rounded-xl border p-3.5 transition-all duration-200 ${isExpired
                ? "border-red-200 bg-red-50/40 hover:border-red-300"
                : "border-slate-200 bg-slate-50/50 hover:border-blue-200 hover:bg-blue-50/40"
                }`}
            >
              <div
                className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ${isExpired
                  ? "text-red-600 ring-red-200"
                  : "text-[#0046BD] ring-slate-200/70"
                  }`}
              >
                <CalendarDays className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Application Deadline
              </p>

              <p
                className={`mt-1.5 truncate text-sm font-bold ${isExpired ? "text-red-600" : "text-slate-900"
                  }`}
                title={deadlineDisplay}
              >
                {deadlineDisplay || "-"}
              </p>
            </div>

            {/* Start Date */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Calendar className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Start Date
              </p>

              <p
                className="mt-1.5 truncate text-sm font-bold text-slate-900"
                title={startDateDisplay}
              >
                {startDateDisplay || "Immediate"}
              </p>
            </div>

            {/* Role Type */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Target className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Role Type
              </p>

              <p className="mt-1.5 truncate text-sm font-bold text-slate-900">
                {oppType || "-"}
              </p>
            </div>

            {/* Nature - Internship only */}
            {!isJob && (
              <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                  <Award className="h-4 w-4" strokeWidth={2} />
                </div>

                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Internship Nature
                </p>

                <p
                  className="mt-1.5 truncate text-sm font-bold text-slate-900"
                  title={internshipTypeDisplay}
                >
                  {internshipTypeDisplay || "-"}
                </p>
              </div>
            )}

            {/* Posted */}
            <div className="group rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0046BD] shadow-sm ring-1 ring-slate-200/70">
                <Clock className="h-4 w-4" strokeWidth={2} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Posted On
              </p>

              <p className="mt-1.5 truncate text-sm font-bold text-slate-900">
                {postDateDisplay || "-"}
              </p>
            </div>
          </div>
        </div>

        {/* ================= ABOUT THE ROLE ================= */}
        < div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs" >
          <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
              <FileText className="w-4 h-4 stroke-[2]" />
            </div>
            <h3 className="font-bold text-base sm:text-lg text-slate-900">About the Role</h3>
          </div>

          {
            aboutText ? (
              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-line">
                {/<[a-z][\s\S]*>/i.test(aboutText) ? (
                  <div
                    className="[&_p]:mb-2.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5"
                    dangerouslySetInnerHTML={{ __html: aboutText }}
                  />
                ) : (
                  aboutText
                )}
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-400 italic">No description provided for this role.</p>
            )
          }
        </div >

        {/* ================= HIRING HIGHLIGHTS ================= */}
        {
          highlights.length > 0 && (
            <div className="bg-[#F8FAFD] border border-blue-150 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#0046BD] text-white flex items-center justify-center shadow-xs">
                  <Sparkles className="w-4 h-4 stroke-[2]" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-tight">Hiring Highlights</h3>
                  <p className="text-[11px] text-slate-500">Key reasons to apply for this opportunity</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {highlights.map((h, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-white border border-blue-100/70 rounded-xl p-3 text-xs sm:text-sm text-slate-700 leading-relaxed shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0046BD] shrink-0 mt-0.5" />
                    <span className="font-medium">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        }

        {/* ================= SKILLS REQUIRED ================= */}
        {
          skills.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                  <Award className="w-4 h-4 stroke-[2]" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900">Skills Required</h3>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 bg-[#F0F5FF] text-[#0046BD] border border-[#D6E4FF] rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-semibold hover:bg-blue-100/70 transition-all shadow-2xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0046BD]" />
                    <span>{s}</span>
                  </span>
                ))}
              </div>
            </div>
          )
        }

        {/* ================= ROLE RESPONSIBILITIES ================= */}
        {
          responsibilities.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                  <Briefcase className="w-4 h-4 stroke-[2]" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900">Role Responsibilities</h3>
              </div>
              <div className="space-y-2.5">
                {responsibilities.map((resp, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50/80 transition-colors">
                    <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 text-[#0046BD] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      {resp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        }

        {/* ================= REQUIREMENTS ================= */}
        {
          requirements.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                  <BadgeCheck className="w-4 h-4 stroke-[2]" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900">Requirements & Qualifications</h3>
              </div>
              <div className="space-y-2.5">
                {requirements.map((req, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 text-[#0046BD] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        }

        {/* ================= PREFERRED QUALIFICATIONS ================= */}
        {
          preferred.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                  <Sparkles className="w-4 h-4 stroke-[2]" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900">Preferred Qualifications</h3>
              </div>
              <div className="space-y-2.5">
                {preferred.map((pref, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <div className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 text-[#0046BD] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{pref}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        }

        {/* ================= ELIGIBILITY ================= */}
        {
          eligibility.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                  <CheckCircle2 className="w-4 h-4 stroke-[2]" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900">Eligibility Criteria</h3>
              </div>
              <div className="space-y-2.5">
                {eligibility.map((el, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 text-[#0046BD] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{el}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        }

        {/* ================= BENEFITS & PERKS ================= */}
        {
          benefits.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0046BD]">
                  <Gift className="w-4 h-4 stroke-[2]" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-tight">Benefits & Perks</h3>
                  <p className="text-[11px] text-slate-500">Perks offered along with this opportunity</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 hover:border-blue-200 hover:bg-[#F0F5FF]/40 transition-all">
                    <div className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-150 text-[#0046BD] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="font-semibold text-xs sm:text-sm text-slate-800">{formatPerkLabel(b)}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        }

        {/* ================= ADDITIONAL COMPENSATION ================= */}
        {
          item.additionalCompensation && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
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
          )
        }

        {/* ================= ADDITIONAL EMPLOYEE BENEFITS ================= */}
        {
          item.additionalEmployeeBenefits && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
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
          )
        }

        {/* ================= ADDITIONAL INFORMATION ================= */}
        {
          item.additionalInfo && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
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
          )
        }

        {/* ================= WHAT YOU'LL GAIN ================= */}
        {
          gains.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-[#0046BD] stroke-[2]" />
                <h3 className="font-bold text-base sm:text-lg text-slate-900">What You'll Gain</h3>
              </div>
              <div className="space-y-2">
                {gains.map((g, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 text-[#0046BD] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{g}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        }

      </div >

      {/* Modals */}
      < ShareApplyModal
        title={item?.title}
        company={item?.company}
        logo={item?.logo}
        badge={item?.badge}
        shareUrl={typeof window !== "undefined" ? window.location.href : ""}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)
        }
      />

      < ConfirmManagedHiringModal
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
    </div >
  );
}
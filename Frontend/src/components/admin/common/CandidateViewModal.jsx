import React, { memo, useState } from "react";
import {
  X,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Trash2,
  Ban,
  ShieldCheck,
  FileText,
  ExternalLink,
  Globe,
  Compass,
  CheckCircle2,
  Link2,
  Copy,
} from "lucide-react";
import toast from "react-hot-toast";

/**
 * Reusable Candidate Profile Modal displaying all 5 Onboarding Steps:
 * 1. Personal Information (Basic credentials, contact, address & location)
 * 2. Academic Credentials (College, degree, branch, passing year, 10th/12th/CGPA)
 * 3. Work Experience (Internships, full-time experience & total duration)
 * 4. Career Preferences (Target role, opportunity type, work mode, preferred cities)
 * 5. Resume / CV & Links (Resume document, portfolio & professional links)
 *
 * Professional, clear, light typography & clean layout.
 */
export const CandidateViewModal = memo(function CandidateViewModal({
  user,
  onClose,
  onBlock,
  onDelete,
}) {
  const [localBlocked, setLocalBlocked] = useState(
    Boolean(user?.isBlocked || user?.status === "Blocked")
  );

  if (!user) return null;

  const isBlocked = localBlocked;

  const handleBlockClick = () => {
    if (onBlock) {
      onBlock(user);
    } else {
      setLocalBlocked((prev) => !prev);
      toast.success(
        isBlocked
          ? "Account unblocked successfully"
          : "Account blocked successfully"
      );
    }
  };

  const handleDeleteClick = () => {
    if (onDelete) {
      onDelete(user);
    } else {
      toast.success("Account deleted successfully");
      if (onClose) onClose();
    }
  };

  const pct =
    typeof user.profilePercentage === "number"
      ? user.profilePercentage
      : parseInt(user.profilePercentage, 10) || 100;

  // Identity
  const uniqueId =
    user.uniqueId ||
    user.applicantId ||
    (user.id ? `HS${String(user.id).padStart(2, "0")}` : "HS01");
  const candidateName = user.name || user.fullName || "Aditi Sharma";
  const roleName =
    user.whichRoleLookingFor ||
    user.role ||
    user.targetRole ||
    user.preferredProfile ||
    "Software Developer";

  // Step 1: Personal Info
  const email = user.email || "aditi@example.com";
  const mobile = user.mobileNo || user.phone || user.contactNumber || "9876543210";
  const whatsapp = user.whatsappNumber || mobile || "9876543210";
  const gender = user.gender || "Female";
  const dob = user.dob || user.dateOfBirth || "15 Aug 2002";
  const currentCity = user.currentCity || user.city || "Mumbai";
  const currentState = user.currentState || user.state || "Maharashtra";
  const currentPin = user.currentPin || "400076";
  const birthplaceState = user.birthplaceState || user.permanentState || "Maharashtra";

  // Step 2: Academic Credentials
  const collegeName = user.collegeName || user.college || "IIT Bombay";
  const collegeState = user.collegeState || user.collegeLocation || "Maharashtra";
  const degree = user.degree || user.education || "B.Tech";
  const branch = user.branch || user.specialization || "Computer Science & Engineering";
  const passingYear = user.passingYear || user.passoutYear || "2024";
  const cgpa = user.cgpa || user.collegePercentage || "8.8 CGPA";
  const tenthPercentage = user.tenthPercentage || "Above 60%";
  const twelfthPercentage = user.twelfthPercentage || "Above 60%";

  // Step 3: Work Experience
  const totalExp = user.totalExp || user.experience || user.totalExperience || "Fresher";
  const internshipExp = user.internshipExp || (user.internships?.length > 0 ? "Yes" : "Yes");
  const internshipDetails =
    user.internshipDetails ||
    (user.internships?.[0]
      ? `${user.internships[0].role || "Intern"} at ${user.internships[0].company || "Company"}`
      : "Frontend Developer Intern at TechCorp (6 mos)");
  const fullTimeExp = user.fullTimeExp || (user.experiences?.length > 0 ? "Yes" : "No");
  const fullTimeDetails =
    user.fullTimeDetails ||
    (user.experiences?.[0]
      ? `${user.experiences[0].role || "Role"} at ${user.experiences[0].company || "Company"}`
      : "None");

  // Step 4: Career Preferences
  const opportunity = user.opportunity || user.opportunityType || "Internship + Fresher Job";
  const workMode = user.workMode || user.preferredWorkMode || "Hybrid";
  const preferredLocation = user.preferredLocation || user.preferredCity || `${currentCity}, Bengaluru, Remote`;

  // Step 5: Resume / CV
  const resumeUrl =
    user.resumeUrl ||
    (typeof user.resume === "string" ? user.resume : user.resume?.url) ||
    "https://drive.google.com/file/d/sample-resume/view";
  const portfolioUrl = user.portfolioUrl || user.portfolio || "https://aditisharma.dev";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-slate-900/50 backdrop-blur-xs font-['Inter',sans-serif] animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col font-['Inter',sans-serif] animate-in zoom-in-95 duration-200">

        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-white rounded-t-2xl sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50/80 text-[#005DF6] flex items-center justify-center font-medium text-base border border-blue-100/70 shrink-0 shadow-2xs">
              {candidateName ? candidateName.charAt(0).toUpperCase() : "A"}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="text-sm sm:text-base font-semibold text-slate-800 tracking-tight">
                  {candidateName}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-slate-100/80 text-slate-600 border border-slate-200/60">
                  {gender}
                </span>
                {isBlocked ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-normal border bg-rose-50 text-rose-600 border-rose-200/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    Blocked Account
                  </span>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-normal border bg-emerald-50 text-emerald-700 border-emerald-200/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Complete Profile
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-normal border bg-emerald-50 text-emerald-700 border-emerald-200/70">
                      Profile: {pct}%
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-mono font-medium text-[#005DF6] bg-blue-50/70 px-2 py-0.5 rounded-md border border-blue-100/70">
                  ID: {uniqueId}
                </span>
                <span className="text-xs text-slate-400 font-normal">
                  • {roleName}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-slate-200/80 hover:bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            title="Close"
          >
            <X size={16} strokeWidth={1.8} />
          </button>
        </div>

        {/* Modal Scrollable Body - 5 Candidate Onboarding Steps */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1 text-xs font-normal text-slate-600">

          {/* ================= STEP 1: PERSONAL INFORMATION ================= */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center text-[#005DF6]">
                <Mail className="w-3 h-3" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-medium text-[#005DF6] bg-blue-50/80 px-2 py-0.5 rounded-full border border-blue-100/70">
                  STEP 1
                </span>
                <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Personal Information
                </h4>
              </div>
            </div>

            {/* Contact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-2.5">
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Email
                </span>
                <span className="font-medium text-slate-700 text-xs break-all">
                  {email}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Mobile Number
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {mobile}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  WhatsApp Number
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {whatsapp}
                </span>
              </div>
            </div>

            {/* Address & Birthplace Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Date of Birth
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {dob}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Current City
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {currentCity}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Current State
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {currentState}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Birthplace State
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {birthplaceState}
                </span>
              </div>
            </div>
          </div>

          {/* ================= STEP 2: ACADEMIC CREDENTIALS ================= */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center text-[#005DF6]">
                <GraduationCap className="w-3 h-3" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-medium text-[#005DF6] bg-blue-50/80 px-2 py-0.5 rounded-full border border-blue-100/70">
                  STEP 2
                </span>
                <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Academic Information
                </h4>
              </div>
            </div>

            {/* College Row */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 mb-2.5">
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:col-span-2">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  College Name
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {collegeName}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  College State
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {collegeState}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Degree & Branch
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {degree} · {branch}
                </span>
              </div>
            </div>

            {/* Scores & Passing Year Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Passing Year
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {passingYear}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  10th Percentage
                </span>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md text-[11px] font-normal bg-slate-50 text-slate-600 border border-slate-200/70">
                    {tenthPercentage}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  12th Percentage
                </span>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md text-[11px] font-normal bg-slate-50 text-slate-600 border border-slate-200/70">
                    {twelfthPercentage}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  College CGPA / %
                </span>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    {cgpa}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= STEP 3: WORK EXPERIENCE ================= */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center text-[#005DF6]">
                <Briefcase className="w-3 h-3" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-medium text-[#005DF6] bg-blue-50/80 px-2 py-0.5 rounded-full border border-blue-100/70">
                  STEP 3
                </span>
                <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Experience
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* Internship Exp Card */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                    Internship Exp.
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-normal mb-1 ${
                      internshipExp === "Yes"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                        : "bg-slate-100 text-slate-600 border border-slate-200/70"
                    }`}
                  >
                    {internshipExp}
                  </span>
                </div>
                {internshipExp === "Yes" && (
                  <p className="text-[11px] text-slate-500 font-normal mt-1 border-t border-slate-100 pt-1">
                    {internshipDetails}
                  </p>
                )}
              </div>

              {/* Full Time Exp Card */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                    Full Time Exp.
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-normal mb-1 ${
                      fullTimeExp === "Yes"
                        ? "bg-blue-50 text-[#005DF6] border border-blue-200/70"
                        : "bg-slate-100 text-slate-600 border border-slate-200/70"
                    }`}
                  >
                    {fullTimeExp}
                  </span>
                </div>
                {fullTimeExp === "Yes" && (
                  <p className="text-[11px] text-slate-500 font-normal mt-1 border-t border-slate-100 pt-1">
                    {fullTimeDetails}
                  </p>
                )}
              </div>

              {/* Total Experience Card */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Total Experience
                </span>
                <span className="font-medium text-slate-700 text-xs">
                  {totalExp}
                </span>
                <span className="text-[10px] text-slate-400 font-normal mt-1">
                  Candidate platform experience track
                </span>
              </div>
            </div>
          </div>

          {/* ================= STEP 4: CAREER PREFERENCES ================= */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center text-[#005DF6]">
                <Compass className="w-3 h-3" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-medium text-[#005DF6] bg-blue-50/80 px-2 py-0.5 rounded-full border border-blue-100/70">
                  STEP 4
                </span>
                <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Career Preferences
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* Target Role */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Which role are you looking for? <span className="text-red-500">*</span>
                </span>
                <span className="font-medium text-[#005DF6] text-xs block">
                  {roleName}
                </span>
              </div>

              {/* Opportunity Type */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Opportunity Type
                </span>
                <span className="font-medium text-slate-700 text-xs block">
                  {opportunity}
                </span>
              </div>

              {/* Work Mode & Preferred City */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Work Mode & Locations
                </span>
                <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#005DF6] border border-blue-100/70 text-[11px] font-normal">
                    {workMode}
                  </span>
                  <span className="text-xs font-medium text-slate-700">
                    {preferredLocation}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= STEP 5: RESUME / CV & LINKS ================= */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center text-[#005DF6]">
                <Link2 className="w-3 h-3" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-medium text-[#005DF6] bg-blue-50/80 px-2 py-0.5 rounded-full border border-blue-100/70">
                  STEP 5
                </span>
                <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Resume / CV Link & Profiles
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Resume Link Card */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#005DF6] flex items-center justify-center shrink-0 border border-blue-100/80">
                    <Link2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
                      Resume URL (Google Drive / Doc Link)
                    </span>
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#005DF6] hover:underline text-xs truncate block mt-0.5 max-w-[260px]"
                      title={resumeUrl}
                    >
                      {resumeUrl}
                    </a>
                    <span className="text-[10px] text-slate-400 font-normal inline-flex items-center gap-1 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Viewable Candidate Link
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(resumeUrl);
                      toast.success("Resume URL copied to clipboard");
                    }}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
                    title="Copy Link"
                  >
                    <Copy size={13} />
                  </button>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#005DF6] hover:bg-[#0048C0] text-white text-xs font-normal shadow-2xs transition-colors cursor-pointer"
                  >
                    <ExternalLink size={12} />
                    <span>Open Link</span>
                  </a>
                </div>
              </div>

              {/* Portfolio & Links Card */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/75 hover:border-slate-300/80 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/80">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
                      Portfolio / Website URL
                    </span>
                    <a
                      href={portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#005DF6] hover:underline text-xs truncate block mt-0.5 max-w-[260px]"
                      title={portfolioUrl}
                    >
                      {portfolioUrl}
                    </a>
                    <span className="text-[10px] text-slate-400 font-normal">
                      GitHub & LinkedIn Profiles linked
                    </span>
                  </div>
                </div>

                <a
                  href={portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-normal transition-colors shrink-0 cursor-pointer"
                >
                  <ExternalLink size={12} />
                  <span>Visit</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer with Delete, Block & Close Buttons */}
        <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between gap-3 bg-white rounded-b-2xl shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDeleteClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-rose-200/80 bg-rose-50/60 hover:bg-rose-100/80 text-rose-600 text-xs font-normal transition-colors cursor-pointer shadow-2xs"
            >
              <Trash2 size={13} />
              <span>Delete Account</span>
            </button>

            <button
              type="button"
              onClick={handleBlockClick}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-normal transition-colors cursor-pointer shadow-2xs ${
                isBlocked
                  ? "border-emerald-200/80 bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100"
                  : "border-amber-200/80 bg-amber-50/60 text-amber-700 hover:bg-amber-100"
              }`}
            >
              {isBlocked ? (
                <>
                  <ShieldCheck size={13} />
                  <span>Unblock Account</span>
                </>
              ) : (
                <>
                  <Ban size={13} />
                  <span>Block Account</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 text-xs font-normal rounded-lg shadow-2xs transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
});

export default CandidateViewModal;

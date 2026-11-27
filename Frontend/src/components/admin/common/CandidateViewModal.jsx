import { memo, useState } from "react";
import { X, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";

// Helper to generate initials from full name
function getInitials(name) {
  if (!name) return "AS";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Clean Single Info Tile
 */
function InfoTile({ label, value, subtext = null, isLink = false, linkHref = "#" }) {
  const isAccountStatus = label === "Account Status";
  const isBlockedStatus = isAccountStatus && String(value || "").toLowerCase().includes("block");

  return (
    <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs flex flex-col justify-center">
      <span className="text-[11px] font-medium text-slate-400 block mb-1">
        {label}
      </span>
      {isLink ? (
        <a
          href={linkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-[#0A58D0] hover:underline truncate block"
        >
          {value || "N/A"}
        </a>
      ) : isAccountStatus ? (
        <div className="inline-flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${isBlockedStatus ? "bg-rose-500" : "bg-emerald-500"
              }`}
          />
          <span
            className={`text-xs font-semibold ${isBlockedStatus ? "text-rose-600" : "text-emerald-700"
              }`}
          >
            {value || "N/A"}
          </span>
        </div>
      ) : (
        <span className="text-xs font-semibold text-slate-800 truncate block">
          {value || "N/A"}
        </span>
      )}
      {subtext && (
        <span className="text-[10px] text-slate-400 mt-0.5 block">{subtext}</span>
      )}
    </div>
  );
}

/**
 * Modal to Edit Candidate Profile
 */
function EditCandidateModal({ isOpen, onClose, candidate, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    gender: "Female",
    dob: "12 May 2002",
    passingYear: "2024",
    currentState: "Maharashtra",
    currentCity: "Mumbai",
    birthplaceState: "Maharashtra",
    collegeState: "Maharashtra",
    collegeName: "IIT Bombay",
    degree: "B.Tech",
    tenthPercentage: "Above 60%",
    twelfthPercentage: "Above 60%",
    internshipExp: "Yes",
    fullTimeExp: "No",
    totalExp: "0-1 yrs",
    whichRoleLookingFor: "Software Developer",
    openToWork: "Yes",
    opportunities: "Internship + Fresher",
    address: "Mumbai, Maharashtra",
    status: "Active",
    profilePercentage: 85,
  });

  const [prevCandidateSyncKey, setPrevCandidateSyncKey] = useState(null);
  const candidateSyncKey = isOpen && candidate ? candidate : null;
  if (candidateSyncKey && candidateSyncKey !== prevCandidateSyncKey) {
    setPrevCandidateSyncKey(candidateSyncKey);
    setFormData({
      name: candidate.name || candidate.fullName || "Aditi Sharma",
      email: candidate.email || "aditi@example.com",
      mobileNo: candidate.mobileNo || candidate.phone || "9876543210",
      gender: candidate.gender || "Female",
      dob: candidate.dob || candidate.dateOfBirth || "12 May 2002",
      passingYear: String(candidate.passingYear || "2027"),
      currentState: candidate.currentState || "Madhya Pradesh",
      currentCity: candidate.currentCity || "Bhopal",
      birthplaceState: candidate.birthplaceState || "Madhya Pradesh",
      collegeState: candidate.collegeState || "Madhya Pradesh",
      collegeName: candidate.collegeName || "ABC Institute of Technology",
      degree: candidate.degree || "B.Tech - Computer Science",
      tenthPercentage: candidate.tenthPercentage || "Above 60%",
      twelfthPercentage: candidate.twelfthPercentage || "Above 60%",
      internshipExp: candidate.internshipExp || "Yes",
      fullTimeExp: candidate.fullTimeExp || "No",
      totalExp: candidate.totalExp || "Fresher",
      whichRoleLookingFor:
        candidate.whichRoleLookingFor ||
        candidate.role ||
        candidate.preferredProfile ||
        "Software Developer",
      openToWork:
        String(candidate.openToWork || "").toLowerCase().includes("no")
          ? "No"
          : "Yes",
      opportunities:
        candidate.opportunities ||
        candidate.opportunity ||
        "Internship",
      address:
        candidate.address ||
        `${candidate.currentCity || "Bhopal"}, ${candidate.currentState || "Madhya Pradesh"}`,
      status: candidate.status || "Active",
      profilePercentage:
        typeof candidate.profilePercentage === "number"
          ? candidate.profilePercentage
          : parseInt(candidate.profilePercentage, 10) || 85,
    });
  }

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    toast.success("Candidate profile updated successfully");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs font-['Inter',sans-serif]">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Edit Candidate Profile
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email ID
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Current City
              </label>
              <input
                type="text"
                name="currentCity"
                value={formData.currentCity}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Current State
              </label>
              <input
                type="text"
                name="currentState"
                value={formData.currentState}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                College / Institute Name
              </label>
              <input
                type="text"
                name="collegeName"
                value={formData.collegeName}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Education / Degree
              </label>
              <input
                type="text"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Passing Year
              </label>
              <input
                type="text"
                name="passingYear"
                value={formData.passingYear}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Looking For Role
              </label>
              <input
                type="text"
                name="whichRoleLookingFor"
                value={formData.whichRoleLookingFor}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Opportunities
              </label>
              <select
                name="opportunities"
                value={formData.opportunities}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              >
                <option value="Internship">Internship</option>
                <option value="Fresher Job">Fresher Job</option>
                <option value="Internship + Fresher">Internship + Fresher</option>
                <option value="Experienced Job">Experienced Job</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Open to Work
              </label>
              <select
                name="openToWork"
                value={formData.openToWork}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#0A58D0] text-xs font-semibold text-white hover:bg-blue-700 shadow-2xs"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const TABS = [
  "Overview",
  "Personal Details",
  "Education Details",
  "Work Experience & Resume",
  "Career Preferences",
  "Applications",
  "Payment History",
  "Program Enrollments",
  "Paid Services & Activities",
];

/**
 * Main CandidateViewModal Component (Pixel-perfect replica of Image 8)
 */
export const CandidateViewModal = memo(function CandidateViewModal({
  user,
  onClose,
  onBlock,
  onDelete,
  onUpdateUser,
}) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [prevUserRef, setPrevUserRef] = useState(user);
  const [candidateData, setCandidateData] = useState(() => user || {});
  const [localBlocked, setLocalBlocked] = useState(
    Boolean(user?.isBlocked || user?.status === "Blocked")
  );

  if (user && user !== prevUserRef) {
    setPrevUserRef(user);
    setCandidateData(user);
    setLocalBlocked(Boolean(user.isBlocked || user.status === "Blocked"));
  }

  if (!user) return null;

  const isBlocked = localBlocked;

  const handleBlockClick = () => {
    if (onBlock) {
      onBlock(candidateData);
    } else {
      const nextBlocked = !isBlocked;
      setLocalBlocked(nextBlocked);
      const updated = {
        ...candidateData,
        isBlocked: nextBlocked,
        status: nextBlocked ? "Blocked" : "Active",
      };
      setCandidateData(updated);
      if (onUpdateUser) {
        onUpdateUser(updated);
      }
      toast.success(
        nextBlocked
          ? "Account blocked successfully"
          : "Account unblocked successfully"
      );
    }
  };

  const handleSaveEdit = (updated) => {
    const merged = { ...candidateData, ...updated };
    setCandidateData(merged);
    if (onUpdateUser) {
      onUpdateUser(merged);
    }
  };

  const candidateName =
    candidateData.name || candidateData.fullName || "Candidate";
  const rawRefId =
    (candidateData.userId && typeof candidateData.userId === "object" ? candidateData.userId._id : candidateData.userId) ||
    candidateData.candidateId ||
    candidateData._id ||
    candidateData.id;
  const uniqueId =
    (candidateData.uniqueId && candidateData.uniqueId !== "N/A" ? candidateData.uniqueId : null) ||
    candidateData.applicantId ||
    (rawRefId ? `HS${String(rawRefId).slice(-6).toUpperCase()}` : "N/A");

  const email = candidateData.email || "N/A";
  const mobile =
    candidateData.mobileNo || candidateData.phone || "N/A";
  const city = candidateData.currentCity || "N/A";
  const state = candidateData.currentState || "N/A";
  const college = candidateData.collegeName || "N/A";
  const education =
    candidateData.degree || "N/A";
  const lookingFor =
    candidateData.opportunities ||
    candidateData.opportunity ||
    "N/A";
  const preferredRole =
    candidateData.whichRoleLookingFor ||
    candidateData.role ||
    candidateData.preferredProfile ||
    "N/A";
  const workMode = candidateData.workMode || candidateData.preferredWorkMode || "N/A";
  const passingYear = String(candidateData.passingYear || "N/A");
  const accountCreated =
    candidateData.createdAt || candidateData.createdDate || "N/A";
  const lastLogin =
    candidateData.lastLogin || candidateData.lastActive || "Never";
  const rawCompletion =
    candidateData.profileCompletionPercentage ?? candidateData.profilePercentage;
  const parsedCompletion = Number(rawCompletion);
  const profileCompletion = Number.isFinite(parsedCompletion)
    ? Math.min(100, Math.max(0, Math.round(parsedCompletion)))
    : candidateData.profileCompleted === true
      ? 100
      : 0;
  const hasFullTime = String(candidateData.fullTimeExp || "").toLowerCase() === "yes";
  const hasInternship = String(candidateData.internshipExp || "").toLowerCase() === "yes";
  const candidateType = hasFullTime ? "Experienced" : hasInternship ? "Internship Exp." : "Fresher";
  const candidateTypeSubtext = hasFullTime
    ? "Has full-time experience"
    : hasInternship
      ? "Has internship experience"
      : "No full-time experience listed";
  const isOpenToWork =
    String(candidateData.openToWork || "").trim().toLowerCase() !== "no" &&
    String(candidateData.openToWork || "").trim().toLowerCase() !== "false";

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs font-['Inter',sans-serif] animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 w-full max-w-6xl max-h-[92vh] overflow-hidden flex flex-col font-['Inter',sans-serif] animate-in zoom-in-95 duration-200">

          {/* ================= MODAL TOP HEADER ================= */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white shrink-0">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Candidate Profile Details
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Close"
            >
              <X size={18} />
            </button>
          </div>

          {/* ================= MODAL SCROLLABLE BODY ================= */}
          <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5 text-xs text-slate-600 bg-[#FAFBFD]/40">

            {/* TOP CARD: PROFILE HERO & QUICK DETAILS (Exact Match to Screenshot 8) */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-5">
              {/* Top Row: Avatar + Name + Badges | Action Buttons */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  {/* Initials Avatar */}
                  <div className="w-14 h-14 rounded-full bg-blue-100/80 text-blue-700 font-bold text-base flex items-center justify-center shrink-0 border border-blue-200/60 shadow-2xs">
                    {getInitials(candidateName)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {candidateName}
                    </h3>
                    <p className="text-xs text-slate-500 font-normal mt-1">
                      Unique ID: <span className="font-mono font-medium text-slate-700">{uniqueId}</span> · Candidate · {city}, {state}
                    </p>
                    <p className="text-xs text-slate-400 font-normal mt-0.5">
                      Account created: {accountCreated} · Last login: {lastLogin}
                    </p>

                    {/* Status Badges */}
                    <div className="flex items-center gap-2 mt-2.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${isBlocked
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                          }`}
                      >
                        {isBlocked ? "Blocked Account" : "Active Account"}
                      </span>
                      {isOpenToWork && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                          Open to Work
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Top Right Action Buttons: Print | Edit Profile | Block Account */}
                <div className="flex items-center gap-2.5 flex-wrap self-start">
                  <button
                    type="button"
                    onClick={() => onDelete?.(candidateData)}
                    className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(true)}
                    className="px-4 py-2 bg-[#0A58D0] hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-2xs transition-all active:scale-95 cursor-pointer inline-flex items-center gap-1.5"
                  >
                    Edit Profile
                  </button>
                  <button
                    type="button"
                    onClick={handleBlockClick}
                    className={`px-4 py-2 border text-xs font-semibold rounded-xl shadow-2xs transition-colors cursor-pointer inline-flex items-center gap-1.5 ${isBlocked
                      ? "bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-700"
                      : "bg-white hover:bg-rose-50 border-rose-200 text-rose-600"
                      }`}
                  >
                    {isBlocked ? "Unblock Account" : "Block Account"}
                  </button>
                </div>
              </div>

              {/* 4-Column Grid: Contact & Preferences */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    EMAIL ADDRESS
                  </span>
                  <span className="text-xs font-semibold text-slate-800 break-all block">
                    {email}
                  </span>
                </div>

                <div>
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    MOBILE NUMBER
                  </span>
                  <span className="text-xs font-semibold text-slate-800 font-mono block">
                    {mobile}
                  </span>
                </div>

                <div>
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    COLLEGE / INSTITUTE
                  </span>
                  <span className="text-xs font-semibold text-slate-800 truncate block" title={college}>
                    {college}
                  </span>
                </div>

                <div>
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    EDUCATION
                  </span>
                  <span className="text-xs font-semibold text-slate-800 truncate block" title={education}>
                    {education}
                  </span>
                </div>

                <div>
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    LOOKING FOR
                  </span>
                  <span className="text-xs font-semibold text-slate-900 block">
                    {lookingFor}
                  </span>
                  <span className="text-[10px] text-slate-400">Opportunity preference</span>
                </div>

                <div>
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    PREFERRED ROLE
                  </span>
                  <span className="text-xs font-semibold text-slate-900 block">
                    {preferredRole}
                  </span>
                  <span className="text-[10px] text-slate-400">Desired job role</span>
                </div>

                <div>
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    WORK MODE
                  </span>
                  <span className="text-xs font-semibold text-slate-900 block">
                    {workMode}
                  </span>
                  <span className="text-[10px] text-slate-400">Preferred arrangement</span>
                </div>

                <div>
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    PASSING YEAR
                  </span>
                  <span className="text-xs font-semibold text-slate-900 block">
                    {passingYear}
                  </span>
                  <span className="text-[10px] text-slate-400">Fresher candidate</span>
                </div>
              </div>
            </div>

            {/* 4 KPI CARDS: Profile Completion | Candidate Type | Account Created | Last Login */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  PROFILE COMPLETION
                </span>
                <span className="text-sm font-bold text-slate-900 block">
                  {profileCompletion}%
                </span>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-2.5">
                  <div
                    className="h-full bg-[#0A58D0] rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.max(0, profileCompletion))}%` }}
                  />
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  CANDIDATE TYPE
                </span>
                <span className="text-sm font-bold text-slate-900 block">
                  {candidateType}
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  {candidateTypeSubtext}
                </span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  ACCOUNT CREATED
                </span>
                <span className="text-sm font-bold text-slate-900 block">
                  {accountCreated}
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Registration date
                </span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  LAST LOGIN
                </span>
                <span className="text-sm font-bold text-slate-900 block">
                  {lastLogin}
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Most recent activity
                </span>
              </div>
            </div>

            {/* SPLIT SECTION: VERTICAL TABS NAV (LEFT) & CONTENT (RIGHT) */}
            <div className="flex flex-col md:flex-row gap-5 items-start">

              {/* LEFT NAVIGATION TABS (Matches Image 8 Left Sidebar) */}
              <div className="w-full md:w-56 shrink-0 bg-white rounded-xl border border-slate-200/80 p-2 shadow-2xs space-y-1">
                {TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer block ${isActive
                        ? "bg-blue-50/80 text-[#0A58D0] font-bold"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                        }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* RIGHT CONTENT PANEL */}
              <div className="flex-1 w-full space-y-4">

                {/* 1. OVERVIEW TAB */}
                {activeTab === "Overview" && (
                  <div className="space-y-4">
                    {/* Candidate Overview Card */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Candidate Overview
                        </h4>
                        <p className="text-xs text-slate-400 font-normal mt-0.5">
                          Important candidate information and account summary.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Full Name
                          </span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {candidateName}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Unique ID
                          </span>
                          <span className="text-xs font-bold text-slate-900 font-mono block">
                            {uniqueId}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Account Status
                          </span>
                          <span className="inline-flex items-center text-xs font-bold text-emerald-700">
                            {isBlocked ? "Blocked" : "Active"}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Looking For
                          </span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {lookingFor}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Preferred Role
                          </span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {preferredRole}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Work Mode
                          </span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {workMode}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Open to Work
                          </span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {isOpenToWork ? "Yes" : "No"}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            College
                          </span>
                          <span className="text-xs font-bold text-slate-900 truncate block" title={college}>
                            {college}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Passing Year
                          </span>
                          <span className="text-xs font-bold text-slate-900 block">
                            {passingYear}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Platform Activity Summary Card */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Platform Activity Summary
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Paid Job Services
                          </span>
                          <span className="text-xl font-bold text-slate-900 block">
                            1
                          </span>
                          <span className="text-[11px] text-slate-400 mt-0.5 block">
                            Managed Hiring
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Program Enrollments
                          </span>
                          <span className="text-xl font-bold text-slate-900 block">
                            2
                          </span>
                          <span className="text-[11px] text-slate-400 mt-0.5 block">
                            Career + Internship
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Total Paid Amount
                          </span>
                          <span className="text-xl font-bold text-slate-900 block">
                            ₹11,298
                          </span>
                          <span className="text-[11px] text-slate-400 mt-0.5 block">
                            Successful payments
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-medium text-slate-400 block mb-0.5">
                            Account Created
                          </span>
                          <span className="text-sm font-bold text-slate-900 block mt-1">
                            {accountCreated}
                          </span>
                          <span className="text-[11px] text-slate-400 mt-0.5 block">
                            Registration date
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. PERSONAL DETAILS TAB */}
                {activeTab === "Personal Details" && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">
                      Personal & Contact Details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <InfoTile label="Full Name" value={candidateName} />
                      <InfoTile label="Date of Birth" value={candidateData.dob || "12 May 2002"} />
                      <InfoTile label="Gender" value={candidateData.gender || "Female"} />
                      <InfoTile label="Email ID" value={email} />
                      <InfoTile label="Mobile Number" value={mobile} />
                      <InfoTile label="Current City" value={city} />
                      <InfoTile label="Current State" value={state} />
                      <InfoTile label="Birthplace State" value={candidateData.birthplaceState || state} />
                      <InfoTile label="Full Address" value={candidateData.address || `${city}, ${state}`} />
                    </div>
                  </div>
                )}

                {/* 3. EDUCATION DETAILS TAB */}
                {activeTab === "Education Details" && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">
                      Education Background
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <InfoTile label="College / Institute" value={college} />
                      <InfoTile label="Degree & Branch" value={education} />
                      <InfoTile label="Passing Year" value={passingYear} />
                      <InfoTile label="10th Percentage" value={candidateData.tenthPercentage || "Above 60%"} />
                      <InfoTile label="12th Percentage" value={candidateData.twelfthPercentage || "Above 60%"} />
                      <InfoTile label="College State" value={candidateData.collegeState || state} />
                    </div>
                  </div>
                )}

                {/* 4. WORK EXPERIENCE & RESUME TAB */}
                {activeTab === "Work Experience & Resume" && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">
                      Work Experience & Attached Resume
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <InfoTile label="Internship Experience" value={candidateData.internshipExp || "Yes"} />
                      <InfoTile label="Full-Time Experience" value={candidateData.fullTimeExp || "No"} />
                      <InfoTile label="Total Experience" value={candidateData.totalExp || "Fresher"} />
                    </div>

                    <div className="p-4 bg-slate-50/60 rounded-xl border border-slate-200/70 flex items-center justify-between gap-4 mt-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                          PDF
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800">
                            {candidateData.resumeName || `${candidateName.replace(/\s+/g, "_")}_Resume.pdf`}
                          </p>
                          <p className="text-[11px] text-slate-400">Attached Candidate Resume</p>
                        </div>
                      </div>
                      <a
                        href={candidateData.resumeUrl || "https://drive.google.com/file/d/sample-resume/view"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 bg-[#0A58D0] hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-2xs transition-all inline-flex items-center gap-1.5"
                      >
                        <ExternalLink size={13} />
                        <span>View Resume</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* 5. CAREER PREFERENCES TAB */}
                {activeTab === "Career Preferences" && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">
                      Hiring & Placement Preferences
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <InfoTile label="Looking For" value={lookingFor} />
                      <InfoTile label="Preferred Role" value={preferredRole} />
                      <InfoTile label="Preferred Work Mode" value={workMode} />
                      <InfoTile label="Current City" value={city} />
                      <InfoTile label="Open to Work" value={isOpenToWork ? "Yes, I'm open" : "Not now"} />
                      <InfoTile label="Availability" value="Immediate" />
                    </div>
                  </div>
                )}

                {/* 6. APPLICATIONS TAB */}
                {activeTab === "Applications" && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">
                      Job & Internship Applications
                    </h4>
                    <div className="overflow-x-auto border border-slate-200/80 rounded-xl">
                      <table className="w-full text-left text-xs min-w-[680px]">
                        <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          <tr>
                            <th className="px-4 py-3">APPLICATION ID</th>
                            <th className="px-4 py-3">ROLE</th>
                            <th className="px-4 py-3">COMPANY</th>
                            <th className="px-4 py-3">CHANNEL</th>
                            <th className="px-4 py-3">APPLIED ON</th>
                            <th className="px-4 py-3">STATUS</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            {
                              id: "APP-2026-00412",
                              role: "Software Developer Intern",
                              company: "Amazon",
                              channel: "Managed Hiring",
                              date: "28 Oct 2026",
                              status: "Interview Scheduled",
                            },
                            {
                              id: "APP-2026-00376",
                              role: "Frontend Developer",
                              company: "Microsoft",
                              channel: "Direct Application",
                              date: "18 Oct 2026",
                              status: "Under Review",
                            },
                            {
                              id: "APP-2026-00295",
                              role: "Junior Software Engineer",
                              company: "Google",
                              channel: "Premium Opportunity",
                              date: "02 Oct 2026",
                              status: "Applied",
                            },
                          ].map((row) => (
                            <tr key={row.id} className="hover:bg-slate-50/60">
                              <td className="px-4 py-3 font-mono font-medium text-slate-800">{row.id}</td>
                              <td className="px-4 py-3 font-medium text-slate-800">{row.role}</td>
                              <td className="px-4 py-3 text-slate-700">{row.company}</td>
                              <td className="px-4 py-3 text-slate-600">{row.channel}</td>
                              <td className="px-4 py-3 text-slate-600">{row.date}</td>
                              <td className="px-4 py-3">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                                  {row.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 7. PAYMENT HISTORY TAB */}
                {activeTab === "Payment History" && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">
                      Payment History & Transactions
                    </h4>
                    <div className="overflow-x-auto border border-slate-200/80 rounded-xl">
                      <table className="w-full text-left text-xs min-w-[600px]">
                        <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          <tr>
                            <th className="px-4 py-3">TRANSACTION ID</th>
                            <th className="px-4 py-3">SERVICE / PRODUCT</th>
                            <th className="px-4 py-3">AMOUNT</th>
                            <th className="px-4 py-3">STATUS</th>
                            <th className="px-4 py-3">DATE</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            {
                              id: "TXN-HS-90218",
                              type: "Managed Hiring Application",
                              amount: "₹299",
                              status: "Success",
                              date: "28 Oct 2026",
                            },
                            {
                              id: "TXN-HS-88731",
                              type: "Career Support — Annual",
                              amount: "₹999",
                              status: "Success",
                              date: "10 Sep 2026",
                            },
                            {
                              id: "TXN-HS-86109",
                              type: "Internship Program Enrollment",
                              amount: "₹10,000",
                              status: "Success",
                              date: "15 Aug 2026",
                            },
                          ].map((row) => (
                            <tr key={row.id} className="hover:bg-slate-50/60">
                              <td className="px-4 py-3 font-mono font-medium text-slate-800">{row.id}</td>
                              <td className="px-4 py-3 text-slate-700">{row.type}</td>
                              <td className="px-4 py-3 font-mono font-bold text-slate-900">{row.amount}</td>
                              <td className="px-4 py-3">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  {row.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-slate-600">{row.date}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 8. PROGRAM ENROLLMENTS TAB */}
                {activeTab === "Program Enrollments" && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">
                      Program Enrollments
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/30 space-y-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Active Enrollment
                        </span>
                        <h5 className="text-sm font-bold text-slate-900">Career Support Program</h5>
                        <p className="text-xs text-slate-500">Annual Plan · Valid till 09 Sep 2027</p>
                        <p className="text-xs font-mono font-semibold text-slate-700">Paid: ₹999</p>
                      </div>

                      <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/30 space-y-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          In Progress
                        </span>
                        <h5 className="text-sm font-bold text-slate-900">Internship Launchpad</h5>
                        <p className="text-xs text-slate-500">Industry project & mentorship tracks</p>
                        <p className="text-xs font-mono font-semibold text-slate-700">Paid: ₹10,000</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 9. PAID SERVICES & ACTIVITIES TAB */}
                {activeTab === "Paid Services & Activities" && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">
                      Paid Services & Platform Activities
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5 shadow-2xs">
                        <h5 className="text-xs font-bold text-slate-900">Managed Hiring Application</h5>
                        <p className="text-[11px] text-slate-500">Amazon Software Developer Intern</p>
                        <p className="text-xs font-semibold text-emerald-600">Fee: ₹299 (Paid)</p>
                      </div>
                      <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5 shadow-2xs">
                        <h5 className="text-xs font-bold text-slate-900">Resume Review & ATS Check</h5>
                        <p className="text-[11px] text-slate-500">Completed with 88% ATS Score</p>
                        <p className="text-xs font-semibold text-blue-600">Included in Program</p>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* EDIT MODAL */}
      <EditCandidateModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        candidate={candidateData}
        onSave={handleSaveEdit}
      />
    </>
  );
});

export default CandidateViewModal;

import React, { memo, useState, useEffect, useMemo } from "react";
import {
  X,
  Mail,
  Phone,
  Calendar,
  MapPin,
  GraduationCap,
  Briefcase,
  FileText,
  ExternalLink,
  ShieldCheck,
  Ban,
  Trash2,
  ChevronDown,
  CheckCircle2,
  Clock,
  Download,
  AlertCircle,
  Building,
} from "lucide-react";
import toast from "react-hot-toast";

// Helper to generate initials from full name
function getInitials(name) {
  if (!name) return "AS";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Single card tile for personal & education details
 */
function InfoTile({ label, value, isLink = false, linkHref = "#" }) {
  const isAccountStatus = label === "Account Status";
  const isBlockedStatus = isAccountStatus && String(value || "").toLowerCase().includes("block");

  return (
    <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs min-h-[66px] flex flex-col justify-center">
      <span className="text-[11px] font-normal text-slate-400 block mb-1">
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
            className={`w-2 h-2 rounded-full shrink-0 ${
              isBlockedStatus ? "bg-rose-500" : "bg-emerald-500"
            }`}
          />
          <span
            className={`text-xs font-semibold truncate ${
              isBlockedStatus ? "text-rose-600" : "text-emerald-700"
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
    </div>
  );
}

/**
 * Metric summary card tile for Platform Activity Summary
 */
function MetricTile({ label, value }) {
  return (
    <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all min-h-[92px] flex flex-col justify-between">
      <span className="text-[11px] font-normal text-slate-400 block mb-1">
        {label}
      </span>
      <span className="text-2xl font-bold text-slate-900 tracking-tight block">
        {value}
      </span>
    </div>
  );
}

/**
 * Modal to Edit Candidate Profile (matches Screenshot 2)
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
    profilePercentage: 100,
  });

  useEffect(() => {
    if (candidate) {
      setFormData({
        name: candidate.name || candidate.fullName || "Aditi Sharma",
        email: candidate.email || "aditi@example.com",
        mobileNo: candidate.mobileNo || candidate.phone || "9876543210",
        gender: candidate.gender || "Female",
        dob: candidate.dob || candidate.dateOfBirth || "12 May 2002",
        passingYear: String(candidate.passingYear || "2024"),
        currentState: candidate.currentState || "Maharashtra",
        currentCity: candidate.currentCity || "Mumbai",
        birthplaceState: candidate.birthplaceState || "Maharashtra",
        collegeState: candidate.collegeState || "Maharashtra",
        collegeName: candidate.collegeName || "IIT Bombay",
        degree: candidate.degree || "B.Tech",
        tenthPercentage: candidate.tenthPercentage || "Above 60%",
        twelfthPercentage: candidate.twelfthPercentage || "Above 60%",
        internshipExp: candidate.internshipExp || "Yes",
        fullTimeExp: candidate.fullTimeExp || "No",
        totalExp: candidate.totalExp || "0-1 yrs",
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
          "Internship + Fresher",
        address:
          candidate.address ||
          `${candidate.currentCity || "Mumbai"}, ${candidate.currentState || "Maharashtra"}`,
        status: candidate.status || "Active",
        profilePercentage:
          typeof candidate.profilePercentage === "number"
            ? candidate.profilePercentage
            : parseInt(candidate.profilePercentage, 10) || 100,
      });
    }
  }, [candidate, isOpen]);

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
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs font-['Inter',sans-serif] animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white shrink-0">
          <h3 className="text-base font-bold text-slate-900">
            Edit Candidate Profile
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium transition-colors cursor-pointer"
          >
            <X size={14} />
            <span>Close</span>
          </button>
        </div>

        {/* Scrollable Form Body - 2 Columns */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/10 transition-colors"
                required
              />
            </div>




            {/* Email ID */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Email ID
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/10 transition-colors"
                required
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Mobile Number
              </label>
              <input
                type="tel"
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/10 transition-colors"
                required
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Gender
              </label>
              <input
                type="text"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Date of Birth
              </label>
              <input
                type="text"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Passing Year */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Passing Year
              </label>
              <input
                type="text"
                name="passingYear"
                value={formData.passingYear}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Current State */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Current State
              </label>
              <input
                type="text"
                name="currentState"
                value={formData.currentState}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Current City */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Current City
              </label>
              <input
                type="text"
                name="currentCity"
                value={formData.currentCity}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Birthplace State */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Birthplace State
              </label>
              <input
                type="text"
                name="birthplaceState"
                value={formData.birthplaceState}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* College State */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                College State
              </label>
              <input
                type="text"
                name="collegeState"
                value={formData.collegeState}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* College Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                College Name
              </label>
              <input
                type="text"
                name="collegeName"
                value={formData.collegeName}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Degree */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Degree
              </label>
              <input
                type="text"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* 10th Percentage */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                10th Percentage
              </label>
              <input
                type="text"
                name="tenthPercentage"
                value={formData.tenthPercentage}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* 12th Percentage */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                12th Percentage
              </label>
              <input
                type="text"
                name="twelfthPercentage"
                value={formData.twelfthPercentage}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Internship Experience */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Internship Experience
              </label>
              <input
                type="text"
                name="internshipExp"
                value={formData.internshipExp}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Full-time Experience */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Full-time Experience
              </label>
              <input
                type="text"
                name="fullTimeExp"
                value={formData.fullTimeExp}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Total Experience */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Total Experience
              </label>
              <input
                type="text"
                name="totalExp"
                value={formData.totalExp}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Preferred Role */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Preferred Role
              </label>
              <input
                type="text"
                name="whichRoleLookingFor"
                value={formData.whichRoleLookingFor}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Open to Work (Dropdown) */}
            <div className="relative">
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Open to Work
              </label>
              <select
                name="openToWork"
                value={formData.openToWork}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] bg-white transition-colors cursor-pointer appearance-none pr-8"
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 bottom-3 pointer-events-none" />
            </div>

            {/* Looking For (Dropdown) */}
            <div className="relative">
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Looking For
              </label>
              <select
                name="opportunities"
                value={formData.opportunities}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] bg-white transition-colors cursor-pointer appearance-none pr-8"
              >
                <option value="Internship + Fresher">Internship + Fresher</option>
                <option value="internship">internship</option>
                <option value="internship+fresher job">internship+fresher job</option>
                <option value="fresher job">fresher job</option>
                <option value="exp job">exp job</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 bottom-3 pointer-events-none" />
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>

            {/* Account Status (Dropdown) */}
            <div className="relative">
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Account Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] bg-white transition-colors cursor-pointer appearance-none pr-8"
              >
                <option value="Active">Active</option>
                <option value="Complete Profile">Complete Profile</option>
                <option value="Incomplete Profile">Incomplete Profile</option>
                <option value="Blocked">Blocked</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 bottom-3 pointer-events-none" />
            </div>

            {/* Profile Completion (%) */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                Profile Completion (%)
              </label>
              <input
                type="number"
                name="profilePercentage"
                min="0"
                max="100"
                value={formData.profilePercentage}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#0A58D0] transition-colors"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#0A58D0] hover:bg-blue-700 text-white text-xs font-medium rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/**
 * Main CandidateViewModal Component (matches Screenshot 1)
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
  const [candidateData, setCandidateData] = useState(() => user || {});
  const [localBlocked, setLocalBlocked] = useState(
    Boolean(user?.isBlocked || user?.status === "Blocked")
  );

  useEffect(() => {
    if (user) {
      setCandidateData(user);
      setLocalBlocked(Boolean(user.isBlocked || user.status === "Blocked"));
    }
  }, [user]);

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

  const handleDeleteClick = () => {
    if (onDelete) {
      onDelete(candidateData);
    } else {
      toast.success("Account deleted successfully");
      if (onClose) onClose();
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
    candidateData.name || candidateData.fullName || "Aditi Sharma";
  const uniqueId =
    candidateData.uniqueId ||
    candidateData.applicantId ||
    (candidateData.id ? `HRS${String(candidateData.id).padStart(5, "0")}` : "HRS00123");

  const email = candidateData.email || "aditi@example.com";
  const mobile =
    candidateData.mobileNo || candidateData.phone || "9876543210";

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-slate-900/50 backdrop-blur-xs font-['Inter',sans-serif] animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 w-full max-w-6xl max-h-[92vh] overflow-hidden flex flex-col font-['Inter',sans-serif] animate-in zoom-in-95 duration-200">
          {/* ================= MODAL HEADER (Matches Screenshot 1) ================= */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white shrink-0">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {candidateName} — Candidate Details
              </h2>
              <p className="text-xs text-slate-400 font-normal mt-0.5">
                Organized profile, preferences, and platform history
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium transition-colors cursor-pointer"
            >
              <X size={14} />
              <span>Close</span>
            </button>
          </div>

          {/* ================= TABS NAV BAR ================= */}
          <div className="px-6 border-b border-slate-200/80 bg-white shrink-0 flex items-center gap-6 overflow-x-auto select-none">
            {[
              "Overview",
              "Job Applications",
              "Payments",
              "Programs & Services",
            ].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`py-3 text-xs font-medium whitespace-nowrap transition-colors relative cursor-pointer ${activeTab === tab
                  ? "text-[#0A58D0] font-semibold border-b-2 border-[#0A58D0] -mb-px"
                  : "text-slate-500 hover:text-slate-800"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* ================= MODAL BODY ================= */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs text-slate-600">
            {activeTab === "Overview" && (
              <>
                {/* CANDIDATE HEADER CARD */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
                  {/* Top Row: User Avatar & Basic Info | Action Buttons */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-blue-50 text-[#0A58D0] font-bold text-lg flex items-center justify-center shrink-0 border border-blue-100 shadow-2xs">
                        {getInitials(candidateName)}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                          {candidateName}
                        </h3>
                        <p className="text-xs text-slate-500 font-normal mt-0.5">
                          {email} · {mobile}
                        </p>
                        <p className="text-xs text-slate-400 font-normal mt-0.5">
                          Unique ID: {uniqueId}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setIsEditModalOpen(true)}
                        className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium rounded-xl shadow-2xs transition-colors cursor-pointer"
                      >
                        Edit Profile
                      </button>
                      <button
                        type="button"
                        onClick={handleBlockClick}
                        className={`px-4 py-2 border text-xs font-medium rounded-xl shadow-2xs transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                          isBlocked
                            ? "bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-700"
                            : "bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-600"
                        }`}
                      >
                        {isBlocked ? (
                          <>
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Unblock Account</span>
                          </>
                        ) : (
                          <>
                            <Ban className="w-3.5 h-3.5" />
                            <span>Block Account</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteClick}
                        className="px-4 py-2 bg-rose-50/50 hover:bg-rose-100/70 border border-rose-200/80 text-rose-600 text-xs font-medium rounded-xl shadow-2xs transition-colors cursor-pointer"
                      >
                        Delete Account
                      </button>
                    </div>
                  </div>

                  {/* Highlights Grid: Open to Work | Looking For | Last Login */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100">
                    <InfoTile
                      label="Open to Work"
                      value={
                        String(candidateData.openToWork || "").toLowerCase().includes("no")
                          ? "No"
                          : "Yes"
                      }
                    />
                    <InfoTile
                      label="Looking For"
                      value={
                        candidateData.opportunities ||
                        candidateData.opportunity ||
                        "Internship + Fresher"
                      }
                    />
                    <InfoTile
                      label="Last Login"
                      value={
                        candidateData.lastLogin ||
                        candidateData.lastActive ||
                        "28 Oct 2026, 8:42 PM"
                      }
                    />
                  </div>
                </div>

                {/* 01 · PERSONAL & CONTACT DETAILS */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3">
                    01 · Personal & Contact Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <InfoTile label="Full Name" value={candidateName} />
                    <InfoTile
                      label="Date of Birth"
                      value={candidateData.dob || candidateData.dateOfBirth || "12 May 2002"}
                    />
                    <InfoTile
                      label="Gender"
                      value={candidateData.gender || "Female"}
                    />
                    <InfoTile label="Email ID" value={email} />
                    <InfoTile label="Mobile Number" value={mobile} />
                    <InfoTile
                      label="Account Status"
                      value={
                        isBlocked
                          ? "Blocked"
                          : candidateData.status || "Active"
                      }
                    />
                    <InfoTile
                      label="Current State"
                      value={candidateData.currentState || "Maharashtra"}
                    />
                    <InfoTile
                      label="Current City"
                      value={candidateData.currentCity || "Mumbai"}
                    />
                    <InfoTile
                      label="Birthplace State"
                      value={candidateData.birthplaceState || "Maharashtra"}
                    />
                    <InfoTile
                      label="Full Address"
                      value={
                        candidateData.address ||
                        `${candidateData.currentCity || "Mumbai"}, ${candidateData.currentState || "Maharashtra"}`
                      }
                    />
                    <InfoTile
                      label="Account Created"
                      value={
                        candidateData.createdAt ||
                        candidateData.createdDate ||
                        "12 Jan 2025"
                      }
                    />
                    <InfoTile
                      label="Profile Completion"
                      value={`${candidateData.profilePercentage || 100}%`}
                    />
                  </div>
                </div>

                {/* 02 · EDUCATION & WORK EXPERIENCE */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3">
                    02 · Education & Work Experience
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <InfoTile
                      label="College / University"
                      value={candidateData.collegeName || "IIT Bombay"}
                    />
                    <InfoTile
                      label="College State"
                      value={candidateData.collegeState || "Maharashtra"}
                    />
                    <InfoTile
                      label="Degree"
                      value={candidateData.degree || "B.Tech"}
                    />
                    <InfoTile
                      label="Passing Year"
                      value={String(candidateData.passingYear || "2024")}
                    />
                    <InfoTile
                      label="10th Percentage"
                      value={candidateData.tenthPercentage || "Above 60%"}
                    />
                    <InfoTile
                      label="12th Percentage"
                      value={candidateData.twelfthPercentage || "Above 60%"}
                    />
                    <InfoTile
                      label="Internship Experience"
                      value={candidateData.internshipExp || "Yes"}
                    />
                    <InfoTile
                      label="Full-time Experience"
                      value={candidateData.fullTimeExp || "No"}
                    />
                    <InfoTile
                      label="Total Experience"
                      value={candidateData.totalExp || "0-1 yrs"}
                    />
                    <InfoTile
                      label="Preferred Role"
                      value={
                        candidateData.whichRoleLookingFor ||
                        candidateData.role ||
                        "Software Developer"
                      }
                    />

                    {/* Resume Card with Link (spans 2 cols to balance row) */}
                    <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs min-h-[66px] flex flex-col justify-center sm:col-span-2">
                      <span className="text-[11px] font-normal text-slate-400 block mb-1">
                        Resume
                      </span>
                      <a
                        href={
                          candidateData.resumeUrl ||
                          "https://drive.google.com/file/d/sample-resume/view"
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-slate-800 hover:text-[#0A58D0] underline truncate block"
                        title="Open Candidate Resume"
                      >
                        {candidateData.resumeName ||
                          `${candidateName.replace(/\s+/g, "_")}_Resume.pdf`}
                      </a>
                    </div>
                  </div>
                </div>

                {/* 03 · PLATFORM ACTIVITY SUMMARY */}
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3">
                    03 · Platform Activity Summary
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    <MetricTile
                      label="Free Jobs Applied"
                      value={candidateData.freeJobsCount ?? 12}
                    />
                    <MetricTile
                      label="Premium Jobs Applied"
                      value={candidateData.premiumJobsCount ?? 10}
                    />
                    <MetricTile
                      label="Corporate Launchpad"
                      value={candidateData.corporateLaunchpadCount ?? 0}
                    />
                    <MetricTile
                      label="Internship Program"
                      value={candidateData.internshipProgramCount ?? 0}
                    />
                    <MetricTile
                      label="Career Support"
                      value={candidateData.careerSupportCount ?? 1}
                    />
                  </div>
                </div>

                {/* Bottom Subtext */}
                <p className="text-xs text-slate-400 font-normal pt-2">
                  Use the tabs below to review applications, premium opportunities, payments, and service enrollments.
                </p>
              </>
            )}

            {/* TAB: Job Applications (Matches Screenshot 2) */}
            {activeTab === "Job Applications" && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    All Job & Internship Applications
                  </h4>
                  <p className="text-xs text-slate-400 font-normal mt-0.5">
                    Includes direct jobs, internships, premium opportunities, and Managed Hiring applications.
                  </p>
                </div>

                <div className="overflow-x-auto border border-slate-200/80 rounded-xl">
                  <table className="w-full text-left text-xs min-w-[760px]">
                    <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider select-none">
                      <tr>
                        <th className="px-4 py-3">APPLICATION ID</th>
                        <th className="px-4 py-3">ROLE</th>
                        <th className="px-4 py-3">COMPANY</th>
                        <th className="px-4 py-3">OPPORTUNITY TYPE</th>
                        <th className="px-4 py-3">APPLICATION CHANNEL</th>
                        <th className="px-4 py-3">FEE</th>
                        <th className="px-4 py-3">APPLIED ON</th>
                        <th className="px-4 py-3">CURRENT STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        {
                          id: "APP-2026-00412",
                          role: "Software Developer Intern",
                          company: "Amazon",
                          oppType: "Internship",
                          channel: "Managed Hiring",
                          fee: "₹299",
                          appliedOn: "28 Oct 2026",
                          status: "Interview Scheduled",
                        },
                        {
                          id: "APP-2026-00376",
                          role: "Frontend Developer",
                          company: "Microsoft",
                          oppType: "Full-time Job",
                          channel: "Direct Application",
                          fee: "Free",
                          appliedOn: "18 Oct 2026",
                          status: "Under Review",
                        },
                        {
                          id: "APP-2026-00295",
                          role: "Junior Software Engineer",
                          company: "Google",
                          oppType: "Premium Job",
                          channel: "Premium Opportunity",
                          fee: "₹0*",
                          appliedOn: "02 Oct 2026",
                          status: "Rejected",
                        },
                        {
                          id: "APP-2026-00181",
                          role: "Backend Developer Intern",
                          company: "Accenture",
                          oppType: "Internship",
                          channel: "Direct Application",
                          fee: "Free",
                          appliedOn: "14 Sep 2026",
                          status: "Applied",
                        },
                      ].map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="px-4 py-3 font-medium text-slate-800">
                            {row.id}
                          </td>
                          <td className="px-4 py-3 font-medium text-slate-800">
                            {row.role}
                          </td>
                          <td className="px-4 py-3 text-slate-700">
                            {row.company}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {row.oppType}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {row.channel}
                          </td>
                          <td className="px-4 py-3 text-slate-800 font-medium">
                            {row.fee}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {row.appliedOn}
                          </td>
                          <td className="px-4 py-3 text-slate-800 font-medium">
                            {row.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB: Payments (Matches Screenshot 1) */}
            {activeTab === "Payments" && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Payment History
                  </h4>
                  <p className="text-xs text-slate-400 font-normal mt-0.5">
                    Successful transactions and purchased services for this candidate.
                  </p>
                </div>

                <div className="overflow-x-auto border border-slate-200/80 rounded-xl">
                  <table className="w-full text-left text-xs min-w-[620px]">
                    <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider select-none">
                      <tr>
                        <th className="px-4 py-3">TRANSACTION ID</th>
                        <th className="px-4 py-3">PAYMENT TYPE</th>
                        <th className="px-4 py-3">AMOUNT</th>
                        <th className="px-4 py-3">PAYMENT STATUS</th>
                        <th className="px-4 py-3">PAYMENT DATE</th>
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
                          type: "Internship Program",
                          amount: "₹10,000",
                          status: "Success",
                          date: "15 Aug 2026",
                        },
                      ].map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="px-4 py-3 font-medium text-slate-800">
                            {row.id}
                          </td>
                          <td className="px-4 py-3 text-slate-700">
                            {row.type}
                          </td>
                          <td className="px-4 py-3 text-slate-800 font-medium">
                            {row.amount}
                          </td>
                          <td className="px-4 py-3 text-slate-700">
                            {row.status}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {row.date}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB: Programs & Services (Matches Screenshot 3) */}
            {activeTab === "Programs & Services" && (
              <div className="space-y-6">
                {/* Section 1: Career Support, Internship Program & Corporate Launchpad */}
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900">
                    Career Support, Internship Program & Corporate Launchpad
                  </h4>

                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl">
                    <table className="w-full text-left text-xs min-w-[700px]">
                      <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider select-none">
                        <tr>
                          <th className="px-4 py-3">PROGRAM / SERVICE</th>
                          <th className="px-4 py-3">PLAN / TYPE</th>
                          <th className="px-4 py-3">AMOUNT</th>
                          <th className="px-4 py-3">STATUS</th>
                          <th className="px-4 py-3">ENROLLMENT DATE</th>
                          <th className="px-4 py-3">EXPIRY / PROGRESS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="px-4 py-3 font-medium text-slate-800">Career Support</td>
                          <td className="px-4 py-3 text-slate-600">Annual plan</td>
                          <td className="px-4 py-3 text-slate-800 font-medium">₹999</td>
                          <td className="px-4 py-3 text-slate-800">Active</td>
                          <td className="px-4 py-3 text-slate-600">10 Sep 2026</td>
                          <td className="px-4 py-3 text-slate-600">09 Sep 2027</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-medium text-slate-800">Internship Program</td>
                          <td className="px-4 py-3 text-slate-600">Program enrollment</td>
                          <td className="px-4 py-3 text-slate-800 font-medium">₹10,000</td>
                          <td className="px-4 py-3 text-slate-800">Enrolled</td>
                          <td className="px-4 py-3 text-slate-600">15 Aug 2026</td>
                          <td className="px-4 py-3 text-slate-600">In progress</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-medium text-slate-800">Corporate Launchpad</td>
                          <td className="px-4 py-3 text-slate-600">No enrollment found</td>
                          <td className="px-4 py-3 text-slate-400">—</td>
                          <td className="px-4 py-3 text-slate-500">Not enrolled</td>
                          <td className="px-4 py-3 text-slate-400">—</td>
                          <td className="px-4 py-3 text-slate-400">—</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Section 2: Premium Job History */}
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900">
                    Premium Job History
                  </h4>

                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl">
                    <table className="w-full text-left text-xs min-w-[700px]">
                      <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider select-none">
                        <tr>
                          <th className="px-4 py-3">OPPORTUNITY</th>
                          <th className="px-4 py-3">COMPANY</th>
                          <th className="px-4 py-3">ACCESS TYPE</th>
                          <th className="px-4 py-3">FEE</th>
                          <th className="px-4 py-3">DATE</th>
                          <th className="px-4 py-3">STATUS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="px-4 py-3 font-medium text-slate-800">Junior Software Engineer</td>
                          <td className="px-4 py-3 text-slate-700">Google</td>
                          <td className="px-4 py-3 text-slate-600">Premium Job</td>
                          <td className="px-4 py-3 text-slate-800 font-medium">Included / ₹0*</td>
                          <td className="px-4 py-3 text-slate-600">02 Oct 2026</td>
                          <td className="px-4 py-3 text-slate-800">Applied</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-medium text-slate-800">Managed Hiring — Software Developer Intern</td>
                          <td className="px-4 py-3 text-slate-700">Amazon</td>
                          <td className="px-4 py-3 text-slate-600">Paid application</td>
                          <td className="px-4 py-3 text-slate-800 font-medium">₹299</td>
                          <td className="px-4 py-3 text-slate-600">28 Oct 2026</td>
                          <td className="px-4 py-3 text-slate-800">Interview Scheduled</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p className="text-[11px] text-slate-400 font-normal">
                    *Premium pricing and fee treatment should reflect actual transaction records from your backend.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= EDIT CANDIDATE PROFILE MODAL (Screenshot 2) ================= */}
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

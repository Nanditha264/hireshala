import React, { useState } from 'react';
import {
  Check,
  X,
  ExternalLink,
  ChevronRight,
  ArrowLeft,
  Download,
  Edit2,
  Building2,
  Mail,
  Phone,
  ShieldCheck,
  AlertCircle,
  Clock,
  Briefcase,
  Users,
  CheckCircle2,
  Trash2,
  ShieldAlert,
  AlertTriangle,
} from 'lucide-react';
import StatusConfirmationModal from './StatusConfirmationModal';

export default function RecruiterAccountDetails({
  recruiter,
  onBack,
  onUpdateStatus,
  onUpdateRecruiter,
  onDelete,
}) {
  const [localConfirmation, setLocalConfirmation] = useState({
    isOpen: false,
    actionType: 'approve',
    targetStatus: '',
    onConfirm: () => { },
  });

  const [candidateTypeFilter, setCandidateTypeFilter] = useState('All types');
  const [candidateStatusFilter, setCandidateStatusFilter] = useState('All statuses');
  const [autoDowngrade, setAutoDowngrade] = useState(true);

  // 1. Edit Recruiter Profile Modal State
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({
    firstName: '',
    lastName: '',
    workEmail: '',
    phone: '',
    whatsapp: '',
    designation: '',
    employeeId: '',
    location: '',
    linkedinUrl: '',
  });

  // 2. Edit Company Information Modal State
  const [isEditCompanyOpen, setIsEditCompanyOpen] = useState(false);
  const [companyForm, setCompanyForm] = useState({
    company: '',
    officialEmail: '',
    contactNumber: '',
    whatsappNumber: '',
    websiteUrl: '',
    linkedinCompanyPage: '',
    instagramProfile: '',
    registrationNumber: '',
    cinNumber: '',
    yearFounded: '',
    companySize: '',
    headquarters: '',
    fullCompanyAddress: '',
  });

  // 3. Custom Credit Plan State
  const [activePlan, setActivePlan] = useState('free'); // 'free' | 'custom'
  const [isEditCustomModalOpen, setIsEditCustomModalOpen] = useState(false);
  const [customPlan, setCustomPlan] = useState({
    hasCustom: false,
    monthlyJobLimit: '12',
    applicationsPerJob: '100',
    visibilityDays: '45',
    planPrice: '2999',
    startDate: '2026-10-30',
    expiryDate: '2026-11-30',
  });

  const [customPlanForm, setCustomPlanForm] = useState({
    monthlyJobLimit: '12',
    applicationsPerJob: '100',
    visibilityDays: '45',
    planPrice: '2999',
    startDate: '2026-10-30',
    expiryDate: '2026-11-30',
  });

  // Handlers for Edit Recruiter Profile
  const handleOpenEditProfile = () => {
    const parts = (recruiter?.name || '').trim().split(' ');
    const first = recruiter?.firstName || parts[0] || 'Kajal';
    const last = recruiter?.lastName || (parts.length > 1 ? parts.slice(1).join(' ') : first);
    setProfileForm({
      firstName: first,
      lastName: last,
      workEmail: recruiter?.email || '',
      phone: recruiter?.mobile || '',
      whatsapp: recruiter?.whatsappNo || recruiter?.mobile || '',
      designation: recruiter?.designation || '',
      employeeId: recruiter?.employeeId || '12',
      location: recruiter?.location || 'Mumbai / Hybrid',
      linkedinUrl: recruiter?.linkedinUrl || 'https://www.linkedin.com/feed/',
    });
    setIsEditProfileOpen(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updated = {
      ...recruiter,
      firstName: profileForm.firstName,
      lastName: profileForm.lastName,
      name: `${profileForm.firstName} ${profileForm.lastName}`.trim(),
      email: profileForm.workEmail,
      mobile: profileForm.phone,
      whatsappNo: profileForm.whatsapp,
      designation: profileForm.designation,
      employeeId: profileForm.employeeId,
      location: profileForm.location,
      linkedinUrl: profileForm.linkedinUrl,
    };
    onUpdateRecruiter?.(updated);
    setIsEditProfileOpen(false);
  };

  // Handlers for Edit Company Information
  const handleOpenEditCompany = () => {
    setCompanyForm({
      company: recruiter?.company || '',
      officialEmail: recruiter?.officialEmail || recruiter?.email || '',
      contactNumber: recruiter?.contactNumber || recruiter?.mobile || '',
      whatsappNumber: recruiter?.whatsappNo || '',
      websiteUrl: recruiter?.website || 'http://localhost:5173/recruiter/company-info',
      linkedinCompanyPage: recruiter?.linkedinCompanyPage || 'https://www.linkedin.com/feed/',
      instagramProfile: recruiter?.instagramProfile || '',
      registrationNumber: recruiter?.registrationNumber || '30/09/2026',
      cinNumber: recruiter?.cinNumber || '',
      yearFounded: recruiter?.yearFounded || '',
      companySize: recruiter?.companySize || 'Not provided',
      headquarters: recruiter?.headquarters || recruiter?.location || 'Mumbai / Hybrid',
      fullCompanyAddress: recruiter?.fullAddress || 'hgfdsfghkjhgfdfghj ygutrdftgyhujikoiuytfrdtgyhu',
    });
    setIsEditCompanyOpen(true);
  };

  const handleSaveCompany = (e) => {
    e.preventDefault();
    const updated = {
      ...recruiter,
      company: companyForm.company,
      email: companyForm.officialEmail,
      officialEmail: companyForm.officialEmail,
      mobile: companyForm.contactNumber,
      contactNumber: companyForm.contactNumber,
      whatsappNo: companyForm.whatsappNumber,
      website: companyForm.websiteUrl,
      linkedinCompanyPage: companyForm.linkedinCompanyPage,
      instagramProfile: companyForm.instagramProfile,
      registrationNumber: companyForm.registrationNumber,
      cinNumber: companyForm.cinNumber,
      yearFounded: companyForm.yearFounded,
      companySize: companyForm.companySize,
      headquarters: companyForm.headquarters,
      fullAddress: companyForm.fullCompanyAddress,
    };
    onUpdateRecruiter?.(updated);
    setIsEditCompanyOpen(false);
  };

  // Handlers for Custom Credit Plan
  const handleSaveCustomPlan = (e) => {
    e.preventDefault();
    setCustomPlan({
      hasCustom: true,
      monthlyJobLimit: customPlanForm.monthlyJobLimit,
      applicationsPerJob: customPlanForm.applicationsPerJob,
      visibilityDays: customPlanForm.visibilityDays,
      planPrice: customPlanForm.planPrice,
      startDate: customPlanForm.startDate,
      expiryDate: customPlanForm.expiryDate,
    });
    setActivePlan('custom');
    setIsEditCustomModalOpen(false);
  };

  const handleResetToFree = () => {
    setCustomPlan({
      hasCustom: false,
      monthlyJobLimit: '12',
      applicationsPerJob: '100',
      visibilityDays: '45',
      planPrice: '2999',
      startDate: '2026-10-30',
      expiryDate: '2026-11-30',
    });
    setActivePlan('free');
  };

  if (!recruiter) return null;

  // Status checks
  const normStatus = (recruiter.status || '').toLowerCase();
  const isVerified = normStatus.includes('verified') || normStatus.includes('approved');
  const isRejected = normStatus.includes('rejected');
  const isBlacklisted = normStatus.includes('blacklist');
  const isBlocked = recruiter.accessStatus === 'Blocked' || recruiter.accessBlocked || isBlacklisted;

  const triggerConfirmation = (actionType, onConfirm, targetStatus = '') => {
    setLocalConfirmation({
      isOpen: true,
      actionType,
      targetStatus,
      onConfirm,
    });
  };

  // Mock hired candidates list for this recruiter
  const hiredCandidates = [
    {
      id: 1,
      name: 'Aarav Sharma',
      email: 'aarav@email.com',
      candidateId: 'HS-CAN-2041',
      role: 'Frontend Developer Intern',
      type: 'Internship',
      selectedDate: '18 Oct 2026',
      joiningDate: '02 Nov 2026',
      status: 'Selected',
    },
    {
      id: 2,
      name: 'Priya Verma',
      email: 'priya@email.com',
      candidateId: 'HS-CAN-2188',
      role: 'Software Developer',
      type: 'Full-Time',
      selectedDate: '21 Oct 2026',
      joiningDate: '10 Nov 2026',
      status: 'Joining Pending',
    },
    {
      id: 3,
      name: 'Rahul Singh',
      email: 'rahul@email.com',
      candidateId: 'HS-CAN-2250',
      role: 'Backend Developer',
      type: 'Full-Time',
      selectedDate: '24 Oct 2026',
      joiningDate: '05 Nov 2026',
      status: 'Selected',
    },
  ];

  const filteredCandidates = hiredCandidates.filter((c) => {
    if (candidateTypeFilter !== 'All types' && c.type !== candidateTypeFilter) return false;
    if (candidateStatusFilter !== 'All statuses' && c.status !== candidateStatusFilter) return false;
    return true;
  });

  // Export CSV for hired candidates
  const handleExportCandidates = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Candidate Name,Email,Candidate ID,Opportunity,Type,Selected Date,Joining Date,Status']
        .concat(
          filteredCandidates.map(
            (c) =>
              `"${c.name}","${c.email}","${c.candidateId}","${c.role}","${c.type}","${c.selectedDate}","${c.joiningDate}","${c.status}"`
          )
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `hired_candidates_${recruiter.uniqueId || 'recruiter'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Avatar Initials
  const getInitials = (name) => {
    if (!name) return 'RC';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-4 pb-12 font-['Inter',sans-serif]">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-normal">
        <span className="hover:text-slate-600 transition-colors cursor-pointer">Admin Portal</span>
        <ChevronRight size={13} className="text-slate-300" />
        <button
          type="button"
          onClick={onBack}
          className="hover:text-blue-600 transition-colors font-normal text-slate-500 cursor-pointer"
        >
          Recruiter Account Status
        </button>
        <ChevronRight size={13} className="text-slate-300" />
        <span className="text-slate-600 font-medium">Account Details</span>
      </div>

      {/* Page Header with Well-Arranged Pill Action Buttons */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4.5 rounded-2xl border border-slate-200/70 shadow-none">
        <div>
          <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              title="Back to Recruiter List"
            >
              <ArrowLeft size={18} />
              <ArrowLeft size={17} />
            </button>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            <h1 className="text-lg font-semibold text-slate-800 tracking-tight">
              Recruiter Account Details
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 pl-8">
          <p className="text-xs text-slate-400 mt-0.5 pl-7 font-normal">
            Manage recruiter information, company profile, posting limits and hiring activity.
          </p>
        </div>

        {/* Action Buttons styled as Pill Buttons matching Reference Image */}
        <div className="flex flex-wrap items-center gap-2.5 pl-8 lg:pl-0">
          {/* Approve / Re-Approve Button:
              - If already approved (isVerified) -> DO NOT SHOW
              - If rejected (isRejected) -> show 'Re-Approve'
              - Otherwise -> show 'Approve & Verify' */}
        {/* Action Buttons styled as Pill Buttons */}
        <div className="flex flex-wrap items-center gap-2 pl-7 lg:pl-0">
          {!isVerified && (
            <button
              type="button"
              onClick={() =>
                triggerConfirmation(
                  isRejected ? 'reapprove' : 'approve',
                  () => {
                    onUpdateStatus?.(recruiter.id, 'Verified', 'Not blocked');
                  },
                  'Verified'
                )
              }
              className="inline-flex items-center gap-1.5 bg-[#0066FF] hover:bg-blue-600 text-white text-xs font-semibold px-5 py-2 rounded-full shadow-sm transition-all cursor-pointer"
              className="inline-flex items-center gap-1.5 bg-[#0066FF] hover:bg-blue-600 text-white text-xs font-medium px-4 py-2 rounded-full transition-all cursor-pointer shadow-none"
            >
              <Check size={14} strokeWidth={2.5} />
              <Check size={13} strokeWidth={2.2} />
              {isRejected ? 'Re-Approve' : 'Approve & Verify'}
            </button>
          )}

          {/* Reject Button:
              - If already rejected -> DO NOT SHOW (Re-Approve is shown instead)
              - Otherwise -> show 'Reject' */}
          {!isRejected && (
            <button
              type="button"
              onClick={() =>
                triggerConfirmation(
                  'reject',
                  () => {
                    onUpdateStatus?.(recruiter.id, 'Rejected');
                  },
                  'Rejected'
                )
              }
              className="inline-flex items-center justify-center border border-rose-300 text-rose-500 hover:bg-rose-50 hover:border-rose-400 text-xs font-semibold px-5 py-2 rounded-full transition-all cursor-pointer"
              className="inline-flex items-center justify-center border border-rose-200 text-rose-500 hover:bg-rose-50/60 text-xs font-medium px-4 py-2 rounded-full transition-all cursor-pointer"
            >
              Reject
            </button>
          )}

          {/* Block / Unblock Access Button:
              - If blocked -> show 'Unblock Access'
              - If not blocked -> show 'Block Access' */}
          <button
            type="button"
            onClick={() =>
              triggerConfirmation(
                isBlocked ? 'unblock' : 'block',
                () => {
                  onUpdateStatus?.(
                    recruiter.id,
                    isBlacklisted && isBlocked ? 'Verified' : recruiter.status,
                    isBlocked ? 'Not blocked' : 'Blocked'
                  );
                },
                isBlocked ? 'Not blocked' : 'Blocked'
              )
            }
            className="inline-flex items-center justify-center border border-amber-400 text-[#B45309] hover:bg-amber-50 hover:border-amber-500 text-xs font-semibold px-5 py-2 rounded-full transition-all cursor-pointer"
            className="inline-flex items-center justify-center border border-amber-300 text-amber-700 hover:bg-amber-50/60 text-xs font-medium px-4 py-2 rounded-full transition-all cursor-pointer"
          >
            {isBlocked ? 'Unblock Access' : 'Block Access'}
          </button>

          {/* Blacklist Button */}
          <button
            type="button"
            onClick={() =>
              triggerConfirmation(
                'blacklist',
                () => {
                  onUpdateStatus?.(recruiter.id, 'Blacklist', 'Blocked');
                },
                'Blacklist'
              )
            }
            className="inline-flex items-center justify-center border border-purple-300 text-purple-600 hover:bg-purple-50 hover:border-purple-400 text-xs font-semibold px-5 py-2 rounded-full transition-all cursor-pointer"
            className="inline-flex items-center justify-center border border-purple-200 text-purple-600 hover:bg-purple-50/60 text-xs font-medium px-4 py-2 rounded-full transition-all cursor-pointer"
          >
            Blacklist
          </button>

          {/* Delete Button */}
          <button
            type="button"
            onClick={() =>
              triggerConfirmation('delete', () => {
                onDelete?.(recruiter.id);
                onBack?.();
              })
            }
            className="inline-flex items-center justify-center border border-rose-300 text-rose-500 hover:bg-rose-50 hover:border-rose-400 text-xs font-semibold px-5 py-2 rounded-full transition-all cursor-pointer"
            className="inline-flex items-center justify-center border border-rose-200 text-rose-500 hover:bg-rose-50/60 text-xs font-medium px-4 py-2 rounded-full transition-all cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50/50 border border-blue-100 text-[11px] text-blue-600/90 rounded-xl px-4 py-2 leading-relaxed font-normal">
        Demo interface — changes are temporary. Production plan expiry, verification, permissions and posting limits must be enforced by the backend.
      </div>

      {/* 5 Stats Metrics Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-xs">
          <p className="text-[11px] font-medium text-slate-500">Total Applications Received</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">684</p>
          <p className="text-[11px] text-slate-400 mt-1 font-normal">All job posts combined</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="bg-white border border-slate-200/70 rounded-xl p-3.5 shadow-none">
          <p className="text-[11px] font-normal text-slate-400">Total Applications Received</p>
          <p className="text-xl font-semibold text-slate-800 mt-0.5">684</p>
          <p className="text-[10px] text-slate-400 mt-0.5 font-normal">All job posts combined</p>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-xs">
          <p className="text-[11px] font-medium text-slate-500">Total Hired Candidates</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">3</p>
          <p className="text-[11px] text-slate-400 mt-1 font-normal">Selected / joining</p>
        <div className="bg-white border border-slate-200/70 rounded-xl p-3.5 shadow-none">
          <p className="text-[11px] font-normal text-slate-400">Total Hired Candidates</p>
          <p className="text-xl font-semibold text-slate-800 mt-0.5">3</p>
          <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Selected / joining</p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-xs">
          <p className="text-[11px] font-medium text-slate-500">Free Posts</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">18</p>
          <p className="text-[11px] text-slate-400 mt-1 font-normal">Published using Free Plan</p>
        <div className="bg-white border border-slate-200/70 rounded-xl p-3.5 shadow-none">
          <p className="text-[11px] font-normal text-slate-400">Total Posts</p>
          <p className="text-xl font-semibold text-slate-800 mt-0.5">24</p>
          <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Jobs and internships</p>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-xs">
          <p className="text-[11px] font-medium text-slate-500">Paid Posts</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">6</p>
          <p className="text-[11px] text-slate-400 mt-1 font-normal">Premium posts</p>
        <div className="bg-white border border-slate-200/70 rounded-xl p-3.5 shadow-none">
          <p className="text-[11px] font-normal text-slate-400">Free Posts</p>
          <p className="text-xl font-semibold text-slate-800 mt-0.5">18</p>
          <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Published using Free Plan</p>
        </div>
        <div className="bg-white border border-slate-200/70 rounded-xl p-3.5 shadow-none">
          <p className="text-[11px] font-normal text-slate-400">Paid Posts</p>
          <p className="text-xl font-semibold text-slate-800 mt-0.5">6</p>
          <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Premium posts</p>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column (Wider ~ 7 cols) */}
        <div className="lg:col-span-7 space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-4">
          {/* 1. Recruiter Information Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div className="bg-white border border-slate-200/70 rounded-2xl p-4.5 shadow-none">
            <div className="flex items-start justify-between pb-3.5 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Recruiter Information</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Personal details and professional account</p>
                <h3 className="text-sm font-semibold text-slate-800">Recruiter Information</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">Personal details and professional account</p>
              </div>
              <button
                type="button"
                onClick={handleOpenEditProfile}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                className="px-2.5 py-1 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Edit Details
              </button>
            </div>

            {/* Recruiter Header */}
            <div className="flex items-center gap-3.5 py-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 font-bold text-base flex items-center justify-center shrink-0">
            <div className="flex items-center gap-3 py-3.5">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 font-semibold text-sm flex items-center justify-center shrink-0 border border-blue-100">
                {getInitials(recruiter.name)}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 leading-tight">
                <h4 className="text-sm font-semibold text-slate-800 leading-tight">
                  {recruiter.name}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                <p className="text-xs text-slate-500 mt-0.5 font-normal">
                  {recruiter.designation || 'Recruiter'} · {recruiter.company}
                </p>
                <p className="text-xs text-slate-400 mt-0.5 font-normal">{recruiter.email}</p>
                <div className="flex items-center gap-2 mt-2">
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">{recruiter.email}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${isVerified
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-normal ${isVerified
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : isRejected
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                  >
                    {isVerified ? 'Verified Account' : isRejected ? 'Rejected' : 'Verification Under Review'}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${isBlocked
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-normal ${isBlocked
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                  >
                    {isBlocked ? 'Blocked Account' : 'Active Account'}
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-header: Personal and Work Details */}
            <div className="mt-2 pt-3 border-t border-slate-100">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
            <div className="mt-1 pt-3 border-t border-slate-100">
              <h5 className="text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-2.5">
                Personal and Work Details
              </h5>
              <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs">
              <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                <div>
                  <p className="text-slate-400 text-[11px]">Portal ID</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{recruiter.uniqueId || 'HSR-001'}</p>
                  <p className="text-slate-400 text-[11px] font-normal">Portal ID</p>
                  <p className="font-medium text-slate-700 mt-0.5">{recruiter.uniqueId || 'HSR-001'}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Account Type</p>
                  <p className="font-semibold text-slate-900 mt-0.5">Recruiter</p>
                  <p className="text-slate-400 text-[11px] font-normal">Account Type</p>
                  <p className="font-medium text-slate-700 mt-0.5">Recruiter</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">First Name</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                  <p className="text-slate-400 text-[11px] font-normal">First Name</p>
                  <p className="font-medium text-slate-700 mt-0.5">
                    {recruiter.name ? recruiter.name.split(' ')[0] : 'Kajal'}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Last Name</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                  <p className="text-slate-400 text-[11px] font-normal">Last Name</p>
                  <p className="font-medium text-slate-700 mt-0.5">
                    {recruiter.name && recruiter.name.split(' ').length > 1
                      ? recruiter.name.split(' ').slice(1).join(' ')
                      : recruiter.name || 'Kajal'}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Personal / Work Email</p>
                  <p className="font-semibold text-slate-900 mt-0.5 truncate" title={recruiter.email}>
                  <p className="text-slate-400 text-[11px] font-normal">Personal / Work Email</p>
                  <p className="font-medium text-slate-700 mt-0.5 truncate" title={recruiter.email}>
                    {recruiter.email}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Login Email</p>
                  <p className="font-semibold text-slate-900 mt-0.5 truncate" title={recruiter.email}>
                  <p className="text-slate-400 text-[11px] font-normal">Login Email</p>
                  <p className="font-medium text-slate-700 mt-0.5 truncate" title={recruiter.email}>
                    {recruiter.email}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Phone Number</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{recruiter.mobile || '—'}</p>
                  <p className="text-slate-400 text-[11px] font-normal">Phone Number</p>
                  <p className="font-medium text-slate-700 mt-0.5">{recruiter.mobile || '—'}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">WhatsApp Number</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                  <p className="text-slate-400 text-[11px] font-normal">WhatsApp Number</p>
                  <p className="font-medium text-slate-700 mt-0.5">
                    {recruiter.whatsappNo || recruiter.mobile || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Designation</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{recruiter.designation || 'Recruiter'}</p>
                  <p className="text-slate-400 text-[11px] font-normal">Designation</p>
                  <p className="font-medium text-slate-700 mt-0.5">{recruiter.designation || 'Recruiter'}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Employee ID</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{recruiter.employeeId || '12'}</p>
                  <p className="text-slate-400 text-[11px] font-normal">Employee ID</p>
                  <p className="font-medium text-slate-700 mt-0.5">{recruiter.employeeId || '12'}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Work Location</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{recruiter.location || 'Mumbai / Hybrid'}</p>
                  <p className="text-slate-400 text-[11px] font-normal">Work Location</p>
                  <p className="font-medium text-slate-700 mt-0.5">{recruiter.location || 'Mumbai / Hybrid'}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Joined</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                  <p className="text-slate-400 text-[11px] font-normal">Joined</p>
                  <p className="font-medium text-slate-700 mt-0.5">
                    {recruiter.accountCreationDate || '30 Sep 2026'}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-slate-400 text-[11px]">LinkedIn Profile</p>
                  <p className="text-slate-400 text-[11px] font-normal">LinkedIn Profile</p>
                  <a
                    href="https://linkedin.com"
                    href={recruiter.linkedinUrl || "https://linkedin.com"}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline mt-0.5"
                    className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline mt-0.5"
                  >
                    Open LinkedIn profile
                    <ExternalLink size={12} />
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </div>

            {/* Sub-header: Identity Verification */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
            <div className="mt-3 pt-3 border-t border-slate-100">
              <h5 className="text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-2.5">
                Identity Verification · Restricted Access
              </h5>
              <div className="grid grid-cols-2 gap-y-2 text-xs">
                <div>
                  <p className="text-slate-400 text-[11px]">ID Proof Type</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{recruiter.idProofType || 'Not provided'}</p>
                  <p className="text-slate-400 text-[11px] font-normal">ID Proof Type</p>
                  <p className="font-medium text-slate-700 mt-0.5">{recruiter.idProofType || 'Not provided'}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">ID Number</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{recruiter.idNumber || 'Not provided'}</p>
                  <p className="text-slate-400 text-[11px] font-normal">ID Number</p>
                  <p className="font-medium text-slate-700 mt-0.5">{recruiter.idNumber || 'Not provided'}</p>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 font-normal">
              <p className="text-[11px] text-slate-400 mt-1.5 font-normal">
                Mask government ID information and restrict access to authorized verification staff only.
              </p>
            </div>
          </div>

          {/* 2. Company Information Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div className="bg-white border border-slate-200/70 rounded-2xl p-4.5 shadow-none">
            <div className="flex items-start justify-between pb-3.5 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Company Information</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                <h3 className="text-sm font-semibold text-slate-800">Company Information</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
                  Organization details and official contact information
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenEditCompany}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                className="px-2.5 py-1 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Edit Company
              </button>
            </div>

            {/* Company Header */}
            <div className="flex items-center gap-3.5 py-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 font-bold text-base flex items-center justify-center shrink-0">
            <div className="flex items-center gap-3 py-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50/70 text-blue-600 border border-blue-100 font-semibold text-sm flex items-center justify-center shrink-0">
                {recruiter.companyInitials || recruiter.company?.[0]?.toLowerCase() || 'e'}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 leading-tight">
                <h4 className="text-sm font-semibold text-slate-800 leading-tight">
                  {recruiter.company}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">Registered organization</p>
                <p className="text-xs text-slate-400 mt-0.5 font-normal">Registered organization</p>
              </div>
            </div>

            {/* Company Details Grid */}
            <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs pt-2 border-t border-slate-100">
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs pt-2 border-t border-slate-100">
              <div>
                <p className="text-slate-400 text-[11px]">Company Name</p>
                <p className="font-semibold text-slate-900 mt-0.5">{recruiter.company}</p>
                <p className="text-slate-400 text-[11px] font-normal">Company Name</p>
                <p className="font-medium text-slate-700 mt-0.5">{recruiter.company}</p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">Official Email</p>
                <p className="font-semibold text-slate-900 mt-0.5 truncate">{recruiter.email}</p>
                <p className="text-slate-400 text-[11px] font-normal">Official Email</p>
                <p className="font-medium text-slate-700 mt-0.5 truncate">{recruiter.officialEmail || recruiter.email}</p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">Contact Number</p>
                <p className="font-semibold text-slate-900 mt-0.5">{recruiter.mobile || '—'}</p>
                <p className="text-slate-400 text-[11px] font-normal">Contact Number</p>
                <p className="font-medium text-slate-700 mt-0.5">{recruiter.contactNumber || recruiter.mobile || '—'}</p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">WhatsApp Number</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                <p className="text-slate-400 text-[11px] font-normal">WhatsApp Number</p>
                <p className="font-medium text-slate-700 mt-0.5">
                  {recruiter.whatsappNo || 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">Website</p>
                <p className="text-slate-400 text-[11px] font-normal">Website</p>
                {recruiter.website ? (
                  <a
                    href={recruiter.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline mt-0.5"
                    className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline mt-0.5"
                  >
                    Visit website
                    <ExternalLink size={12} />
                    <ExternalLink size={11} />
                  </a>
                ) : (
                  <p className="font-semibold text-slate-900 mt-0.5">Not provided</p>
                  <p className="font-medium text-slate-700 mt-0.5">Not provided</p>
                )}
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">LinkedIn Company Page</p>
                <p className="text-slate-400 text-[11px] font-normal">LinkedIn Company Page</p>
                <a
                  href="https://linkedin.com"
                  href={recruiter.linkedinCompanyPage || "https://linkedin.com"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline mt-0.5"
                  className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline mt-0.5"
                >
                  Open company page
                  <ExternalLink size={12} />
                  <ExternalLink size={11} />
                </a>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">Instagram Profile</p>
                <p className="font-semibold text-slate-900 mt-0.5">Not provided</p>
                <p className="text-slate-400 text-[11px] font-normal">Instagram Profile</p>
                <p className="font-medium text-slate-700 mt-0.5">{recruiter.instagramProfile || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">Registration Number</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                <p className="text-slate-400 text-[11px] font-normal">Registration Number</p>
                <p className="font-medium text-slate-700 mt-0.5">
                  {recruiter.registrationNumber || '30/09/2026'}
                </p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">CIN Number</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                <p className="text-slate-400 text-[11px] font-normal">CIN Number</p>
                <p className="font-medium text-slate-700 mt-0.5">
                  {recruiter.cinNumber || 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">Year Founded</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                <p className="text-slate-400 text-[11px] font-normal">Year Founded</p>
                <p className="font-medium text-slate-700 mt-0.5">
                  {recruiter.yearFounded || 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">Company Size</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                <p className="text-slate-400 text-[11px] font-normal">Company Size</p>
                <p className="font-medium text-slate-700 mt-0.5">
                  {recruiter.companySize || 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-slate-400 text-[11px]">Headquarters / Work Mode</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                <p className="text-slate-400 text-[11px] font-normal">Headquarters / Work Mode</p>
                <p className="font-medium text-slate-700 mt-0.5">
                  {recruiter.headquarters || recruiter.location || 'Mumbai / Hybrid'}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-slate-400 text-[11px]">Full Company Address</p>
                <p className="font-semibold text-slate-900 mt-0.5 break-all">
                <p className="text-slate-400 text-[11px] font-normal">Full Company Address</p>
                <p className="font-medium text-slate-700 mt-0.5 break-all">
                  {recruiter.fullAddress || recruiter.location || 'hgfdsfghkjhgfdfghj ygutrdftgyhujikoiuytfrdtgyhu'}
                </p>
              </div>
            </div>
          </div>

          {/* 3. Hired Candidates Table Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="bg-white border border-slate-200/70 rounded-2xl p-4.5 shadow-none">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Hired Candidates</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Candidate selection and joining tracker</p>
                <h3 className="text-sm font-semibold text-slate-800">Hired Candidates</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">Candidate selection and joining tracker</p>
              </div>

              {/* Filters & Export */}
              <div className="flex items-center gap-2">
                <select
                  value={candidateTypeFilter}
                  onChange={(e) => setCandidateTypeFilter(e.target.value)}
                  className="px-2.5 py-1 text-xs border border-slate-200 rounded-lg text-slate-700 bg-white hover:bg-slate-50 cursor-pointer outline-none"
                  className="px-2.5 py-1 text-xs border border-slate-200 rounded-lg text-slate-600 bg-white hover:bg-slate-50 cursor-pointer outline-none font-normal"
                >
                  <option value="All types">All types</option>
                  <option value="Internship">Internship</option>
                  <option value="Full-Time">Full-Time</option>
                </select>
                <select
                  value={candidateStatusFilter}
                  onChange={(e) => setCandidateStatusFilter(e.target.value)}
                  className="px-2.5 py-1 text-xs border border-slate-200 rounded-lg text-slate-700 bg-white hover:bg-slate-50 cursor-pointer outline-none"
                  className="px-2.5 py-1 text-xs border border-slate-200 rounded-lg text-slate-600 bg-white hover:bg-slate-50 cursor-pointer outline-none font-normal"
                >
                  <option value="All statuses">All statuses</option>
                  <option value="Selected">Selected</option>
                  <option value="Joining Pending">Joining Pending</option>
                </select>
                <button
                  type="button"
                  onClick={handleExportCandidates}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Download size={12} className="text-slate-500" />
                  <Download size={11} className="text-slate-400" />
                  Export CSV
                </button>
              </div>
            </div>

            {/* Candidates Table */}
            <div className="overflow-x-auto mt-3">
            <div className="overflow-x-auto mt-2">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] text-slate-400 font-medium">
                    <th className="py-2.5 font-medium">Candidate</th>
                    <th className="py-2.5 font-medium">Candidate ID</th>
                    <th className="py-2.5 font-medium">Opportunity</th>
                    <th className="py-2.5 font-medium">Selected Date</th>
                    <th className="py-2.5 font-medium">Joining Date</th>
                    <th className="py-2.5 font-medium">Status</th>
                  <tr className="border-b border-slate-100 text-[11px] text-slate-400 font-normal">
                    <th className="py-2.5 font-normal">Candidate</th>
                    <th className="py-2.5 font-normal">Candidate ID</th>
                    <th className="py-2.5 font-normal">Opportunity</th>
                    <th className="py-2.5 font-normal">Selected Date</th>
                    <th className="py-2.5 font-normal">Joining Date</th>
                    <th className="py-2.5 font-normal">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                <tbody className="divide-y divide-slate-100/70">
                  {filteredCandidates.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3">
                        <p className="font-semibold text-slate-900 leading-tight">{c.name}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{c.email}</p>
                    <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-2.5">
                        <p className="font-medium text-slate-800 leading-tight">{c.name}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-normal">{c.email}</p>
                      </td>
                      <td className="py-3 font-medium text-slate-700">{c.candidateId}</td>
                      <td className="py-3">
                        <p className="font-medium text-slate-800">{c.role}</p>
                        <p className="text-[11px] text-slate-400">{c.type}</p>
                      <td className="py-2.5 font-normal text-slate-600">{c.candidateId}</td>
                      <td className="py-2.5">
                        <p className="font-normal text-slate-700">{c.role}</p>
                        <p className="text-[10px] text-slate-400">{c.type}</p>
                      </td>
                      <td className="py-3 text-slate-600">{c.selectedDate}</td>
                      <td className="py-3 text-slate-600">{c.joiningDate}</td>
                      <td className="py-3">
                      <td className="py-2.5 text-slate-500 font-normal">{c.selectedDate}</td>
                      <td className="py-2.5 text-slate-500 font-normal">{c.joiningDate}</td>
                      <td className="py-2.5">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${c.status === 'Selected'
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-normal ${c.status === 'Selected'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                        >
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-3 text-[11px] text-slate-400 font-normal">
            <div className="pt-2.5 text-[11px] text-slate-400 font-normal">
              Showing {filteredCandidates.length} of {hiredCandidates.length} candidates
            </div>
          </div>
        </div>

        {/* Right Column (Narrower ~ 5 cols) */}
        <div className="lg:col-span-5 space-y-5">
        {/* Right Column */}
        <div className="lg:col-span-5 space-y-4">
          {/* 4. Profile Verification Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div className="bg-white border border-slate-200/70 rounded-2xl p-4.5 shadow-none">
            <div className="flex items-start justify-between pb-3.5 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Profile Verification</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Review submitted recruiter information</p>
                <h3 className="text-sm font-semibold text-slate-800">Profile Verification</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">Review submitted recruiter information</p>
              </div>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${isVerified
                className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-normal ${isVerified
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : isRejected
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
              >
                {isVerified ? 'Verified' : isRejected ? 'Rejected' : 'Under Review'}
              </span>
            </div>

            {/* Steps Checklist */}
            <div className="space-y-3.5 py-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={12} strokeWidth={3} />
            <div className="space-y-3 py-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <div className="w-4.5 h-4.5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-100">
                  <Check size={11} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Recruiter Information</p>
                  <p className="text-[11px] text-slate-400">Personal details submitted</p>
                  <p className="font-medium text-slate-700">Recruiter Information</p>
                  <p className="text-[11px] text-slate-400 font-normal">Personal details submitted</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={12} strokeWidth={3} />
              <div className="flex items-start gap-2.5">
                <div className="w-4.5 h-4.5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-100">
                  <Check size={11} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Company Information</p>
                  <p className="text-[11px] text-slate-400">Organization details submitted</p>
                  <p className="font-medium text-slate-700">Company Information</p>
                  <p className="text-[11px] text-slate-400 font-normal">Organization details submitted</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
              <div className="flex items-start gap-2.5">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${isVerified
                    ? 'bg-emerald-100 text-emerald-600'
                  className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-medium shrink-0 mt-0.5 ${isVerified
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    : isRejected
                      ? 'bg-rose-100 text-rose-600'
                      : 'bg-amber-100 text-amber-700'
                      ? 'bg-rose-50 text-rose-600 border border-rose-100'
                      : 'bg-amber-50 text-amber-700 border border-amber-100'
                    }`}
                >
                  {isVerified ? <Check size={12} strokeWidth={3} /> : '3'}
                  {isVerified ? <Check size={11} strokeWidth={2.5} /> : '3'}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Verification Review</p>
                  <p className="text-[11px] text-slate-400">
                  <p className="font-medium text-slate-700">Verification Review</p>
                  <p className="text-[11px] text-slate-400 font-normal">
                    {isVerified
                      ? 'Approved & verified by admin'
                      : isRejected
                        ? 'Rejected by admin'
                        : 'Waiting for admin decision'}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons in Profile Verification */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
              {!isVerified && (
                <button
                  type="button"
                  onClick={() =>
                    triggerConfirmation(
                      isRejected ? 'reapprove' : 'approve',
                      () => {
                        onUpdateStatus?.(recruiter.id, 'Verified', 'Not blocked');
                      },
                      'Verified'
                    )
                  }
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#0066FF] hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
                  className="px-3.5 py-1.5 text-xs font-medium text-white bg-[#0066FF] hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
                >
                  {isRejected ? 'Re-Approve' : 'Approve'}
                </button>
              )}

              {!isRejected && (
                <button
                  type="button"
                  onClick={() =>
                    triggerConfirmation(
                      'reject',
                      () => {
                        onUpdateStatus?.(recruiter.id, 'Rejected');
                      },
                      'Rejected'
                    )
                  }
                  className="px-4 py-1.5 text-xs font-medium text-rose-600 bg-white border border-rose-200 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  className="px-3.5 py-1.5 text-xs font-normal text-rose-600 bg-white border border-rose-200 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                >
                  Reject
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  triggerConfirmation(
                    'markPending',
                    () => {
                      onUpdateStatus?.(recruiter.id, 'Pending Verification');
                    },
                    'Pending Verification'
                  )
                }
                className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                className="px-3 py-1.5 text-xs font-normal text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                Mark Pending
              </button>
            </div>
          </div>

          {/* 5. Plan & Posting Limits Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div className="bg-white border border-slate-200/70 rounded-2xl p-4.5 shadow-none">
            <div className="flex items-start justify-between pb-3.5 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">Plan & Posting Limits</h3>
                <p className="text-xs text-[#64748B] mt-0.5 font-normal">
                <h3 className="text-sm font-semibold text-slate-800">Plan & Posting Limits</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
                  Monthly usage, applications per job and validity
                </p>
              </div>
              <span className="px-3 py-1 text-xs font-semibold bg-[#EFF6FF] text-[#1D4ED8] rounded-full">
              <span className="px-2.5 py-0.5 text-[10px] font-normal bg-blue-50 text-blue-600 border border-blue-100 rounded-full">
                {activePlan === 'free' ? 'Free Plan' : 'Custom Plan'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3.5">
              {/* Free Plan Box */}
              <div className="border border-[#60A5FA] bg-white rounded-2xl p-5 shadow-xs flex flex-col justify-between">
              <div className="border border-blue-200 bg-white rounded-xl p-3.5 shadow-none flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-[#0F172A]">Free Plan</h4>
                    <span className="px-2 py-0.5 text-[11px] font-medium bg-[#F1F5F9] text-[#64748B] rounded-md">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-semibold text-slate-800">Free Plan</h4>
                    <span className="px-1.5 py-0.5 text-[10px] font-normal bg-slate-100 text-slate-500 rounded">
                      Default
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="text-3xl font-extrabold text-[#0F172A] tracking-tight">₹0</span>
                    <p className="text-xs text-[#64748B] mt-1 font-normal">Standard monthly access</p>
                  <div className="mt-2">
                    <span className="text-2xl font-bold text-slate-800 tracking-tight">₹0</span>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-normal">Standard monthly access</p>
                  </div>

                  <div className="space-y-2 mt-4 text-xs">
                  <div className="space-y-1.5 mt-3 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Posts / month</span>
                      <span className="font-bold text-[#0F172A]">5</span>
                      <span className="text-slate-400 text-[11px] font-normal">Posts / month</span>
                      <span className="font-medium text-slate-700">5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Applications / post</span>
                      <span className="font-bold text-[#0F172A]">50</span>
                      <span className="text-slate-400 text-[11px] font-normal">Applications / post</span>
                      <span className="font-medium text-slate-700">50</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Visibility</span>
                      <span className="font-bold text-[#0F172A]">30 days</span>
                      <span className="text-slate-400 text-[11px] font-normal">Visibility</span>
                      <span className="font-medium text-slate-700">30 days</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
                  <div className="mt-3.5 pt-2.5 border-t border-slate-100">
                    <p className="text-[9px] font-medium text-slate-400 uppercase tracking-wider">
                      THIS MONTH USAGE
                    </p>
                    <div className="flex justify-between items-center text-xs mt-1.5 font-bold text-[#0F172A]">
                    <div className="flex justify-between items-center text-[11px] mt-1 font-medium text-slate-700">
                      <span>2/5 posts used</span>
                      <span>3 left</span>
                      <span className="text-slate-400 font-normal">3 left</span>
                    </div>
                    <div className="w-full bg-[#E2E8F0] h-2 rounded-full overflow-hidden mt-2">
                      <div className="bg-[#1D4ED8] h-full w-[40%] rounded-full" />
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1.5">
                      <div className="bg-[#0066FF] h-full w-[40%] rounded-full" />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePlan('free')}
                  className="mt-5 w-full py-2.5 text-xs font-bold text-[#0F172A] bg-white border border-[#CBD5E1] rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                  className="mt-3.5 w-full py-1.5 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Use Free Plan
                </button>
              </div>

              {/* Custom Credit Plan Box */}
              <div className="border border-[#E2E8F0] bg-white rounded-2xl p-5 shadow-xs flex flex-col justify-between">
              <div className="border border-slate-200/70 bg-white rounded-xl p-3.5 shadow-none flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-[#0F172A]">Custom Credit Plan</h4>
                    <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#DBEAFE] text-[#1D4ED8] rounded-md">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-semibold text-slate-800">Custom Credit Plan</h4>
                    <span className="px-1.5 py-0.5 text-[10px] font-normal bg-blue-50 text-blue-600 rounded">
                      Custom
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
                  <div className="mt-2">
                    <span className="text-2xl font-bold text-slate-800 tracking-tight">
                      {customPlan.hasCustom
                        ? customPlan.planPrice
                          ? `₹${Number(customPlan.planPrice).toLocaleString('en-IN')}`
                          : 'Custom'
                        : '—'}
                    </span>
                    <p className="text-xs text-[#64748B] mt-1 font-normal">Custom account limits</p>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-normal">Custom account limits</p>
                  </div>

                  <div className="space-y-2 mt-4 text-xs">
                  <div className="space-y-1.5 mt-3 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Monthly job limit</span>
                      <span className="font-bold text-[#0F172A]">
                      <span className="text-slate-400 text-[11px] font-normal">Monthly job limit</span>
                      <span className="font-medium text-slate-700">
                        {customPlan.hasCustom ? `${customPlan.monthlyJobLimit}` : '—'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Applications / job</span>
                      <span className="font-bold text-[#0F172A]">
                      <span className="text-slate-400 text-[11px] font-normal">Applications / job</span>
                      <span className="font-medium text-slate-700">
                        {customPlan.hasCustom ? customPlan.applicationsPerJob : '—'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Visibility</span>
                      <span className="font-bold text-[#0F172A]">
                      <span className="text-slate-400 text-[11px] font-normal">Visibility</span>
                      <span className="font-medium text-slate-700">
                        {customPlan.hasCustom ? `${customPlan.visibilityDays} days` : '—'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">Expiry date</span>
                      <span className="font-bold text-[#0F172A]">
                      <span className="text-slate-400 text-[11px] font-normal">Expiry date</span>
                      <span className="font-medium text-slate-700">
                        {customPlan.hasCustom ? customPlan.expiryDate : '—'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsEditCustomModalOpen(true)}
                  className="mt-5 w-full py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl transition-colors cursor-pointer shadow-xs"
                  className="mt-3.5 w-full py-1.5 text-xs font-medium text-white bg-[#0066FF] hover:bg-blue-600 rounded-lg transition-colors cursor-pointer shadow-none"
                >
                  Edit Custom Plan
                </button>
              </div>
            </div>
          </div>

          {/* 6. Default Free Plan Limits Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
          <div className="bg-white border border-slate-200/70 rounded-2xl p-4.5 shadow-none">
            <h5 className="text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-2.5">
              Default Free Plan Limits
            </h5>
            <div className="space-y-2 text-xs">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Monthly job post limit</span>
                <span className="font-semibold text-slate-900">5 posts</span>
                <span className="text-slate-400 font-normal">Monthly job post limit</span>
                <span className="font-medium text-slate-700">5 posts</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Applications per post</span>
                <span className="font-semibold text-slate-900">50 applications</span>
                <span className="text-slate-400 font-normal">Applications per post</span>
                <span className="font-medium text-slate-700">50 applications</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Website visibility</span>
                <span className="font-semibold text-slate-900">30 days</span>
                <span className="text-slate-400 font-normal">Website visibility</span>
                <span className="font-medium text-slate-700">30 days</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Plan cost</span>
                <span className="font-semibold text-slate-900">₹0</span>
                <span className="text-slate-400 font-normal">Plan cost</span>
                <span className="font-medium text-slate-700">₹0</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-3 pt-3 border-t border-slate-100 font-normal">
            <p className="text-[11px] text-slate-400 mt-2.5 pt-2.5 border-t border-slate-100 font-normal">
              Read-only defaults. Manage these limits centrally in Pricing Controls.
            </p>
          </div>

          {/* 7. Expiry Settings Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
          <div className="bg-white border border-slate-200/70 rounded-2xl p-4.5 shadow-none">
            <h5 className="text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-2.5">
              Expiry Settings
            </h5>
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoDowngrade}
                onChange={(e) => setAutoDowngrade(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <p className="text-xs font-semibold text-slate-900">Auto-downgrade after expiry</p>
                <p className="text-[11px] text-slate-400 leading-normal mt-0.5">
                <p className="text-xs font-medium text-slate-700">Auto-downgrade after expiry</p>
                <p className="text-[11px] text-slate-400 leading-normal mt-0.5 font-normal">
                  Automatically return to the Free Plan when the custom plan expires.
                </p>
              </div>
            </label>

            <button
              type="button"
              onClick={handleResetToFree}
              className="mt-4 w-full py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
              className="mt-3.5 w-full py-1.5 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Reset Account to Free Plan
            </button>
          </div>

          {/* 8. Account Details Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
            <div className="pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Account Details</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">HireShala account and access status</p>
          <div className="bg-white border border-slate-200/70 rounded-2xl p-4.5 shadow-none">
            <div className="pb-2.5 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-800">Account Details</h3>
              <p className="text-[11px] text-slate-400 mt-0.5 font-normal">HireShala account and access status</p>
            </div>

            <div className="space-y-2.5 text-xs pt-3">
            <div className="space-y-2 text-xs pt-2.5">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">Portal ID</span>
                <span className="font-semibold text-slate-900">{recruiter.uniqueId || 'HSR-001'}</span>
                <span className="text-slate-400 text-[11px] font-normal">Portal ID</span>
                <span className="font-medium text-slate-700">{recruiter.uniqueId || 'HSR-001'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">Account Type</span>
                <span className="font-semibold text-slate-900">Recruiter</span>
                <span className="text-slate-400 text-[11px] font-normal">Account Type</span>
                <span className="font-medium text-slate-700">Recruiter</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">Login Email</span>
                <span className="font-semibold text-slate-900 truncate max-w-[180px]">{recruiter.email}</span>
                <span className="text-slate-400 text-[11px] font-normal">Login Email</span>
                <span className="font-medium text-slate-700 truncate max-w-[180px]">{recruiter.email}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">Account Status</span>
                <span className={`font-semibold ${isBlocked ? 'text-rose-600' : 'text-emerald-600'}`}>
                <span className="text-slate-400 text-[11px] font-normal">Account Status</span>
                <span className={`font-medium ${isBlocked ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {isBlocked ? 'Blocked' : 'Active'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">Profile Status</span>
                <span className="font-semibold text-slate-900">{recruiter.status || 'Verification Pending'}</span>
                <span className="text-slate-400 text-[11px] font-normal">Profile Status</span>
                <span className="font-medium text-slate-700">{recruiter.status || 'Verification Pending'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[11px]">Last Login</span>
                <span className="font-semibold text-slate-900">{recruiter.lastLogin || '28 Oct 2026, 11:15'}</span>
                <span className="text-slate-400 text-[11px] font-normal">Last Login</span>
                <span className="font-medium text-slate-700">{recruiter.lastLogin || '28 Oct 2026, 11:15'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <StatusConfirmationModal
        isOpen={localConfirmation.isOpen}
        onClose={() => setLocalConfirmation((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={localConfirmation.onConfirm}
        actionType={localConfirmation.actionType}
        recruiter={recruiter}
        targetStatus={localConfirmation.targetStatus}
      />

      {/* Edit Recruiter Profile Modal (Image 1) */}
      {isEditProfileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs font-['Inter',sans-serif]">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] font-['Inter',sans-serif]">
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-[#0F172A]">Edit Recruiter Profile</h3>
            <div className="flex items-center justify-between px-6 pt-5 pb-3.5 border-b border-slate-100">
              <h3 className="text-base font-semibold text-slate-800">Edit Recruiter Profile</h3>
              <button
                type="button"
                onClick={() => setIsEditProfileOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
                <X size={17} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveProfile} className="p-6 space-y-4">
            <form onSubmit={handleSaveProfile} className="p-6 space-y-3.5">
              {/* Row 1: First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">First Name</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    value={profileForm.firstName}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, firstName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Last Name</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    value={profileForm.lastName}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, lastName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 2: Work Email & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Work Email</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    value={profileForm.workEmail}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, workEmail: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Phone Number</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={profileForm.phone}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 3: WhatsApp Number & Designation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">WhatsApp Number</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">WhatsApp Number</label>
                  <input
                    type="text"
                    value={profileForm.whatsapp}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, whatsapp: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Designation</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Designation</label>
                  <input
                    type="text"
                    value={profileForm.designation}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, designation: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 4: Employee ID & Work Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Employee ID</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Employee ID</label>
                  <input
                    type="text"
                    value={profileForm.employeeId}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, employeeId: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Work Location</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Work Location</label>
                  <input
                    type="text"
                    value={profileForm.location}
                    onChange={(e) =>
                      setProfileForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 5: LinkedIn Profile URL */}
              <div>
                <label className="block text-xs font-bold text-[#1E293B] mb-1.5">LinkedIn Profile URL</label>
                <label className="block text-xs font-medium text-slate-600 mb-1">LinkedIn Profile URL</label>
                <input
                  type="text"
                  value={profileForm.linkedinUrl}
                  onChange={(e) =>
                    setProfileForm((prev) => ({ ...prev, linkedinUrl: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3">
              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(false)}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                  className="px-4 py-2 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
                  className="px-4.5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Company Information Modal (Image 2) */}
      {isEditCompanyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs font-['Inter',sans-serif]">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] font-['Inter',sans-serif]">
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100 shrink-0">
              <h3 className="text-lg font-bold text-[#0F172A]">Edit Company Information</h3>
            <div className="flex items-center justify-between px-6 pt-5 pb-3.5 border-b border-slate-100 shrink-0">
              <h3 className="text-base font-semibold text-slate-800">Edit Company Information</h3>
              <button
                type="button"
                onClick={() => setIsEditCompanyOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
                <X size={17} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveCompany} className="p-6 space-y-4 overflow-y-auto flex-1">
            <form onSubmit={handleSaveCompany} className="p-6 space-y-3.5 overflow-y-auto flex-1">
              {/* Row 1: Company Name & Official Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Company Name</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={companyForm.company}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, company: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Official Email</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Official Email</label>
                  <input
                    type="email"
                    required
                    value={companyForm.officialEmail}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, officialEmail: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 2: Contact Number & WhatsApp Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Contact Number</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Contact Number</label>
                  <input
                    type="text"
                    value={companyForm.contactNumber}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, contactNumber: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">WhatsApp Number</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">WhatsApp Number</label>
                  <input
                    type="text"
                    placeholder="Enter WhatsApp number"
                    value={companyForm.whatsappNumber}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 3: Website URL & LinkedIn Company Page */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Website URL</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Website URL</label>
                  <input
                    type="text"
                    value={companyForm.websiteUrl}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, websiteUrl: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">LinkedIn Company Page</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">LinkedIn Company Page</label>
                  <input
                    type="text"
                    value={companyForm.linkedinCompanyPage}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, linkedinCompanyPage: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 4: Instagram Profile & Registration Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Instagram Profile</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Instagram Profile</label>
                  <input
                    type="text"
                    placeholder="Enter Instagram URL"
                    value={companyForm.instagramProfile}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, instagramProfile: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Registration Number</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Registration Number</label>
                  <input
                    type="text"
                    value={companyForm.registrationNumber}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, registrationNumber: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 5: CIN Number & Year Founded */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">CIN Number</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">CIN Number</label>
                  <input
                    type="text"
                    placeholder="Enter CIN"
                    value={companyForm.cinNumber}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, cinNumber: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Year Founded</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Year Founded</label>
                  <input
                    type="text"
                    placeholder="Enter year"
                    value={companyForm.yearFounded}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, yearFounded: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 6: Company Size & Headquarters / Work Mode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Company Size</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Company Size</label>
                  <select
                    value={companyForm.companySize}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, companySize: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-white cursor-pointer text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none bg-white cursor-pointer text-slate-700 font-normal"
                  >
                    <option value="Not provided">Not provided</option>
                    <option value="1–10 employees">1–10 employees</option>
                    <option value="11–50 employees">11–50 employees</option>
                    <option value="51–200 employees">51–200 employees</option>
                    <option value="201–500 employees">201–500 employees</option>
                    <option value="500+ employees">500+ employees</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Headquarters / Work Mode</label>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Headquarters / Work Mode</label>
                  <input
                    type="text"
                    value={companyForm.headquarters}
                    onChange={(e) =>
                      setCompanyForm((prev) => ({ ...prev, headquarters: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 7: Full Company Address */}
              <div>
                <label className="block text-xs font-bold text-[#1E293B] mb-1.5">Full Company Address</label>
                <label className="block text-xs font-medium text-slate-600 mb-1">Full Company Address</label>
                <textarea
                  rows={3}
                  value={companyForm.fullCompanyAddress}
                  onChange={(e) =>
                    setCompanyForm((prev) => ({ ...prev, fullCompanyAddress: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-y text-slate-800"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none resize-y text-slate-700 font-normal"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3">
              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditCompanyOpen(false)}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                  className="px-4 py-2 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
                  className="px-4.5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                >
                  Save Company Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Credit Plan Modal (Image 3) */}
      {isEditCustomModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs font-['Inter',sans-serif]">
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] font-['Inter',sans-serif]">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
              <h3 className="text-lg font-bold text-[#0F172A]">Custom Credit Plan</h3>
            <div className="flex items-center justify-between px-6 pt-5 pb-2.5">
              <h3 className="text-base font-semibold text-slate-800">Custom Credit Plan</h3>
              <button
                type="button"
                onClick={() => setIsEditCustomModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
                <X size={17} />
              </button>
            </div>

            <p className="px-6 text-xs text-slate-500 font-normal leading-relaxed">
            <p className="px-6 text-xs text-slate-400 font-normal leading-relaxed">
              These custom limits apply only to this recruiter. Default Free Plan Limits remain read-only.
            </p>

            {/* Form */}
            <form onSubmit={handleSaveCustomPlan} className="p-6 space-y-4">
            <form onSubmit={handleSaveCustomPlan} className="p-6 space-y-3.5">
              {/* Row 1: Monthly Job Post Limit & Applications Per Job */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Monthly Job Post Limit
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={customPlanForm.monthlyJobLimit}
                    onChange={(e) =>
                      setCustomPlanForm((prev) => ({ ...prev, monthlyJobLimit: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Applications Per Job
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={customPlanForm.applicationsPerJob}
                    onChange={(e) =>
                      setCustomPlanForm((prev) => ({ ...prev, applicationsPerJob: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 2: Website Visibility (Days) & Plan Price (₹) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Website Visibility (Days)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={customPlanForm.visibilityDays}
                    onChange={(e) =>
                      setCustomPlanForm((prev) => ({ ...prev, visibilityDays: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Plan Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={customPlanForm.planPrice}
                    onChange={(e) =>
                      setCustomPlanForm((prev) => ({ ...prev, planPrice: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Row 3: Plan Start Date & Plan Expiry Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Plan Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={customPlanForm.startDate}
                    onChange={(e) =>
                      setCustomPlanForm((prev) => ({ ...prev, startDate: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1E293B] mb-1.5">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Plan Expiry Date
                  </label>
                  <input
                    type="date"
                    required
                    value={customPlanForm.expiryDate}
                    onChange={(e) =>
                      setCustomPlanForm((prev) => ({ ...prev, expiryDate: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3">
              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditCustomModalOpen(false)}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                  className="px-4 py-2 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
                  className="px-4.5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                >
                  Save Custom Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


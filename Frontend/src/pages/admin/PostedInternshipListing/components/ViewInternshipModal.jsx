import React from 'react';
import {
    X,
    Briefcase,
    Clock,
    Wallet,
    MapPin,
    Monitor,
    Calendar,
    Mail,
    Phone,
    ExternalLink,
    Check
} from 'lucide-react';
import Modal from '../../../../components/Common_ui/Modal/Modal';

const getSkillsList = (skills) => {
    if (Array.isArray(skills) && skills.length > 0) {
        return skills;
    }
    if (typeof skills === 'string' && skills.trim()) {
        return skills.split(',').map(s => s.trim());
    }
    return ['Figma', 'Prototyping', 'UX Research'];
};

const ViewInternshipModal = ({ isOpen, onClose, internship, onStatusChange }) => {
    if (!internship) return null;

    const getStatusBadge = (status) => {
        const s = status?.toLowerCase() || '';
        if (s === 'live' || s === 'approved') {
            return (
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold text-[#16A34A] bg-[#DCFCE7]/70 border border-[#86EFAC]">
                    Approved
                </span>
            );
        }
        if (s === 'pending' || s === 'on hold') {
            return (
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold text-[#D97706] bg-[#FEF3C7] border border-[#FDE68A]">
                    Pending
                </span>
            );
        }
        return (
            <span className="px-3 py-0.5 rounded-full text-xs font-semibold text-[#DC2626] bg-[#FEE2E2] border border-[#FCA5A5]">
                Rejected
            </span>
        );
    };

    const itemId = internship.id || internship._id;
    const title = internship.title || internship.internshipTitle || 'Internship Details';
    const department = internship.department || internship.category || 'Design';
    const companyName = internship.company || internship.companyName || 'Company';
    const companyInitial = companyName.charAt(0).toUpperCase();
    const companyWebsite = internship.companyWebsite || internship.website || `${companyName.toLowerCase().replace(/\s+/g, '')}.com`;
    const skills = getSkillsList(internship.skills);

    const recruiter = internship.recruiter || {
        name: internship.recruiterName || 'Priya Sharma',
        role: internship.recruiterRole || 'Senior Recruiter',
        email: internship.recruiterEmail || `contact@${companyWebsite}`,
        phone: internship.recruiterPhone || '+91 98765 43210'
    };

    const recruiterInitials = (recruiter.name || 'HR')
        .split(' ')
        .map(n => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            maxWidth="max-w-lg"
            rounded="rounded-xl"
        >
            <div className="flex flex-col w-full h-[min(47.1875rem,88vh)] bg-white overflow-hidden rounded-xl border border-slate-200">
                {/* Fixed Top Header */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 shrink-0 bg-white">
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">Internship Details</h2>
                    <div className="flex items-center gap-2.5">
                        {getStatusBadge(internship.status)}
                        <button
                            onClick={onClose}
                            className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                            aria-label="Close modal"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Scrollable Content Body (Without visible scrollbar) */}
                <div className="px-5 py-4 overflow-y-auto flex-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    {/* Company Header Card */}
                    <div className="border border-slate-200/90 rounded-xl p-3 flex items-center gap-3 bg-white">
                        <div className="w-10 h-10 rounded-full bg-[#0052FF] text-white font-bold text-base flex items-center justify-center shrink-0">
                            {companyInitial}
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                                <span className="font-bold text-slate-900 text-sm leading-tight">{companyName}</span>
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-[#1A73E8] bg-[#E8F0FE] border border-[#C2E7FF] px-2 py-0.5 rounded-full">
                                    <Check className="w-2.5 h-2.5 text-[#1A73E8]" strokeWidth={3} />
                                    Verified
                                </span>
                            </div>
                            <a
                                href={`https://${companyWebsite}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[11px] text-[#2563EB] hover:underline flex items-center gap-1 mt-0.5"
                            >
                                <span className="text-[11px]">🌐</span>
                                <span>{companyWebsite}</span>
                            </a>
                        </div>
                    </div>

                    {/* Title & Description */}
                    <div className="mt-3.5">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                            {internship.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed">
                            {internship.description || "Design intuitive payment experiences for millions of users across India."}
                        </p>
                    </div>

                    {/* INTERNSHIP INFORMATION */}
                    <div className="mt-4">
                        <h4 className="text-[10px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                            INTERNSHIP INFORMATION
                        </h4>
                        <div className="border border-slate-200/90 rounded-lg overflow-hidden divide-y divide-slate-100 bg-white">
                            <div className="px-3 py-2 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-slate-500 font-medium">
                                    <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                                    Category
                                </span>
                                <span className="font-bold text-slate-800">
                                    {internship.department || "Design"}
                                </span>
                            </div>
                            <div className="px-3 py-2 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-slate-500 font-medium">
                                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                                    Duration
                                </span>
                                <span className="font-bold text-slate-800">
                                    {internship.duration || "3 Months"}
                                </span>
                            </div>
                            <div className="px-3 py-2 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-slate-500 font-medium">
                                    <Wallet className="w-3.5 h-3.5 text-slate-400" />
                                    Stipend
                                </span>
                                <span className="font-bold text-slate-800">
                                    {internship.stipend || "₹15,000/mo"}
                                </span>
                            </div>
                            <div className="px-3 py-2 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-slate-500 font-medium">
                                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                    Location
                                </span>
                                <span className="font-bold text-slate-800">
                                    {internship.location || "Bangalore"}
                                </span>
                            </div>
                            <div className="px-3 py-2 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-slate-500 font-medium">
                                    <Monitor className="w-3.5 h-3.5 text-slate-400" />
                                    Mode
                                </span>
                                <span className="font-bold text-slate-800">
                                    {internship.mode || "Remote"}
                                </span>
                            </div>
                            <div className="px-3 py-2 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-slate-500 font-medium">
                                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                    Deadline
                                </span>
                                <span className="font-bold text-slate-800">
                                    {internship.deadline || "Jul 31, 2025"}
                                </span>
                            </div>
                            <div className="px-3 py-2 flex items-center justify-between text-xs">
                                <span className="flex items-center gap-2 text-slate-500 font-medium">
                                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                    Posted
                                </span>
                                <span className="font-bold text-slate-800">
                                    {internship.postedDate || "Jun 28, 2025"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* SKILLS REQUIRED */}
                    <div className="mt-4">
                        <h4 className="text-[10px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                            SKILLS REQUIRED
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                            {skills.map((skill, index) => (
                                <span
                                    key={`skill-${skill}-${index}`}
                                    className="px-3 py-0.5 rounded-full text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] border border-[#BFDBFE]"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* RECRUITER INFORMATION */}
                    <div className="mt-4 pb-2">
                        <h4 className="text-[10px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                            RECRUITER INFORMATION
                        </h4>
                        <div className="border border-slate-200/90 rounded-lg p-3 bg-white">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-[#5046E5] text-white flex items-center justify-center font-bold text-xs shrink-0">
                                    {recruiterInitials}
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-slate-900 text-xs sm:text-sm leading-tight">{recruiter.name}</span>
                                    <span className="text-[11px] text-slate-400">{recruiter.role}</span>
                                </div>
                            </div>
                            <div className="space-y-1 mt-2 text-xs text-slate-500">
                                <div className="flex items-center gap-2">
                                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                    <span>{recruiter.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                    <span>{recruiter.phone}</span>
                                </div>
                            </div>
                            <button
                                type="button"
                                className="flex items-center gap-1 text-xs text-[#2563EB] font-semibold mt-2 hover:underline cursor-pointer"
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                View Company Profile
                            </button>
                        </div>
                    </div>
                </div>

                {/* Fixed Bottom Action Buttons Footer */}
                <div className="px-5 py-3.5 border-t border-slate-100 bg-white shrink-0 flex items-center gap-3 shadow-xs">
                    <button
                        type="button"
                        onClick={() => {
                            if (onStatusChange) onStatusChange(itemId, 'Deleted');
                            onClose();
                        }}
                        className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 bg-white font-bold text-xs sm:text-sm text-[#EF4444] hover:bg-red-50 hover:border-red-200 transition-colors cursor-pointer text-center"
                    >
                        Reject
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            if (onStatusChange) onStatusChange(itemId, 'Pending');
                            onClose();
                        }}
                        className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 bg-white font-bold text-xs sm:text-sm text-[#2563EB] hover:bg-blue-50 hover:border-blue-200 transition-colors cursor-pointer text-center"
                    >
                        On Hold
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            if (onStatusChange) onStatusChange(itemId, 'Live');
                            onClose();
                        }}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-[#0B57D0] hover:bg-[#0842A0] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer text-center shadow-xs"
                    >
                        Approve
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default ViewInternshipModal;

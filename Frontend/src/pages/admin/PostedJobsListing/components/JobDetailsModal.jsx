import React from 'react';
import { 
    BadgeCheck, Globe, Briefcase, Clock, 
    Banknote, MapPin, Monitor, Calendar, 
    CalendarDays, Mail, Phone, ExternalLink 
} from 'lucide-react';

const JobDetailsModal = ({ job, onClose }) => {
    if (!job) return null;

    const getStatusStyle = (status) => {
        if (status === 'Live') return 'text-green-600 border-green-200 bg-green-50';
        if (status === 'Pending') return 'text-orange-600 border-orange-200 bg-orange-50';
        if (status === 'Closed' || status === 'Delete') return 'text-red-600 border-red-200 bg-red-50';
        return 'text-slate-600 border-slate-200 bg-slate-50';
    };

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 sm:p-0" 
            onClick={onClose}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    onClose();
                }
            }}
        >
            {/* Modal Container */}
            <div 
                className="relative w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[95vh]" 
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                tabIndex={-1}
                onKeyDown={(e) => e.stopPropagation()}
            >
                
                {/* Header */}
                <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-100 shrink-0">
                    <h2 className="text-xl font-bold text-slate-800">Job Details</h2>
                    <div className="flex items-center gap-3">
                        <span className={`px-3 py-0.5 text-sm font-bold border rounded-full uppercase ${getStatusStyle(job.status)}`}>
                            {job.status}
                        </span>
                    </div>
                </div>

                {/* Body - Without scrollbar */}
                <div className="flex-1 px-4 sm:px-6 py-4 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {/* Company Info Box */}
                    <div className="flex items-center gap-3 p-3 mb-4 border border-slate-100 rounded-xl bg-slate-50/50">
                        {/* Company Logo Placeholder */}
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-lg flex-shrink-0" style={{ background: 'linear-gradient(135deg, #1A56DB 0%, #0E2E75 100%)' }}>
                            {job.company ? job.company.charAt(0) : 'H'}
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-0.5">
                                <h3 className="text-base font-bold text-slate-800">{(job.company !== 'Hireshala Partner' ? job.company : null) || 'Hireshala'}</h3>
                                {job.isVerified && (
                                    <span className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-200 rounded-full">
                                        <BadgeCheck className="w-3 h-3" />
                                        Verified
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-600 cursor-pointer">
                                <Globe className="w-3.5 h-3.5" />
                                <span>{job.website || 'website.com'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Job Title & Description */}
                    <div className="mb-4">
                        <h1 className="text-xl font-bold text-slate-800 mb-1">{job.jobTitle}</h1>
                        <p className="text-sm text-slate-600 leading-snug">
                            {job.description || 'No description provided.'}
                        </p>
                    </div>

                    {/* Job Information */}
                    <div className="mb-5">
                        <h4 className="text-[11px] font-bold text-[#28395B] tracking-wider mb-2 uppercase">Job Information</h4>
                        <div className="border border-slate-100 rounded-xl overflow-hidden">
                            {[
                                { icon: Briefcase, label: 'Category', value: job.category },
                                { icon: Clock, label: 'Experience', value: job.experience },
                                { icon: Banknote, label: 'Package', value: job.package },
                                { icon: MapPin, label: 'Location', value: job.location },
                                { icon: Monitor, label: 'Mode', value: job.mode ? job.mode.charAt(0).toUpperCase() + job.mode.slice(1) : job.workMode || 'Onsite' },
                                { icon: Calendar, label: 'Deadline', value: job.deadline },
                                { icon: CalendarDays, label: 'Posted', value: job.postedDate },
                            ].map((item, index, arr) => (
                                <div key={item.label} className={`flex items-center justify-between p-2 sm:px-4 ${index !== arr.length - 1 ? 'border-b border-slate-100' : ''}`}>
                                    <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                                        <item.icon className="w-3.5 h-3.5 shrink-0" />
                                        <span>{item.label}</span>
                                    </div>
                                    <span className="text-xs sm:text-sm font-semibold text-slate-700 text-right ml-2">{item.value || 'N/A'}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills Required */}
                    <div className="mb-5">
                        <h4 className="text-[11px] font-bold text-[#28395B] tracking-wider mb-2 uppercase">Skills Required</h4>
                        <div className="flex flex-wrap gap-1.5">
                            {job.skillsRequired?.map((skill) => (
                                <span key={skill} className="px-2.5 py-1 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-100 rounded-full">
                                    {skill}
                                </span>
                            ))}
                            {(!job.skillsRequired || job.skillsRequired.length === 0) && (
                                <span className="text-xs text-slate-500">No specific skills listed.</span>
                            )}
                        </div>
                    </div>

                    {/* Recruiter Information */}
                    <div className="mb-2">
                        <h4 className="text-[11px] font-bold text-[#28395B] tracking-wider mb-2 uppercase">Recruiter Information</h4>
                        <div className="p-3 border border-slate-100 rounded-xl bg-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                                    {job.recruiter?.name ? job.recruiter.name.split(' ').map(n => n[0]).join('') : 'R'}
                                </div>
                                <div className="flex-1">
                                    <div className="font-bold text-slate-800 text-sm leading-tight">{job.recruiter?.name || 'Unknown'}</div>
                                    <div className="text-[11px] text-slate-500">{job.recruiter?.role || 'Recruiter'}</div>
                                </div>
                            </div>
                            
                            <div className="space-y-1.5 w-full sm:w-auto text-left sm:text-right pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                                <div className="flex items-center justify-start sm:justify-end gap-2 text-xs text-slate-600">
                                    <Mail className="w-3.5 h-3.5 text-slate-400 sm:order-last" />
                                    <span className="truncate">{job.recruiter?.email || 'N/A'}</span>
                                </div>
                                <div className="flex items-center justify-start sm:justify-end gap-2 text-xs text-slate-600">
                                    <Phone className="w-3.5 h-3.5 text-slate-400 sm:order-last" />
                                    <span>{job.recruiter?.phone || 'N/A'}</span>
                                </div>
                                <div className="pt-1 flex justify-start sm:justify-end">
                                    <button className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                                        View Company Profile
                                        <ExternalLink className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-slate-100 bg-slate-50/50 flex flex-row items-center justify-between gap-2 sm:gap-4 shrink-0">
                    <button 
                        className="w-full flex-1 px-2 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-red-600 bg-white border border-slate-200 rounded-full hover:bg-red-50 transition-colors whitespace-nowrap"
                        onClick={onClose}
                    >
                        Reject
                    </button>
                    <button 
                        className="w-full flex-1 px-2 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-blue-600 bg-white border border-slate-200 rounded-full hover:bg-blue-50 transition-colors whitespace-nowrap"
                        onClick={onClose}
                    >
                        On Hold
                    </button>
                    <button 
                        className="w-full flex-1 px-2 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white rounded-full shadow-sm hover:opacity-90 transition-opacity whitespace-nowrap"
                        style={{ background: 'linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)' }}
                        onClick={onClose}
                    >
                        Approve
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JobDetailsModal;

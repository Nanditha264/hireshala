import React from "react";
import {
    User,
    Mail,
    Briefcase,
    MapPin,
    Fingerprint,
    Building2,
    Pencil,
} from "lucide-react";

const PERSONAL_INFO = {
    fullName: "Abhishek Upadhye",
    email: "Abhi@gmail.com",
    role: "Senior Administrator",
    address: "Bhopal, Madhya Pradesh",
    employeeId: "ADM-2023-049",
    department: "System Administration",
};

const PersonalInfoCard = () => {
    return (
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-xs">
            {/* Card Header */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EEF4FF] text-[#0052D4] flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-[#0052D4]" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                        Personal Information
                    </h2>
                </div>

                <button
                    type="button"
                    className="w-[82px] h-[30px] rounded-[6px] border border-[#2563EB] text-[#2563EB] font-medium text-sm py-[4px] px-[12px] flex items-center justify-center gap-1.5 transition-all cursor-default"
                >
                    <Pencil className="w-3.5 h-3.5 text-[#2563EB] stroke-[2.2]" />
                    <span>Edit</span>
                </button>
            </div>

            {/* Info Fields Grid: 2 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-12 mt-6">
                {/* Column 1 */}
                <div className="space-y-5">
                    {/* Full Name */}
                    <div className="flex items-start gap-3.5">
                        <User className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Full Name
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {PERSONAL_INFO.fullName}
                            </span>
                        </div>
                    </div>

                    {/* Email Address */}
                    <div className="flex items-start gap-3.5">
                        <Mail className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Email Address
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {PERSONAL_INFO.email}
                            </span>
                        </div>
                    </div>

                    {/* Role */}
                    <div className="flex items-start gap-3.5">
                        <Briefcase className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Role
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {PERSONAL_INFO.role}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Column 2 */}
                <div className="space-y-5">
                    {/* Address */}
                    <div className="flex items-start gap-3.5">
                        <MapPin className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Address
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {PERSONAL_INFO.address}
                            </span>
                        </div>
                    </div>

                    {/* Employee ID */}
                    <div className="flex items-start gap-3.5">
                        <Fingerprint className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Employee ID
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {PERSONAL_INFO.employeeId}
                            </span>
                        </div>
                    </div>

                    {/* Department */}
                    <div className="flex items-start gap-3.5">
                        <Building2 className="w-4.5 h-4.5 text-slate-400 mt-1 shrink-0" />
                        <div>
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                Department
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-[15px] mt-0.5 block">
                                {PERSONAL_INFO.department}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalInfoCard;

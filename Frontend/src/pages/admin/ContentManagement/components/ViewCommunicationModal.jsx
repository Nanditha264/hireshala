import React from "react";
import {
    X,
    Megaphone,
    GraduationCap,
    Calendar,
    FileText,
    User,
    Tag,
    Bookmark,
    Pencil,
} from "lucide-react";

const ViewCommunicationModal = ({ isOpen, onClose, item }) => {
    if (!isOpen || !item) return null;

    const AudienceIcon = item.audienceIcon || GraduationCap;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
            {/* Modal Container */}
            <div className="bg-white w-full max-w-[620px] rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">

                {/* Header */}
                <div className="flex items-center justify-between p-6 pb-4 border-b border-slate-100">
                    <h3 className="font-bold text-slate-900 text-xl leading-snug">
                        Platform Communication Details
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-6 max-h-[72vh] overflow-y-auto">

                    {/* Top Banner Card */}
                    <div className="bg-[#F8FAFC] border border-slate-200/70 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-2xs">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-blue-100 flex items-center justify-center text-[#005DF6] shrink-0 shadow-2xs">
                            <Megaphone className="w-6 h-6 text-[#005DF6]" />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 text-base sm:text-[17px] leading-snug">
                                {item.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
                                {item.subtitle}
                            </p>
                        </div>
                    </div>

                    {/* Key-Value Details Rows */}
                    <div className="space-y-0.5 divide-y divide-slate-100/90 text-sm">

                        {/* AUDIENCE */}
                        <div className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 text-[#737784] font-bold text-xs tracking-wider uppercase shrink-0 w-40">
                                <AudienceIcon className="w-4 h-4 text-[#737784]" />
                                <span>AUDIENCE</span>
                            </div>
                            <span className="font-bold text-slate-900 text-sm text-right">
                                {item.audience}
                            </span>
                        </div>

                        {/* DATE */}
                        <div className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 text-[#737784] font-bold text-xs tracking-wider uppercase shrink-0 w-40">
                                <Calendar className="w-4 h-4 text-[#737784]" />
                                <span>DATE</span>
                            </div>
                            <span className="font-medium text-slate-800 text-sm text-right">
                                {item.date}
                            </span>
                        </div>

                        {/* DESCRIPTION */}
                        <div className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 text-[#737784] font-bold text-xs tracking-wider uppercase shrink-0 w-40">
                                <FileText className="w-4 h-4 text-[#737784]" />
                                <span>DESCRIPTION</span>
                            </div>
                            <span className="font-medium text-slate-800 text-sm text-right">
                                {item.subtitle || "Priority High - System Alert"}
                            </span>
                        </div>

                        {/* POSTED BY */}
                        <div className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 text-[#737784] font-bold text-xs tracking-wider uppercase shrink-0 w-40">
                                <User className="w-4 h-4 text-[#737784]" />
                                <span>POSTED BY</span>
                            </div>
                            <span className="font-medium text-slate-800 text-sm text-right">
                                Admin
                            </span>
                        </div>

                        {/* CATEGORY */}
                        <div className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 text-[#737784] font-bold text-xs tracking-wider uppercase shrink-0 w-40">
                                <Tag className="w-4 h-4 text-[#737784]" />
                                <span>CATEGORY</span>
                            </div>
                            <span className="font-medium text-slate-800 text-sm text-right">
                                {item.subtitle?.includes("•")
                                    ? (item.subtitle.split("•")[1]?.trim() || "System Alert")
                                    : "System Alert"}
                            </span>
                        </div>

                        {/* STATUS */}
                        <div className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 text-[#737784] font-bold text-xs tracking-wider uppercase shrink-0 w-40">
                                <Bookmark className="w-4 h-4 text-[#737784]" />
                                <span>STATUS</span>
                            </div>
                            <div>
                                <span className="bg-[#DCFCE7] text-[#16A34A] text-xs font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]"></span>
                                    Active
                                </span>
                            </div>
                        </div>

                        {/* CREATED ON */}
                        <div className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 text-[#737784] font-bold text-xs tracking-wider uppercase shrink-0 w-40">
                                <Calendar className="w-4 h-4 text-[#737784]" />
                                <span>CREATED ON</span>
                            </div>
                            <span className="font-medium text-slate-800 text-sm text-right">
                                {item.date} 10:15 AM
                            </span>
                        </div>

                        {/* LAST UPDATED */}
                        <div className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5 text-[#737784] font-bold text-xs tracking-wider uppercase shrink-0 w-40">
                                <Pencil className="w-4 h-4 text-[#737784]" />
                                <span>LAST UPDATED</span>
                            </div>
                            <span className="font-medium text-slate-800 text-sm text-right">
                                {item.date} 10:15 AM
                            </span>
                        </div>

                    </div>

                    {/* Footer Actions */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="border border-slate-200 text-slate-700 font-bold text-sm px-6 py-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer shadow-2xs"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewCommunicationModal;

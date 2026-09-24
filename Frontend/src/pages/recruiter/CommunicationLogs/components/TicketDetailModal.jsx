import React from 'react';
import { X, Ticket, Folder, FileText, Calendar, Activity } from 'lucide-react';

export default function TicketDetailModal({ selectedTicket, onClose, getStatusBg, getStatusColor }) {
    if (!selectedTicket) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-sm overflow-y-auto">
            <div className="bg-[#F0F5FE] rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-blue-100/60 my-auto">
                {/* Modal Header */}
                <div className="bg-gradient-to-br from-[#B8D8FF] via-[#DCEBFF] to-[#F4F8FF] px-4 sm:px-6 pt-4.5 sm:pt-5 pb-4 relative shrink-0">
                    <button
                        onClick={onClose}
                        className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 p-1.5 text-slate-500 hover:text-slate-800 rounded-full hover:bg-white/40 transition-colors"
                    >
                        <X className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                    </button>

                    <span className="inline-block px-3 py-0.5 sm:px-3.5 sm:py-1 bg-[#D8E6FF] text-[#2563EB] rounded-full text-[11px] sm:text-xs font-bold mb-2 sm:mb-2.5 shadow-2xs">
                        {selectedTicket.id}
                    </span>

                    <div className="flex justify-between items-start gap-2 sm:gap-4 pr-6 sm:pr-8 min-w-0">
                        <div className="flex-1 min-w-0">
                            <h2 className="text-base sm:text-xl font-bold text-slate-900 leading-snug break-words [overflow-wrap:anywhere]">{selectedTicket.subject}</h2>
                            <p className="text-[#2563EB] text-xs font-semibold mt-1 break-words [overflow-wrap:anywhere]">{selectedTicket.category}</p>
                        </div>
                        <div className={`shrink-0 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase flex items-center gap-1 sm:gap-1.5 mt-0.5 bg-white shadow-xs border border-white/80 ${getStatusColor(selectedTicket.status)}`}>
                            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-current"></span>
                            {selectedTicket.status}
                        </div>
                    </div>
                </div>

                {/* Modal Body Container */}
                <div className="p-3 sm:p-5 overflow-y-auto flex-1 min-w-0">
                    {/* Unified Inner White Card */}
                    <div className="bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-5 border border-gray-100 shadow-xs space-y-3 sm:space-y-4 min-w-0 overflow-hidden">
                        {/* Ticket ID */}
                        <div className="flex flex-row items-center justify-between gap-2 sm:gap-4">
                            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#EEF4FF] text-blue-600 flex items-center justify-center shrink-0">
                                    <Ticket className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-600">Ticket ID</span>
                            </div>
                            <div className="text-xs sm:text-sm font-medium text-gray-900 text-right break-all min-w-0">{selectedTicket.id}</div>
                        </div>
                        <div className="border-b border-dotted border-gray-200" />

                        {/* Category */}
                        <div className="flex flex-row items-center justify-between gap-2 sm:gap-4">
                            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#F5F0FF] text-purple-600 flex items-center justify-center shrink-0">
                                    <Folder className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-600">Category</span>
                            </div>
                            <div className="text-xs sm:text-sm font-medium text-gray-900 text-right break-words [overflow-wrap:anywhere] min-w-0">{selectedTicket.category}</div>
                        </div>
                        <div className="border-b border-dotted border-gray-200" />

                        {/* Subject Summary */}
                        <div className="flex flex-col sm:flex-row items-start justify-between gap-1.5 sm:gap-4 min-w-0">
                            <div className="flex items-center gap-2.5 sm:gap-3 sm:w-44 shrink-0">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#ECFDF5] text-emerald-600 flex items-center justify-center shrink-0">
                                    <FileText className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-600">Subject Summary</span>
                            </div>
                            <div className="w-full sm:flex-1 text-xs sm:text-sm font-medium text-gray-900 leading-snug sm:pt-1 break-words [overflow-wrap:anywhere] min-w-0">{selectedTicket.subject}</div>
                        </div>
                        <div className="border-b border-dotted border-gray-200" />

                        {/* Detailed Description */}
                        <div className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-4 min-w-0">
                            <div className="flex items-center gap-2.5 sm:gap-3 sm:w-44 shrink-0">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#FFFBEB] text-amber-600 flex items-center justify-center shrink-0">
                                    <Calendar className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-600">Detailed Description</span>
                            </div>
                            <div className="w-full sm:flex-1 border border-blue-100 bg-white rounded-xl p-3 text-xs sm:text-sm text-gray-700 leading-relaxed shadow-2xs break-words [overflow-wrap:anywhere] min-w-0 overflow-hidden">
                                {selectedTicket.desc}
                            </div>
                        </div>
                        <div className="border-b border-dotted border-gray-200" />

                        {/* Status */}
                        <div className="flex flex-row items-center justify-between gap-2 sm:gap-4">
                            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#EEF4FF] text-blue-600 flex items-center justify-center shrink-0">
                                    <Activity className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-600">Status</span>
                            </div>
                            <div>
                                <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase ${getStatusColor(selectedTicket.status)}`}>
                                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                                    {selectedTicket.status}
                                </span>
                            </div>
                        </div>
                        <div className="border-b border-dotted border-gray-200" />

                        {/* Raised on */}
                        <div className="flex flex-row items-center justify-between gap-2 sm:gap-4">
                            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#FEF2F2] text-rose-500 flex items-center justify-center shrink-0">
                                    <Calendar className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-600">Raised on</span>
                            </div>
                            <div className="text-xs sm:text-sm font-medium text-gray-900 text-right">{selectedTicket.date}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

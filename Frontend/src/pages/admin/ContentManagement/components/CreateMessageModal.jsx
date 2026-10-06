import React, { useState } from "react";
import { X, ChevronDown, Paperclip } from "lucide-react";

const CreateMessageModal = ({ isOpen, onClose }) => {
    const [title, setTitle] = useState("");
    const [targetAudience, setTargetAudience] = useState("Student & Job Seekers");
    const [message, setMessage] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);

    if (!isOpen) return null;

    const handleAttachmentChange = (evt) => {
        const file = evt.target.files?.[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleSendMessageSubmit = (evt) => {
        evt.preventDefault();
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-10 sm:pt-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
            {/* Modal Container */}
            <div className="bg-white w-full max-w-[620px] rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-auto sm:my-8 flex flex-col max-h-[88vh] sm:max-h-[90vh] animate-in fade-in zoom-in-95 duration-150">

                {/* Header */}
                <div className="flex items-start justify-between p-4 sm:p-6 pb-3 sm:pb-4 border-b border-slate-100 shrink-0 bg-white">
                    <div>
                        <h3 className="font-bold text-slate-900 text-lg sm:text-xl leading-snug">
                            Create New Message
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Send a notification or announcement to users.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSendMessageSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1">

                    {/* Title */}
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label htmlFor="create-msg-title" className="block text-xs font-bold text-slate-800">
                                Title
                            </label>
                            <span className="text-xs text-slate-400 font-normal">
                                {title.length}/100
                            </span>
                        </div>
                        <input
                            id="create-msg-title"
                            type="text"
                            maxLength={100}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Summer Placement Drive 2026 Registrations Open"
                            className="w-full border border-slate-200 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all"
                        />
                    </div>

                    {/* Target Audience */}
                    <div>
                        <label htmlFor="create-msg-audience" className="block text-xs font-bold text-slate-800 mb-1.5">
                            Target Audience
                        </label>
                        <div className="relative">
                            <select
                                id="create-msg-audience"
                                value={targetAudience}
                                onChange={(e) => setTargetAudience(e.target.value)}
                                className="w-full appearance-none border border-slate-200 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-slate-800 bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer pr-10"
                            >
                                <option value="Student & Job Seekers">Student & Job Seekers</option>
                                <option value="Premium Members">Premium Members</option>
                                <option value="Recruiters">Recruiters</option>
                                <option value="All Users">All Users</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-slate-600 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <p className="text-[11px] sm:text-xs text-slate-400 mt-1 font-normal">
                            Choose the group of users
                        </p>
                    </div>

                    {/* Message */}
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label htmlFor="create-msg-body" className="block text-xs font-bold text-slate-800">
                                Message
                            </label>
                            <span className="text-xs text-slate-400 font-normal">
                                {message.length}/2000
                            </span>
                        </div>
                        <textarea
                            id="create-msg-body"
                            rows={3}
                            maxLength={2000}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Registrations are now open for 150+ top tech companies. Upload your updated resume before Aug 5th."
                            className="w-full border border-slate-200 rounded-xl p-3 sm:p-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                        ></textarea>
                    </div>

                    {/* Attachment (Optional) */}
                    <div>
                        <span className="block text-xs font-bold text-slate-800 mb-1.5">
                            Attachment (Optional)
                        </span>
                        <label htmlFor="create-msg-attachment" className="border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-blue-50/20 rounded-2xl p-4 sm:p-6 text-center flex flex-col items-center justify-center cursor-pointer transition-all">
                            <input
                                id="create-msg-attachment"
                                type="file"
                                accept=".pdf,.png,.jpg,.jpeg"
                                onChange={handleAttachmentChange}
                                className="hidden"
                            />
                            <Paperclip className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 mb-1.5 rotate-45" />
                            {selectedFile ? (
                                <p className="text-xs font-bold text-blue-600 truncate max-w-[200px] sm:max-w-[240px]">
                                    {selectedFile.name}
                                </p>
                            ) : (
                                <p className="text-xs font-medium text-slate-600">
                                    Drag & drop file here or{" "}
                                    <span className="text-blue-600 font-bold hover:underline">
                                        Browse
                                    </span>
                                </p>
                            )}
                            <p className="text-[11px] sm:text-xs text-slate-400 mt-1 font-normal">
                                PDF, PNG, JPG up to 5MB
                            </p>
                        </label>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-3.5 sm:pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-4 sm:mt-6 shrink-0 bg-white">
                        <button
                            type="button"
                            onClick={() => {
                                setTitle("");
                                setMessage("");
                                setSelectedFile(null);
                            }}
                            className="text-red-500 hover:text-red-600 font-bold text-xs sm:text-sm cursor-pointer transition-colors"
                        >
                            Delete
                        </button>
                        <div className="flex items-center gap-2 sm:gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="border border-slate-200 text-slate-700 font-bold text-xs sm:text-sm px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="bg-[linear-gradient(180deg,#003996_0%,#005DF6_100%)] hover:opacity-95 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer shadow-xs whitespace-nowrap"
                            >
                                Public Notification
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateMessageModal;

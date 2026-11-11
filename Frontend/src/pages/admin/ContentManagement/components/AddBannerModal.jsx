import { useState, useRef } from "react";
import { X, PlusCircle, Image as ImageIcon, ChevronDown, Calendar, Save } from "lucide-react";

const AddBannerModal = ({ isOpen, onClose }) => {
    const [portalType, setPortalType] = useState("");
    const [bannerTitle, setBannerTitle] = useState("");
    const [linkUrl, setLinkUrl] = useState("");
    const [displayOrder, setDisplayOrder] = useState("1");
    const [status, setStatus] = useState("Active");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);

    const startDateRef = useRef(null);
    const endDateRef = useRef(null);

    if (!isOpen) return null;

    const handleOpenStartDatePicker = () => {
        if (startDateRef.current) {
            try {
                startDateRef.current.showPicker();
            } catch (err) {
                console.debug("Start date picker unavailable:", err);
                startDateRef.current.focus();
            }
        }
    };

    const handleOpenEndDatePicker = () => {
        if (endDateRef.current) {
            try {
                endDateRef.current.showPicker();
            } catch (err) {
                console.debug("End date picker unavailable:", err);
                endDateRef.current.focus();
            }
        }
    };

    const handleBannerImageUpload = (event) => {
        const uploadedFiles = event.target.files;
        if (uploadedFiles && uploadedFiles[0]) {
            setSelectedFile(uploadedFiles[0]);
        }
    };

    const handleSaveBannerForm = (event) => {
        event.preventDefault();
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-10 sm:pt-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
            {/* Modal Container */}
            <div className="bg-white w-full max-w-[620px] rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-auto sm:my-8 flex flex-col max-h-[88vh] sm:max-h-[90vh] animate-in fade-in zoom-in-95 duration-150">

                {/* Header */}
                <div className="flex items-start justify-between p-4 sm:p-6 pb-3 sm:pb-4 border-b border-slate-100 shrink-0 bg-white">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 bg-slate-50 shrink-0">
                            <PlusCircle className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-slate-700" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-snug">Add Banner</h3>
                            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                                Create a new banner and display it on the selected portal.
                            </p>
                        </div>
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
                <form onSubmit={handleSaveBannerForm} className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1">

                    {/* Portal Type */}
                    <div>
                        <label htmlFor="portal-type-select" className="block text-xs font-bold text-slate-800 mb-1.5">
                            Portal Type <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                id="portal-type-select"
                                value={portalType}
                                onChange={(e) => setPortalType(e.target.value)}
                                required
                                className="w-full appearance-none border border-blue-600 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer pr-10"
                            >
                                <option value="" disabled>
                                    Select portal type
                                </option>
                                <option value="Public Website">Public Website</option>
                                <option value="Student Portal">Student Portal</option>
                                <option value="Recruiter Portal">Recruiter Portal</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-slate-600 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>

                    {/* Banner Title */}
                    <div>
                        <label htmlFor="banner-title-input" className="block text-xs font-bold text-slate-800 mb-1.5">
                            Banner Title <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                id="banner-title-input"
                                type="text"
                                maxLength={100}
                                value={bannerTitle}
                                onChange={(e) => setBannerTitle(e.target.value)}
                                placeholder="Enter banner title"
                                required
                                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all pr-16"
                            />
                            <span className="text-xs text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                                {bannerTitle.length} / 100
                            </span>
                        </div>
                    </div>

                    {/* Grid Row: Banner Image & Link URL */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {/* Banner Image */}
                        <div>
                            <span className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                                Banner Image <span className="text-red-500">*</span>
                            </span>
                            <label htmlFor="banner-file-input" className="border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-blue-50/20 rounded-xl p-2.5 sm:p-4 text-center flex flex-col items-center justify-center cursor-pointer transition-all min-h-[110px] sm:min-h-[125px]">
                                <input
                                    id="banner-file-input"
                                    type="file"
                                    accept="image/png, image/jpeg, image/webp"
                                    onChange={handleBannerImageUpload}
                                    className="hidden"
                                />
                                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-md border border-slate-200 bg-white flex items-center justify-center mb-1 shadow-2xs">
                                    <ImageIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600" />
                                </div>
                                {selectedFile ? (
                                    <p className="text-[10px] sm:text-xs font-medium text-blue-700 truncate max-w-[120px] sm:max-w-[200px]">
                                        {selectedFile.name}
                                    </p>
                                ) : (
                                    <>
                                        <p className="text-[10px] sm:text-xs font-bold text-slate-800 leading-tight">
                                            Drag and drop an image here
                                        </p>
                                        <p className="text-[9.5px] sm:text-[11px] text-slate-500 font-normal">
                                            or click to upload
                                        </p>
                                    </>
                                )}
                                <p className="text-[9px] sm:text-[10px] text-slate-400 mt-1 font-normal leading-tight">
                                    Recommended: 1200 × 400 px (JPG, PNG, WebP)
                                </p>
                            </label>
                        </div>

                        {/* Link URL */}
                        <div>
                            <label htmlFor="link-url-input" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                                Link URL <span className="text-slate-400 font-normal">(Optional)</span>
                            </label>
                            <input
                                id="link-url-input"
                                type="url"
                                value={linkUrl}
                                onChange={(e) => setLinkUrl(e.target.value)}
                                placeholder="https://example.com"
                                className="w-full border border-slate-200 rounded-xl px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all"
                            />
                            <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1 font-normal leading-tight">
                                Enter a URL where users will be redirected when the banner is clicked.
                            </p>
                        </div>
                    </div>

                    {/* Grid Row: Display Order & Status */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {/* Display Order */}
                        <div>
                            <label htmlFor="display-order-input" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                                Display Order
                            </label>
                            <input
                                id="display-order-input"
                                type="number"
                                value={displayOrder}
                                onChange={(e) => setDisplayOrder(e.target.value)}
                                className="w-full border border-slate-200 rounded-xl px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all"
                            />
                            <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1 font-normal">
                                Lower numbers appear first.
                            </p>
                        </div>

                        {/* Status */}
                        <div>
                            <label htmlFor="status-select" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                                Status
                            </label>
                            <div className="relative">
                                <select
                                    id="status-select"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="w-full appearance-none border border-slate-200 rounded-xl pl-7 sm:pl-8 pr-8 sm:pr-10 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-slate-800 bg-white focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                                <span
                                    className={`w-2 h-2 rounded-full absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 pointer-events-none ${status === "Active" ? "bg-emerald-500" : "bg-slate-400"
                                        }`}
                                ></span>
                                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600 absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                            <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1 font-normal">
                                Inactive banners will not be displayed.
                            </p>
                        </div>
                    </div>

                    {/* Grid Row: Start Date & End Date */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {/* Start Date */}
                        <div>
                            <label htmlFor="start-date-input" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                                Start Date
                            </label>
                            <div className="relative flex items-center cursor-pointer">
                                <input
                                    id="start-date-input"
                                    ref={startDateRef}
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full border border-slate-200 rounded-xl px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all pr-8 sm:pr-10 cursor-pointer text-left [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                                />
                                <button
                                    type="button"
                                    onClick={handleOpenStartDatePicker}
                                    className="absolute right-2.5 sm:right-3.5 p-0.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                                >
                                    <Calendar className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                                </button>
                            </div>
                        </div>

                        {/* End Date */}
                        <div>
                            <label htmlFor="end-date-input" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                                End Date <span className="text-slate-400 font-normal">(Optional)</span>
                            </label>
                            <div className="relative flex items-center cursor-pointer">
                                <input
                                    id="end-date-input"
                                    ref={endDateRef}
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="w-full border border-slate-200 rounded-xl px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all pr-8 sm:pr-10 cursor-pointer text-left [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                                />
                                <button
                                    type="button"
                                    onClick={handleOpenEndDatePicker}
                                    className="absolute right-2.5 sm:right-3.5 p-0.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                                >
                                    <Calendar className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                                </button>
                            </div>
                            <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1 font-normal">
                                Leave empty to display indefinitely.
                            </p>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-3.5 sm:pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5 sm:gap-3 mt-4 sm:mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="border border-slate-200 text-slate-700 font-bold text-xs sm:text-sm px-4 sm:px-6 py-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-[#0052D4] hover:bg-[#0042B4] text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2 shadow-xs"
                        >
                            <Save className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span>Save Banner</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBannerModal;

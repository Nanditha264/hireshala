import { useState, useRef, useEffect } from "react";
import {
  X,
  Calendar,
  Clock,
  Video,
  FileText,
  Loader2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import toast from "react-hot-toast";
import { scheduleCandidateInterview } from "../../../services/recuriter/recruiter-candidate&interview";

const INTERVIEW_TYPES = [
  "Technical Round",
  "HR Round",
  "Managerial Round",
  "Screening Call",
  "Final Round",
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

// Common interview time slots
const POPULAR_TIME_SLOTS = [
  { value: "09:30", label: "09:30 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "10:30", label: "10:30 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "11:30", label: "11:30 AM" },
  { value: "12:00", label: "12:00 PM" },
  { value: "14:00", label: "02:00 PM" },
  { value: "14:30", label: "02:30 PM" },
  { value: "15:00", label: "03:00 PM" },
  { value: "15:30", label: "03:30 PM" },
  { value: "16:00", label: "04:00 PM" },
  { value: "16:30", label: "04:30 PM" },
  { value: "17:00", label: "05:00 PM" },
  { value: "17:30", label: "05:30 PM" },
];

const ScheduleInterviewModal = ({ candidate, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    interviewType: "Technical Round",
    meetingLink: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // Popover controls
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);

  // Custom calendar viewing month/year
  const today = new Date();
  const [calendarView, setCalendarView] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });

  // Custom time builder state (hour: 1-12, minute: 00-55, period: AM/PM)
  const [customHour, setCustomHour] = useState("10");
  const [customMinute, setCustomMinute] = useState("00");
  const [customPeriod, setCustomPeriod] = useState("AM");

  const calendarContainerRef = useRef(null);
  const timePickerContainerRef = useRef(null);

  // Close popovers on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        calendarContainerRef.current &&
        !calendarContainerRef.current.contains(e.target)
      ) {
        setIsCalendarOpen(false);
      }
      if (
        timePickerContainerRef.current &&
        !timePickerContainerRef.current.contains(e.target)
      ) {
        setIsTimePickerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  if (!candidate) return null;

  const candidateName = candidate.name || candidate.candidateName || "Candidate";
  const candidateRole = candidate.role || candidate.jobTitle || "Applicant";
  const candidateEmail = candidate.email || candidate.resume?.email || "";

  // Helpers for Date Formatter
  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return "Select date";
    try {
      const [y, m, d] = dateStr.split("-").map(Number);
      const dateObj = new Date(y, m - 1, d);
      return dateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  // Helpers for Time Formatter
  const formatDisplayTime = (timeStr) => {
    if (!timeStr) return "Select time";
    try {
      const [h, m] = timeStr.split(":").map(Number);
      const period = h >= 12 ? "PM" : "AM";
      const displayH = h % 12 === 0 ? 12 : h % 12;
      return `${String(displayH).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
    } catch {
      return timeStr;
    }
  };

  // Calendar logic
  const handlePrevMonth = () => {
    setCalendarView((prev) => {
      if (prev.month === 0) {
        return { year: prev.year - 1, month: 11 };
      }
      return { year: prev.year, month: prev.month - 1 };
    });
  };

  const handleNextMonth = () => {
    setCalendarView((prev) => {
      if (prev.month === 11) {
        return { year: prev.year + 1, month: 0 };
      }
      return { year: prev.year, month: prev.month + 1 };
    });
  };

  const handleSelectDay = (day) => {
    const formattedMonth = String(calendarView.month + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    const dateValue = `${calendarView.year}-${formattedMonth}-${formattedDay}`;

    setFormData((prev) => ({ ...prev, date: dateValue }));
    setIsCalendarOpen(false);
  };

  // Generate calendar grid days
  const daysInMonth = new Date(calendarView.year, calendarView.month + 1, 0).getDate();
  const firstDayIndex = new Date(calendarView.year, calendarView.month, 1).getDay();

  const isPastDate = (day) => {
    const checkDate = new Date(calendarView.year, calendarView.month, day, 23, 59, 59);
    return checkDate < new Date();
  };

  const isSelectedDate = (day) => {
    if (!formData.date) return false;
    const [y, m, d] = formData.date.split("-").map(Number);
    return y === calendarView.year && m === calendarView.month + 1 && d === day;
  };

  // Custom Time Apply
  const applyCustomTime = () => {
    let h = Number(customHour);
    if (customPeriod === "PM" && h < 12) h += 12;
    if (customPeriod === "AM" && h === 12) h = 0;

    const formattedTime = `${String(h).padStart(2, "0")}:${customMinute}`;
    setFormData((prev) => ({ ...prev, time: formattedTime }));
    setIsTimePickerOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.date) {
      toast.error("Please select an interview date");
      return;
    }
    if (!formData.time) {
      toast.error("Please select an interview time");
      return;
    }

    const selectedDateTime = new Date(`${formData.date}T${formData.time}`);
    if (selectedDateTime < new Date()) {
      toast.error("Interview date and time cannot be in the past");
      return;
    }

    setSubmitting(true);

    const payload = {
      candidateId: candidate.candidateId || candidate._id || candidate.id,
      applicationId: candidate.applicationId || candidate._id || candidate.id,
      jobId: candidate.jobId || candidate.job?._id,
      date: formData.date,
      time: formData.time,
      interviewType: formData.interviewType,
      meetingLink: formData.meetingLink?.trim() || "",
      notes: formData.notes?.trim() || "",
    };

    try {
      const response = await scheduleCandidateInterview(payload);

      if (response.success) {
        toast.success(`Interview scheduled successfully for ${candidateName}!`);
        onSuccess?.();
        onClose?.();
      } else {
        toast.error(response.message || "Failed to schedule interview");
      }
    } catch (err) {
      console.error("Error scheduling interview:", err);
      toast.error("An unexpected error occurred while scheduling the interview");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-100 overflow-visible z-10 animate-in zoom-in-95 duration-200">
        {/* Header Ribbon */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#003996] via-[#1748E8] to-[#005DF6] rounded-t-2xl" />

        {/* Header Content */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A] flex items-center gap-2">
              <Calendar className="size-5 text-[#1748E8]" />
              Schedule Interview
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Candidate: <span className="font-semibold text-slate-800">{candidateName}</span>
              {candidateRole ? ` • ${candidateRole}` : ""}
              {candidateEmail ? ` (${candidateEmail})` : ""}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>
          
        {/* Form Body s*/}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Date & Time Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* 1. INTERACTIVE CALENDAR DATE PICKER */}
            <div ref={calendarContainerRef} className="relative">
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                <Calendar className="size-3.5 text-[#1748E8]" />
                Interview Date <span className="text-red-500">*</span>
              </label>

              {/* Clickable Date Trigger Button */}
              <button
                type="button"
                onClick={() => {
                  setIsCalendarOpen((prev) => !prev);
                  setIsTimePickerOpen(false);
                }}
                className={`flex h-10 w-full items-center justify-between rounded-lg border bg-white px-3.5 text-sm transition-all text-left shadow-xs ${
                  isCalendarOpen
                    ? "border-[#1748E8] ring-2 ring-[#1748E8]/10"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <span
                  className={
                    formData.date
                      ? "font-medium text-slate-900"
                      : "text-slate-400"
                  }
                >
                  {formatDisplayDate(formData.date)}
                </span>
                <Calendar className="size-4 text-[#1748E8] shrink-0" />
              </button>

              {/* CALENDAR POPOVER */}
              {isCalendarOpen && (
                <div className="absolute left-0 top-[calc(100%+0.35rem)] z-50 w-[290px] rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl animate-in fade-in zoom-in-95 duration-150">
                  {/* Calendar Navigation Header */}
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs font-bold text-slate-800">
                      {MONTH_NAMES[calendarView.month]} {calendarView.year}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </div>
                  </div>

                  {/* Day Names Row */}
                  <div className="grid grid-cols-7 gap-1 text-center mb-1">
                    {DAYS_OF_WEEK.map((d) => (
                      <span
                        key={d}
                        className="text-[11px] font-semibold text-slate-400"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  {/* Days Grid */}
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {/* Empty cells before month start */}
                    {Array.from({ length: firstDayIndex }).map((_, i) => (
                      <div key={`empty-${i}`} className="size-8" />
                    ))}

                    {/* Month Days */}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const disabled = isPastDate(day);
                      const selected = isSelectedDate(day);

                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={disabled}
                          onClick={() => handleSelectDay(day)}
                          className={`size-8 text-xs rounded-lg font-medium transition-all flex items-center justify-center ${
                            selected
                              ? "bg-[#1748E8] text-white shadow-xs font-bold"
                              : disabled
                              ? "text-slate-300 cursor-not-allowed"
                              : "text-slate-700 hover:bg-blue-50 hover:text-[#1748E8]"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick Select Today */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-between items-center px-1">
                    <button
                      type="button"
                      onClick={() => {
                        const now = new Date();
                        setCalendarView({
                          year: now.getFullYear(),
                          month: now.getMonth(),
                        });
                        const y = now.getFullYear();
                        const m = String(now.getMonth() + 1).padStart(2, "0");
                        const d = String(now.getDate()).padStart(2, "0");
                        setFormData((prev) => ({ ...prev, date: `${y}-${m}-${d}` }));
                        setIsCalendarOpen(false);
                      }}
                      className="text-xs font-semibold text-[#1748E8] hover:underline"
                    >
                      Select Today
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsCalendarOpen(false)}
                      className="text-xs text-slate-400 hover:text-slate-600"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 2. INTERACTIVE CLOCK TIME PICKER */}
            <div ref={timePickerContainerRef} className="relative">
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                <Clock className="size-3.5 text-[#1748E8]" />
                Interview Time <span className="text-red-500">*</span>
              </label>

              {/* Clickable Time Trigger Button */}
              <button
                type="button"
                onClick={() => {
                  setIsTimePickerOpen((prev) => !prev);
                  setIsCalendarOpen(false);
                }}
                className={`flex h-10 w-full items-center justify-between rounded-lg border bg-white px-3.5 text-sm transition-all text-left shadow-xs ${
                  isTimePickerOpen
                    ? "border-[#1748E8] ring-2 ring-[#1748E8]/10"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <span
                  className={
                    formData.time
                      ? "font-medium text-slate-900"
                      : "text-slate-400"
                  }
                >
                  {formatDisplayTime(formData.time)}
                </span>
                <Clock className="size-4 text-[#1748E8] shrink-0" />
              </button>

              {/* TIME PICKER POPOVER */}
              {isTimePickerOpen && (
                <div className="absolute right-0 top-[calc(100%+0.35rem)] z-50 w-[300px] rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2.5">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Clock className="size-3.5 text-[#1748E8]" />
                      Choose Time Slot
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsTimePickerOpen(false)}
                      className="text-xs text-slate-400 hover:text-slate-600"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  {/* Popular Slots Grid */}
                  <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-1">
                    {POPULAR_TIME_SLOTS.map((slot) => {
                      const isSelected = formData.time === slot.value;
                      return (
                        <button
                          key={slot.value}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, time: slot.value }));
                            setIsTimePickerOpen(false);
                          }}
                          className={`px-2.5 py-1.5 text-xs rounded-lg font-medium transition-all text-center ${
                            isSelected
                              ? "bg-[#1748E8] text-white shadow-xs font-bold"
                              : "border border-slate-100 bg-slate-50 text-slate-700 hover:bg-blue-50 hover:border-blue-200 hover:text-[#1748E8]"
                          }`}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Custom Time Selector */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100">
                    <span className="block text-[11px] font-semibold text-slate-500 mb-1.5">
                      Custom Time:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {/* Hour */}
                      <select
                        value={customHour}
                        onChange={(e) => setCustomHour(e.target.value)}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 outline-none focus:border-[#1748E8]"
                      >
                        {Array.from({ length: 12 }, (_, i) => {
                          const val = String(i + 1).padStart(2, "0");
                          return (
                            <option key={val} value={val}>
                              {val}
                            </option>
                          );
                        })}
                      </select>
                      <span className="text-slate-400 font-bold">:</span>
                      {/* Minute */}
                      <select
                        value={customMinute}
                        onChange={(e) => setCustomMinute(e.target.value)}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 outline-none focus:border-[#1748E8]"
                      >
                        {["00", "15", "30", "45"].map((min) => (
                          <option key={min} value={min}>
                            {min}
                          </option>
                        ))}
                      </select>
                      {/* AM / PM */}
                      <select
                        value={customPeriod}
                        onChange={(e) => setCustomPeriod(e.target.value)}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 outline-none focus:border-[#1748E8]"
                      >
                        <option value="AM">AM</option>
                        <option value="PM">PM</option>
                      </select>
                      {/* Apply Button */}
                      <button
                        type="button"
                        onClick={applyCustomTime}
                        className="ml-auto rounded-lg bg-[#1748E8] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1340CC] transition-colors"
                      >
                        Set
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Round / Interview Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-slate-400" />
              Round / Interview Type
            </label>
            <select
              value={formData.interviewType}
              onChange={(e) =>
                setFormData({ ...formData, interviewType: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#1748E8] focus:ring-1 focus:ring-[#1748E8] bg-white transition-all cursor-pointer"
            >
              {INTERVIEW_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Meeting Link */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
              <Video className="size-3.5 text-slate-400" />
              Meeting Link (Google Meet, Zoom, MS Teams)
            </label>
            <input
              type="url"
              placeholder="https://meet.google.com/xyz-abcd-efg"
              value={formData.meetingLink}
              onChange={(e) =>
                setFormData({ ...formData, meetingLink: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#1748E8] focus:ring-1 focus:ring-[#1748E8] transition-all"
            />
          </div>

          {/* Instructions / Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
              <FileText className="size-3.5 text-slate-400" />
              Notes / Instructions for Candidate
            </label>
            <textarea
              rows={2}
              placeholder="Please keep your portfolio and camera ready for the call..."
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#1748E8] focus:ring-1 focus:ring-[#1748E8] resize-none transition-all"
            />
          </div>

          {/* Actions Footer */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              disabled={submitting}
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#003996] to-[#005DF6] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:from-[#003580] hover:to-[#0054DD] transition-all disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Scheduling...
                </>
              ) : (
                <>
                  <Calendar className="size-4" />
                  Confirm &amp; Schedule
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleInterviewModal;

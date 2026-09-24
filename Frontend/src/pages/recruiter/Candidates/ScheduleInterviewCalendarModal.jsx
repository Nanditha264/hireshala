import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Loader2, Calendar as CalendarIcon } from "lucide-react";
import toast from "react-hot-toast";
import { scheduleCandidateInterview } from "../../../services/recuriter/recruiter-candidate&interview";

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

//s
const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const getDayButtonClasses = (past, isSelected, isToday) => {
  if (past) {
    return "text-slate-300 cursor-not-allowed";
  }
  if (isSelected) {
    return "bg-[#1748E8] text-white font-bold shadow-sm";
  }
  if (isToday) {
    return "border border-[#1748E8] text-[#1748E8] font-bold hover:bg-blue-50";
  }
  return "text-slate-700 hover:bg-blue-50 hover:text-[#1748E8]";
};

const ScheduleInterviewCalendarModal = ({ candidate, onClose, onSuccess }) => {
  const [submitting, setSubmitting] = useState(false);
  const [selectedDateStr, setSelectedDateStr] = useState("");

  const today = new Date();
  const [calendarView, setCalendarView] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });

  if (!candidate) return null;

  const candidateName = candidate.name || candidate.candidateName || "Candidate";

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

  const daysInMonth = new Date(calendarView.year, calendarView.month + 1, 0).getDate();
  const firstDayIndex = new Date(calendarView.year, calendarView.month, 1).getDay();

  const isPastDate = (day) => {
    const checkDate = new Date(calendarView.year, calendarView.month, day, 23, 59, 59);
    return checkDate < new Date();
  };

  const handleDateSelect = async (day) => {
    if (submitting || isPastDate(day)) return;

    const formattedMonth = String(calendarView.month + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    const dateStr = `${calendarView.year}-${formattedMonth}-${formattedDay}`;
    setSelectedDateStr(dateStr);

    // Build scheduledAt date (ensure future time)
    const interviewDate = new Date(calendarView.year, calendarView.month, day, 10, 0, 0);
    if (interviewDate.getTime() <= Date.now()) {
      // If 10:00 AM today has already passed, schedule 2 hours from now
      interviewDate.setTime(Date.now() + 2 * 60 * 60 * 1000);
    }

    setSubmitting(true);
    const toastId = toast.loading(`Scheduling interview for ${candidateName}...`);

    try {
      const payload = {
        applicationId: candidate.applicationId || candidate.id || candidate._id,
        scheduledAt: interviewDate.toISOString(),
      };

      const response = await scheduleCandidateInterview(payload);

      if (response.success) {
        toast.success(`Interview scheduled successfully for ${candidateName}!`, { id: toastId });
        onSuccess?.();
        onClose?.();
      } else {
        toast.error(response.message || "Failed to schedule interview", { id: toastId });
      }
    } catch (err) {
      console.error("Failed to schedule interview:", err);
      toast.error("Could not schedule interview. Please try again.", { id: toastId });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px] animate-in fade-in duration-150">
      <button
        type="button"
        aria-label="Close calendar"
        disabled={submitting}
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative z-10 w-full max-w-sm rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-blue-50 text-[#1748E8]">
              <CalendarIcon className="size-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Schedule Interview</h3>
              <p className="text-[11px] text-slate-500 truncate max-w-[180px]">
                {candidateName}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            className="flex size-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Month Navigation */}
        <div className="mt-4 flex items-center justify-between px-1">
          <button
            type="button"
            disabled={submitting}
            onClick={handlePrevMonth}
            className="flex size-7 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="text-xs font-bold text-slate-800">
            {MONTH_NAMES[calendarView.month]} {calendarView.year}
          </span>
          <button
            type="button"
            disabled={submitting}
            onClick={handleNextMonth}
            className="flex size-7 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        {/* Weekday Headers */}
        <div className="mt-3 grid grid-cols-7 text-center text-[11px] font-semibold text-slate-400">
          {DAYS_OF_WEEK.map((d) => (
            <span key={d} className="py-1">
              {d}
            </span>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="mt-1 grid grid-cols-7 gap-1">
          {DAYS_OF_WEEK.slice(0, firstDayIndex).map((dayName) => (
            <div key={`empty-${dayName}`} className="h-8" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const past = isPastDate(day);
            const isToday =
              today.getDate() === day &&
              today.getMonth() === calendarView.month &&
              today.getFullYear() === calendarView.year;

            const formattedMonth = String(calendarView.month + 1).padStart(2, "0");
            const formattedDay = String(day).padStart(2, "0");
            const thisDateStr = `${calendarView.year}-${formattedMonth}-${formattedDay}`;
            const isSelected = selectedDateStr === thisDateStr;

            return (
              <button
                key={`day-${day}`}
                type="button"
                disabled={past || submitting}
                onClick={() => handleDateSelect(day)}
                className={`flex h-8 w-8 mx-auto items-center justify-center rounded-lg text-xs font-medium transition-all ${getDayButtonClasses(past, isSelected, isToday)}`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>Click a date to schedule immediately</span>
          {submitting && (
            <span className="flex items-center gap-1 text-[#1748E8] font-medium">
              <Loader2 className="size-3 animate-spin" /> Scheduling...
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScheduleInterviewCalendarModal;

import { Users, ArrowRight } from "lucide-react";
export default function EnrollmentBar({ onEnroll, programData }) {
  const isAvailable = programData ? programData.isActive !== false : true;

  return (
    <div className="rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-7 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-[#0052CC] flex items-center justify-center shrink-0">
          <Users className="w-6 h-6 stroke-[2]" />
        </div>
        <div className="min-w-0">
          <h3 className="font-hanken font-bold text-base sm:text-lg text-slate-900 leading-tight">
            1,000+ Candidates Already Enrolled.
          </h3>
          <p className="font-hanken text-xs sm:text-sm text-slate-500 mt-1 leading-normal font-normal">
            Complete your payment to join the enrolled candidate list for the upcoming intake.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onEnroll}
        className="font-hanken h-11 sm:h-12 inline-flex items-center justify-center gap-2 bg-[#0052CC] hover:bg-[#0041a8] active:scale-98 text-white font-bold text-xs sm:text-sm px-6 sm:px-7 rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer shrink-0"
      >
        <span>{isAvailable ? "Complete Enrollment" : "View Enrollment Notice"}</span>
        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
      </button>
    </div>
  );
}

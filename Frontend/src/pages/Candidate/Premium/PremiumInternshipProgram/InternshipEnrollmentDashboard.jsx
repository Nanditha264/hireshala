import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Check } from "lucide-react";
import apiClient from "../../../../utils/api";
import useProgramPricing from "../../../../hooks/useProgramPricing";
import { tokenStorage } from "../../../../utils/helper/tokenStorage";

export default function InternshipEnrollmentDashboard() {
  const { internshipProgram } = useProgramPricing();

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  const studentId =
    (typeof tokenStorage?.getCandidateUniqueId === "function" &&
      tokenStorage.getCandidateUniqueId()) ||
    user?.uniqueId ||
    user?.studentId ||
    user?.candidateId ||
    (user?._id ? `HRS${String(user._id).slice(-5).toUpperCase()}` : "HRS1E84F");

  const storedEnrollment = (() => {
    try {
      return JSON.parse(localStorage.getItem("internshipEnrollment") || "null");
    } catch {
      return null;
    }
  })();

  const [enrollment, setEnrollment] = useState(() => {
    const defaultEnrollDate = storedEnrollment?.enrollmentDate || "19 Nov 2026";
    const defaultDeadline = storedEnrollment?.deadline || "19 December 2026";
    const defaultShortDeadline = storedEnrollment?.shortDeadline || "19 Dec 2026";
    const defaultFee =
      storedEnrollment?.fee ||
      (internshipProgram?.price
        ? `₹${Number(internshipProgram.price).toLocaleString("en-IN")} · Paid`
        : "₹10,000 · Paid");

    const resolvedProgramName =
      storedEnrollment?.programName &&
      storedEnrollment.programName !== "Internship Program"
        ? storedEnrollment.programName
        : "Premium Internship Program";

    return {
      enrollmentId: storedEnrollment?.enrollmentId || "HS-INT-2026-0001",
      programName: resolvedProgramName,
      role: storedEnrollment?.role || "Software Development Intern",
      fee: defaultFee,
      status: storedEnrollment?.status || "Waiting List",
      enrollmentDate: defaultEnrollDate,
      deadline: defaultDeadline,
      shortDeadline: defaultShortDeadline,
      commitmentPeriod: "30 Days",
      remainingDays: storedEnrollment?.remainingDays ?? 26,
      daysPassed: storedEnrollment?.daysPassed ?? 4,
      totalDays: 30,
    };
  });

  const [isEnrolled, setIsEnrolled] = useState(() => {
    try {
      return localStorage.getItem("internshipProgramEnrolled") === "true";
    } catch {
      return false;
    }
  });

  // Fetch live enrollment/quote if available
  useEffect(() => {
    let isMounted = true;
    apiClient
      .get("/premium/internship-program/payment/quote")
      .then((res) => {
        if (!isMounted) return;
        const data = res?.data?.data;
        if (data && data.alreadyPaid) {
          setIsEnrolled(true);
          try {
            localStorage.setItem("internshipProgramEnrolled", "true");
          } catch {
            // Ignore storage errors
          }
          setEnrollment((prev) => ({
            ...prev,
            fee: data.amount ? `₹${Number(data.amount).toLocaleString("en-IN")} · Paid` : prev.fee,
          }));
        } else if (data && data.alreadyPaid === false) {
          setIsEnrolled(false);
          try {
            localStorage.removeItem("internshipProgramEnrolled");
            localStorage.removeItem("internshipEnrollment");
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch((err) => {
        if (err?.response?.status === 404 || err?.response?.status === 401) {
          setIsEnrolled(false);
          try {
            localStorage.removeItem("internshipProgramEnrolled");
            localStorage.removeItem("internshipEnrollment");
          } catch {
            // Ignore storage errors
          }
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // If not enrolled, do not show enrollment dashboard — redirect to program page
  if (!isEnrolled) {
    return <Navigate to="/student/go-premium/internship-program" replace />;
  }

  const progressPercentage = Math.min(
    100,
    Math.max(0, Math.round((enrollment.daysPassed / enrollment.totalDays) * 100))
  );

  return (
    <div className="w-full min-h-full bg-[#F8FAFD] px-4 py-5 sm:px-8 sm:py-7 lg:px-10 font-['Inter',sans-serif]">
      <div className="mx-auto max-w-5xl space-y-5 sm:space-y-6">
        {/* ========================================================
            TOP BRAND HEADER
        ======================================================== */}
        <div className="flex items-center justify-between pb-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#012C95]">
            Hireshala
          </h1>
          <span className="text-xs sm:text-sm font-semibold text-slate-600">
            Student ID: {studentId}
          </span>
        </div>

        {/* ========================================================
            PAGE TITLE & SUBTITLE
        ======================================================== */}
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Internship Enrollment
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-normal">
            Track your enrollment and internship selection status.
          </p>
        </div>

        {/* ========================================================
            PAYMENT SUCCESS BANNER
        ======================================================== */}
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200/80 bg-[#F0FDF4] px-4 py-3.5 text-xs sm:text-sm font-medium text-emerald-800 shadow-2xs">
          <Check className="h-4 w-4 shrink-0 text-emerald-600 stroke-[2.5]" />
          <span>Payment successful! Your internship enrollment is confirmed.</span>
        </div>

        {/* ========================================================
            CARD 1: SELECTION STATUS
        ======================================================== */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Selection Status
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-semibold text-[#EA580C] border border-[#FFEDD5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
              {enrollment.status}
            </span>
          </div>

          {/* 3 Stats Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-[#F8FAFC] p-4 border border-slate-100/90">
              <span className="text-xs font-medium text-slate-400">
                Enrollment Date
              </span>
              <p className="mt-1 text-lg sm:text-xl font-bold text-slate-900">
                {enrollment.enrollmentDate}
              </p>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] p-4 border border-slate-100/90">
              <span className="text-xs font-medium text-slate-400">
                Commitment Period
              </span>
              <p className="mt-1 text-lg sm:text-xl font-bold text-slate-900">
                {enrollment.commitmentPeriod}
              </p>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] p-4 border border-slate-100/90">
              <span className="text-xs font-medium text-slate-400">
                Remaining Time
              </span>
              <p className="mt-1 text-lg sm:text-xl font-bold text-[#2563EB]">
                {enrollment.remainingDays} Days
              </p>
            </div>
          </div>

          {/* Selection Timeline */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-slate-800">
                Selection Timeline
              </span>
              <span className="text-xs font-medium text-slate-500">
                Day {enrollment.daysPassed} / {enrollment.totalDays}
              </span>
            </div>

            {/* Timeline Bar */}
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{enrollment.enrollmentDate}</span>
              <span>{enrollment.shortDeadline}</span>
            </div>
          </div>
        </div>

        {/* ========================================================
            CARD 2: ENROLLMENT DETAILS
        ======================================================== */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-6">
            Enrollment Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
            {/* Enrollment ID */}
            <div>
              <span className="text-xs font-medium text-slate-400">
                Enrollment ID
              </span>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {enrollment.enrollmentId}
              </p>
            </div>

            {/* Internship Program */}
            <div>
              <span className="text-xs font-medium text-slate-400">
                Internship Program
              </span>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {enrollment.programName}
              </p>
            </div>

            {/* Selected Role */}
            <div>
              <span className="text-xs font-medium text-slate-400">
                Selected Role
              </span>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {enrollment.role}
              </p>
            </div>

            {/* Program Fee */}
            <div>
              <span className="text-xs font-medium text-slate-400">
                Program Fee
              </span>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {enrollment.fee}
              </p>
            </div>

            {/* Selection Deadline */}
            <div>
              <span className="text-xs font-medium text-slate-400">
                Selection Deadline
              </span>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {enrollment.deadline}
              </p>
            </div>

            {/* Current Status */}
            <div>
              <span className="text-xs font-medium text-slate-400">
                Current Status
              </span>
              <p className="mt-1 text-sm font-bold text-[#EA580C]">
                {enrollment.status}
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================
            CARD 3: 30-DAY SELECTION ASSURANCE
        ======================================================== */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
            30-Day Selection Assurance
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-500 font-normal">
            Hireshala will support your internship selection within 30 days of
            enrollment. If you are not selected within this period, a 100%
            refund of the program service charge applies, subject to
            applicable program terms.
          </p>
        </div>
      </div>
    </div>
  );
}

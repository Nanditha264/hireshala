import React from "react";
import { CalendarDays } from "lucide-react";

const today = new Date();

const dayName = today.toLocaleDateString("en-US", {
  weekday: "long",
});

const date = today.toLocaleDateString("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const adminName = "Admin";

export default function WelcomeBanner() {
  return (
    <div className="w-full rounded-[28px] bg-gradient-to-r from-[#1A237E] to-[#1244BD] px-6 py-7 text-white md:px-12 md:py-8">
      <div className="mb-6 flex flex-col gap-6 sm:flex-row md:items-center md:justify-between">
        {/* Left Content */}
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-[#A9CCFF] lg:text-[32px]">
            👋 Welcome Back, {adminName}!
          </h1>

          <p className="mt-1 text-sm text-white md:text-[16px]">
            Manage students, employers, internships and platform activities
            from one place.
          </p>
        </div>

        {/* Date Card */}
        <div className="flex  shrink-0 items-center gap-2.5 rounded-xl border border-[#C3C6D5] bg-[#C6D7F8] px-3 py-2.5 sm:gap-3 md:px-4 md:py-3">
          {/* Calendar Icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#A8C7FA] sm:rounded-xl md:h-12 md:w-12">
            <CalendarDays
              size={24}
              strokeWidth={1.8}
              className="text-[#1261E8] md:h-7 md:w-7"
            />
          </div>

          {/* Date */}
          <div className="min-w-0">
            <p className="text-xs font-medium leading-5 text-[#000000] md:text-[15px]">
              {dayName}
            </p>

            <p className="text-xs font-medium leading-5 text-[#005FF9] md:text-[16px]">
              {date}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
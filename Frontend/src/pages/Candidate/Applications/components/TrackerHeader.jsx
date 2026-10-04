import StatsCards from "./StatsCards";
import { FileText } from "lucide-react";
const TrackerHeader = ({ activeTab, setActiveTab }) => {
  return (
    <section className="flex w-full flex-col items-stretch gap-4 rounded-3xl border border-[#DBEAFE] bg-[#F4F9FF] p-4 sm:p-5 2xl:flex-row 2xl:items-center 2xl:justify-between 2xl:gap-6">
      {/* LEFT SIDE - TRACKER INFORMATION */}
      <div className="flex w-full min-w-0 flex-col gap-2 2xl:flex-1">
        {/* Icon + Title Row */}
        <div className="flex items-center gap-3">
          {/* Tracker Icon */}
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#DCEBFE]">
            <FileText className="size-6 text-[#2563EB]" strokeWidth={2.2} />
          </div>
          {/* Heading */}
          <h1 className="font-hanken text-xl font-bold leading-snug text-[#0F172A] sm:text-2xl">
            My Applications Tracker
          </h1>
        </div>
        {/* Tracker Description */}
        <p className="font-hanken text-xs leading-relaxed text-[#64748B] sm:text-sm">
          Monitor the progress and stages of your submitted job and internship applications.
        </p>
      </div>
      {/* RIGHT SIDE - STATISTICS CARDS */}
      <div className="w-full min-w-0 2xl:w-auto 2xl:shrink-0">
        <StatsCards activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </section>
  );
};
export default TrackerHeader;
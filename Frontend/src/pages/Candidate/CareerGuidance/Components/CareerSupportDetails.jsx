import React from "react";
import { Check } from "lucide-react";

const whatsIncludedItems = [
  {
    title: "Resume Support",
    description: "Improve your resume & profile.",
  },
  {
    title: "Career Guidance",
    description: "Guidance for jobs & internships.",
  },
  {
    title: "Opportunity Updates",
    description: "Get relevant job & internship updates.",
  },
  {
    title: "Interview Support",
    description: "Support when you're shortlisted.",
  },
  {
    title: "Direct Support",
    description: "Call, Email & WhatsApp support.",
  },
  {
    title: "1-Year Access",
    description: "Ongoing support for 12 months.",
  },
];

const comparisonRows = [
  { feature: "Browse Jobs & Internships", free: true, paid: true },
  { feature: "Apply to Opportunities", free: true, paid: true },
  { feature: "Resume & Profile Support", free: false, paid: true },
  { feature: "Career Guidance", free: false, paid: true },
  { feature: "Opportunity Updates", free: false, paid: true },
  { feature: "Interview Support", free: false, paid: true },
  { feature: "Call / Email / WhatsApp", free: false, paid: true },
  { feature: "Support Duration", free: false, paidText: "1 Year" },
];

const CareerSupportDetails = () => {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* ================= LEFT CARD: WHAT'S INCLUDED ================= */}
      <div className="rounded-[24px] border border-[#C7D0E0] bg-white p-6 shadow-sm flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-[#172033]">
              What's Included
            </h2>
            <p className="mt-1 text-xs text-[#667085]">
              Everything you need throughout your 1-year career journey.
            </p>
          </div>

          {/* Grid of 6 feature items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {whatsIncludedItems.map((item, index) => (
              <div
                key={index}
                className="group flex items-start gap-3 rounded-xl border border-[#E2E9FF] bg-[#F4F5FF] p-4 transition-all duration-200 hover:bg-[#012C95] hover:border-[#012C95] hover:shadow-md cursor-pointer"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E2E9FF] text-[#0048B5] group-hover:bg-white/20 group-hover:text-white transition-colors">
                  <Check size={16} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#172033] group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#667085] leading-relaxed group-hover:text-blue-100 transition-colors">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= RIGHT CARD: FREE VS CAREER SUPPORT ================= */}
      <div className="rounded-[24px] border border-[#C7D0E0] bg-white p-6 shadow-sm flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-[#172033]">
              Free vs Career Support
            </h2>
            <p className="mt-1 text-xs text-[#667085]">
              See what additional support you get with Career Support.
            </p>
          </div>

          {/* Table */}
          <div className="w-full">
            {/* Table Header */}
            <div className="grid grid-cols-[1fr_80px_100px] items-center pb-3 border-b border-[#E2E9FF] px-2">
              <span className="text-xs font-semibold text-[#526078] tracking-wide">
                Features
              </span>
              <span className="text-xs font-semibold text-[#526078] text-center">
                Free
              </span>
              <div className="flex justify-center">
                <span className="rounded-lg bg-[#F4F5FF] px-3.5 py-1 text-xs font-bold text-[#0055FF]">
                  ₹999
                </span>
              </div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-[#F0F4FA]">
              {comparisonRows.map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[1fr_80px_100px] items-center py-3 px-2 transition-colors hover:bg-[#F8FAFD]"
                >
                  {/* Feature Name */}
                  <span className="text-xs font-medium text-[#172033]">
                    {row.feature}
                  </span>

                  {/* Free Column */}
                  <div className="flex justify-center items-center">
                    {row.free ? (
                      <Check size={16} strokeWidth={2.5} className="text-[#334155]" />
                    ) : (
                      <span className="text-[#94A3B8] font-medium">—</span>
                    )}
                  </div>

                  {/* Paid ₹999 Column */}
                  <div className="flex justify-center items-center">
                    {row.paidText ? (
                      <span className="text-xs font-bold text-[#172033]">
                        {row.paidText}
                      </span>
                    ) : row.paid ? (
                      <Check size={16} strokeWidth={2.5} className="text-[#0048B5]" />
                    ) : (
                      <span className="text-[#94A3B8] font-medium">—</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerSupportDetails;

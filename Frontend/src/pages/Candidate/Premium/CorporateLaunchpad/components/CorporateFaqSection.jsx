import React, { useState } from "react";
import { Plus, X } from "lucide-react";

export default function CorporateFaqSection() {
  const faqs = [
    {
      id: 1,
      q: "What do I pay first?",
      a: "You pay ₹1,000 at registration. This amount is adjusted against the total program fee of ₹1,20,000, leaving ₹1,19,000. Confirm the written payment schedule before paying the remaining amount.",
    },
    {
      id: 2,
      q: "What does the 60-day deployment commitment mean?",
      a: "HireShala commits to deploying eligible registered candidates to a partner company within 60 days of the defined registration start date. If deployment does not occur within that period, the published refund policy applies. Review the written eligibility, start-date and refund terms before paying.",
    },
    {
      id: 3,
      q: "What happens if deployment does not happen within 60 days?",
      a: "If deployment does not happen within 60 days of the defined registration start date, the published refund policy applies in accordance with the written program terms.",
    },
    {
      id: 4,
      q: "Is the ₹1,000 registration fee extra?",
      a: "No, the ₹1,000 registration fee is part of the total program fee, not an extra charge. It is deducted from the ₹1,20,000 total fee, leaving ₹1,19,000.",
    },
    {
      id: 5,
      q: "Can I ask questions before registering?",
      a: "Yes. You can contact our admissions team or click 'Help & Enquiry' to discuss the program details, schedule, and requirements before registering.",
    },
  ];

  // Default first one open
  const [openId, setOpenId] = useState(1);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full">
      {/* Section Header */}
      <div>
        <span className="font-hanken text-[#0052CC] font-bold text-[11px] tracking-wider uppercase block">
          FAQS
        </span>
        <h2 className="font-hanken font-semibold text-xl sm:text-2xl text-slate-900 tracking-tight mt-1">
          Frequently asked questions
        </h2>
        <p className="font-hanken mt-1 text-xs sm:text-sm text-slate-500 font-normal">
          Important information before you register.
        </p>
      </div>

      {/* FAQ Cards list */}
      <div className="mt-5 sm:mt-6 space-y-2.5">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="rounded-xl border border-slate-200/70 bg-white shadow-2xs overflow-hidden transition-all duration-150"
            >
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                className="w-full p-4 sm:p-4.5 flex items-center justify-between gap-3 text-left cursor-pointer group select-none"
                aria-expanded={isOpen}
              >
                <span className="font-hanken font-medium sm:font-semibold text-xs sm:text-sm text-slate-900 leading-snug">
                  {faq.q}
                </span>

                <span className="shrink-0 text-[#2563EB]">
                  {isOpen ? (
                    <X className="w-4 h-4 stroke-[2]" />
                  ) : (
                    <Plus className="w-4 h-4 stroke-[2]" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 sm:px-4.5 sm:pb-4.5 pt-0 font-hanken text-xs text-slate-500 leading-relaxed font-normal">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

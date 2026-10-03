import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function CorporateFaqSection() {
  const faqs = [
    {
      id: 1,
      q: "Who is this program for?",
      a: "It is designed for college students, recent graduates, freshers and career starters who want practical experience and professional exposure.",
    },
    {
      id: 2,
      q: "How much does the program cost?",
      a: "The full 12-month Corporate Launchpad program investment is ₹1,20,000.",
    },
    {
      id: 3,
      q: "What is included?",
      a: "The program is focused on practical projects, corporate exposure, skill development, mentorship, portfolio building and career support.",
    },
    {
      id: 4,
      q: "Is a job guaranteed after 12 months?",
      a: "The program focuses on building skills and practical experience. It does not represent a guaranteed job offer unless specifically stated in the applicable program terms.",
    },
    {
      id: 5,
      q: "Where will I work?",
      a: "Project and work arrangements depend on the selected domain, project and applicable partner-company requirements.",
    },
    {
      id: 6,
      q: "What domains are available?",
      a: "Available domains can vary based on current program and partner-company requirements. Contact the HireShala team for current options.",
    },
  ];

  // Initially all closed, only one open at a time
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full">
      {/* Section Header */}
      <div>
        <span className="text-[#0052CC] font-bold text-xs sm:text-[13px] tracking-wider uppercase block">
          FAQ
        </span>
        <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-[#0F172A] tracking-tight mt-1.5 leading-tight">
          Corporate Launchpad — Frequently Asked Questions
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-2xl font-normal">
          Find answers to common questions about the Corporate Launchpad program.
        </p>
      </div>

      {/* FAQ Accordion Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden divide-y divide-slate-100 mt-6 sm:mt-8">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`transition-colors duration-150 ${
                isOpen ? "bg-slate-50/40" : "bg-white hover:bg-slate-50/20"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer group select-none"
                aria-expanded={isOpen}
              >
                <span
                  className={`font-bold text-sm sm:text-base leading-snug transition-colors ${
                    isOpen
                      ? "text-[#0052CC]"
                      : "text-slate-900 group-hover:text-[#0052CC]"
                  }`}
                >
                  {faq.q}
                </span>

                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all ml-2 ${
                    isOpen
                      ? "bg-blue-50 text-[#0052CC]"
                      : "bg-slate-100/80 text-slate-500 group-hover:bg-blue-50 group-hover:text-[#0052CC]"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 animate-fadeIn">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal border-t border-slate-100/80 pt-3.5">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

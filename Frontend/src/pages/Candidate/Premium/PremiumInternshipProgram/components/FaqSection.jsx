import React, { useState } from "react";
import { HelpCircle, MessageSquare, ChevronRight, Minus } from "lucide-react";
import { FAQS } from "../constants/programContent";

/* One row — chevron when closed, minus when open */
function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div
      className={`rounded-2xl border transition-colors ${
        isOpen ? "bg-[#EEF4FF] border-[#BFD3FF]" : "bg-[#F8FAFF] border-transparent"
      }`}
    >
      <button type="button" onClick={onToggle} className="w-full flex items-center gap-4 px-4 py-4 text-left cursor-pointer">
        <span className="w-9 h-9 rounded-lg bg-[#DCE8FF] flex items-center justify-center shrink-0">
          <MessageSquare size={17} className="text-[#2563EB]" />
        </span>

        <span className={`grow min-w-0 text-[15px] text-[#0B1220] ${isOpen ? "font-bold" : "font-medium"}`}>
          {item.q}
        </span>

        {isOpen ? (
          <span className="w-7 h-7 rounded-md bg-[#DCE8FF] flex items-center justify-center shrink-0">
            <Minus size={15} className="text-[#2563EB]" />
          </span>
        ) : (
          <ChevronRight size={20} className="text-[#94A3B8] shrink-0" strokeWidth={2.5} />
        )}
      </button>

      {isOpen && (
        /* border-t is the divider between the question row and the answer */
        <div className="border-t border-[#BFD3FF]">
          <p className="px-4 pt-4 pb-4 pl-[68px] text-[14px] leading-6 text-[#475569]">
            {item.a}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FaqSection() {
  /* null = all closed; otherwise the index of the open question */
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section className="-mt-4 max-w-[1360px] mx-auto px-4">

      {/* Container — radius 50, outer + inset shadow */}
      <div className="w-full min-h-[523px] rounded-[50px] bg-[#FFFFFF01] shadow-[0px_20px_20px_0px_#6C6C6C26,inset_0px_20px_20px_0px_#6C6C6C26] flex items-center p-6 sm:p-10">

        <div className="w-full grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-start">

          <div className="lg:pt-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EEF4FF] text-[12px] font-bold tracking-widest text-[#2563EB]">
              <HelpCircle size={15} />
              QUICK HELP
            </span>

            <h3 className="mt-6 font-extrabold text-[#0B1220] text-[24px] leading-[32px] sm:text-[28px] sm:leading-[38px]">
              Internship Program
              <br />
              Frequently Asked
              <br />
              <span className="text-[#2563EB]">Questions</span>
            </h3>

            <p className="mt-5 text-[17px] leading-[28px] text-[#64748B]">
              Everything you need to know before
              <br />
              joining our internship program.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
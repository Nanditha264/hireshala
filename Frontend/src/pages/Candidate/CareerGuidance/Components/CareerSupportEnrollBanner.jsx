import React, { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import ConsultationForm from "./ConsultationForm";

const CareerSupportEnrollBanner = ({ candidateId }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="mt-4 flex flex-col gap-6">
        {/* ================= BANNER CARD ================= */}
        <div className="rounded-[24px] border border-[#DCE6FF] bg-[#F0F5FF] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          {/* Left Text */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#172033]">
              Ready to get started?
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#667085]">
              Get 1 year of Career Support for just ₹999.
            </p>
          </div>

          {/* Right Button */}
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#012C95] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#001F6B] hover:shadow-md active:scale-95 shrink-0 cursor-pointer"
          >
            <span>Enroll Now</span>
            <ArrowRight size={18} />
          </button>
        </div>

        {/* ================= DISCLAIMER NOTE ================= */}
        <p className="text-center text-xs text-[#8A96A6] max-w-4xl mx-auto leading-relaxed pb-4">
          Career opportunities and interview support depend on candidate profile and available openings. Enrollment does not guarantee a job or internship.
        </p>
      </div>

      {/* ================= ENROLLMENT MODAL ================= */}
      {showModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6 overflow-y-auto"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative w-full max-w-[700px] rounded-[24px] bg-white p-2 shadow-2xl transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F5FF] text-[#526078] transition hover:bg-[#E2E9FF] hover:text-[#172033]"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Consultation Form inside modal */}
            <ConsultationForm candidateId={candidateId} />
          </div>
        </div>
      )}
    </>
  );
};

export default CareerSupportEnrollBanner;

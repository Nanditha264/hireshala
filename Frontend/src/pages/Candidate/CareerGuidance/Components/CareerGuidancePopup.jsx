import { useEffect } from "react";
import { CheckCircle2, Users, Mail, CalendarDays, Clock3, X } from "lucide-react";

const CareerGuidancePopup = ({ onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    /* BACKDROP */
    <div
      className="
          fixed inset-0 z-[9999]
          flex items-center justify-center
          bg-black/60
          p-4
        "
      onClick={onClose}
    >
      {/* POPUP */}
      <div
        className="
            relative
            w-full max-w-[700px]
            rounded-2xl
            border border-[#93C5FD]
            bg-white
            p-5 sm:p-6
            shadow-2xl
          "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Top-Right */}
        <button
          type="button"
          onClick={onClose}
          className="
            absolute top-4 right-4
            flex h-8 w-8 items-center justify-center
            rounded-full
            text-slate-400 hover:text-slate-700 hover:bg-slate-100
            transition-colors
          "
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {/* ================= TOP ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pr-8 sm:pr-0">
          <div className="flex items-center gap-3">
            {/* Check Icon */}
            <div
              className="
                  flex h-11 w-11
                  shrink-0
                  items-center justify-center
                  rounded-full
                  bg-[#DCEBFF]
                  text-[#0055C7]
                "
            >
              <CheckCircle2 size={22} />
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#002868]">
                Career Guidance Session Booked!
              </h2>
              <p className="text-xs text-slate-500">
                Thank you for booking with us.
              </p>
            </div>
          </div>

          {/* Confirmed */}
          <div
            className="
                self-start sm:self-auto
                inline-flex items-center gap-2
                rounded-full
                bg-[#DCEBFF]
                px-4 py-1.5
                text-xs font-semibold
                text-[#0055C7]
              "
          >
            <span className="h-2 w-2 rounded-full bg-[#0055C7]" />
            Confirmed
          </div>
        </div>

        {/* ================= BLUE INFORMATION BOX ================= */}
        <div
          className="
              relative
              mt-4
              overflow-hidden
              rounded-xl
              bg-[#EFF6FF]
              border border-[#BFDBFE]
              p-4 sm:p-5
            "
        >
          {/* ROW 1 */}
          <div className="flex items-start gap-3 sm:gap-4">
            <Users size={20} className="mt-0.5 shrink-0 text-[#0055C7]" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#0F172A]">
                Our team will reach out to you within{" "}
                <span className="text-[#0055C7]">7 days.</span>
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Our team will give you a call or send an email to understand
                your goals and help you schedule your career guidance session.
              </p>
            </div>
          </div>

          {/* ROW 2 */}
          <div className="mt-3 flex items-start gap-3 sm:gap-4">
            <Mail size={20} className="shrink-0 text-[#0055C7]" />
            <p className="text-xs text-slate-600 leading-relaxed">
              We'll notify you on your registered email and phone.
              <br className="hidden sm:inline" /> Please keep an eye on your inbox and spam folder.
            </p>
          </div>

          {/* Calendar decoration */}
          <div
            className="
                absolute
                right-6
                top-1/2
                hidden
                -translate-y-1/2
                text-[#93C5FD]
                md:block
                pointer-events-none
                opacity-40
              "
          >
            <div className="relative">
              <CalendarDays size={48} strokeWidth={1.5} />
              <Clock3
                size={18}
                className="
                    absolute
                    -bottom-1
                    -right-1
                    rounded-full
                    bg-[#EFF6FF]
                  "
              />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="
              w-full sm:w-auto
              px-6 py-2.5
              rounded-xl
              bg-[#0055C7] hover:bg-[#00449E]
              text-white text-xs sm:text-sm font-semibold
              shadow-sm
              transition-colors
            "
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};

export default CareerGuidancePopup;

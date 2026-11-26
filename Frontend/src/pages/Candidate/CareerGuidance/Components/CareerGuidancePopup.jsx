import { useEffect, useRef } from "react";
import { CheckCircle2, Users, Mail, CalendarDays, Clock3 } from "lucide-react";

const CareerGuidancePopup = ({ onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleCancel = (event) => {
      event.preventDefault();
      onClose();
    };

    dialog.addEventListener("cancel", handleCancel);
    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="career-guidance-popup-title"
      className="
        m-auto
        w-full max-w-[900px]
        rounded-xl
        border border-[#0055FF]
        bg-white
        px-6 py-5
        shadow-xl
        backdrop:bg-black/60
        open:block
      "
    >
      {/* ================= TOP ================= */}

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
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
            <CheckCircle2 size={21} />
          </div>

          <div>
            <h2
              id="career-guidance-popup-title"
              className="text-lg font-bold text-[#002868]"
            >
              Career Guidance Session Booked !
            </h2>

            <p className="text-xs text-[#002868]">
              Thank you for booking with us.
            </p>
          </div>
        </div>

        {/* Confirmed */}
        <div
          className="
            flex items-center gap-3
            rounded-full
            bg-[#DCEBFF]
            px-5 py-2
            text-sm font-semibold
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
          rounded-2xl
          bg-[#CFE2FF]
          px-5 py-4
        "
      >
        {/* ROW 1 */}

        <div className="flex items-start gap-6">
          <Users size={23} className="mt-1 shrink-0 text-[#0047B3]" />

          <div>
            <p className="text-sm font-bold text-[#111827]">
              Our team will reach out to you within{" "}
              <span className="text-[#0055C7]">7 days.</span>
            </p>

            <p className="mt-1 max-w-[650px] text-[11px] text-[#1F2937]">
              Our team will give you a call or send an email to understand
              your goals and help you schedule your career guidance session.
            </p>
          </div>
        </div>

        {/* ROW 2 */}

        <div className="mt-4 flex items-start gap-6">
          <Mail size={23} className="shrink-0 text-[#0047B3]" />

          <p className="text-[11px] leading-4 text-[#1F2937]">
            We&apos;ll notify you on your registered email and phone.
            <br />
            Please keep an eye on your inbox and spam folder.
          </p>
        </div>

        {/* Calendar decoration */}

        <div
          className="
            absolute
            right-10
            top-1/2
            hidden
            -translate-y-1/2
            text-[#0047B3]
            md:block
          "
        >
          <div className="relative">
            <CalendarDays size={45} strokeWidth={1.8} />

            <Clock3
              size={19}
              className="
                absolute
                -bottom-1
                -right-2
                rounded-full
                bg-[#CFE2FF]
              "
            />
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default CareerGuidancePopup;
import { Check, X } from "lucide-react";

const OfferSuccessPopup = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/30 px-4 pt-[106px]">
      <div
        className="
          relative
          w-full
          max-w-[416px]
          rounded-[14px]
          bg-gradient-to-br from-[#0737A5] to-[#06308E]
          px-6
          py-5
          text-white
          shadow-2xl
        "
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="
            absolute
            right-4
            top-4
            text-white/70
            transition
            hover:text-white
          "
        >
          <X size={21} strokeWidth={2} />
        </button>

        <div className="flex items-start gap-4">
          {/* Success Icon */}
          <div
            className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-full
              border
              border-[#28E6A1]
              bg-[#0872B8]
            "
          >
            <div
              className="
                flex
                h-5
                w-5
                items-center
                justify-center
                rounded-full
                bg-[#42E28D]
              "
            >
              <Check
                size={13}
                strokeWidth={3}
                className="text-[#0737A5]"
              />
            </div>
          </div>

          {/* Text */}
          <div className="pr-5">
            <h3 className="text-[15px] font-semibold leading-5">
              Offer Email Sent Successfully
            </h3>

            <p className="mt-4 text-[15px] leading-6 text-white/80">
              The candidate has received the offer
              <br className="hidden sm:block" />
              details and onboarding instructions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferSuccessPopup;
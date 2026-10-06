// Shield warning icon used for the verification status banner.
import { ShieldAlert } from "lucide-react";

// Reusable verification status banner for recruiter pages.
const VerificationPending = () => {
  return (
    <section
      // Main banner container.
      // Dimensions, radius, border and gradient are based on the Figma design.
      className="
        flex
        min-h-[6.3125rem]
        w-full
        items-center
        gap-3
        rounded-[0.9375rem]
        border
        border-[#FEE685]
        bg-gradient-to-r
        from-[#FFFBE8]
        via-[#FEF3C7]
        to-[#FDE68A]
        px-4
        py-4
        sm:gap-4
        sm:px-6
        md:px-8
      "
    >
      {/* Verification icon container - Figma: 45 × 45 */}
      <div
        className="
          flex
          size-[2.8125rem]
          shrink-0
          items-center
          justify-center
          rounded-full
          border
          border-[#FCD34D]
          bg-[#FFFDF5]
        "
      >
        {/* Shield warning icon - Figma: 22 × 22 */}
        <ShieldAlert
          className="size-[1.375rem] text-[#F59E0B]"
          strokeWidth={1.8}
        />
      </div>

      {/* Verification message content */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {/* Verification heading */}
        <h2
          className="
            text-sm
            font-semibold
            leading-5
            text-[#92400E]
            sm:text-base
          "
        >
          Verification Pending
        </h2>

        {/* Verification description */}
        <p
          className="
            text-xs
            font-normal
            leading-5
            text-[#B45309]
            sm:text-sm
          "
        >
          {/* First line intentionally matches the Figma line break */}
          <span>
            Your company profile is under review. Complete your profile to
            unlock
          </span>

          {/* Second line intentionally starts here */}
          <span className="block">
            full access and start attracting top talent.
          </span>
        </p>
      </div>
    </section>
  );
};

export default VerificationPending;
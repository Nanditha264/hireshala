import { Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CandidateProfileSection = ({
  title,
  icon: Icon,
  iconMobileSize = 18,
  iconDesktopSize = 22,
  editPath,
  children,
  className = "mb-4",
}) => {
  const navigate = useNavigate();

  return (
    <section
      className={`w-full overflow-hidden rounded-xl sm:rounded-2xl border border-[#E2E8F0] bg-white shadow-sm font-inter ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-3 sm:px-6 py-2.5 sm:py-3.5">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#EEF4FF]">
            <Icon size={iconMobileSize} className="text-[#2563EB] sm:hidden" />
            <Icon size={iconDesktopSize} className="text-[#2563EB] hidden sm:block" />
          </div>

          <h2 className="text-[13.5px] sm:text-[16px] font-semibold text-[#334155]">
            {title}
          </h2>
        </div>

        {editPath && (
          <button
            type="button"
            onClick={() => navigate(editPath, { state: { from: "/profile" } })}
            className="flex items-center gap-1 sm:gap-1.5 rounded-lg border border-[#2563EB] px-2 sm:px-3.5 py-0.5 sm:py-1.5 text-[11px] sm:text-sm font-medium text-[#2563EB] transition hover:bg-[#EEF4FF] cursor-pointer"
          >
            <Pencil size={11} className="sm:hidden" />
            <Pencil size={12} className="hidden sm:block" />
            Edit
          </button>
        )}
      </div>

      {/* Body */}
      {children}
    </section>
  );
};

export default CandidateProfileSection;

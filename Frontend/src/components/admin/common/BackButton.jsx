import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      aria-label="Go back"
      className="
        group
        mt-8
        flex h-10 items-center gap-2
        rounded-lg
        border border-slate-200
        bg-white
        px-4 sm:px-5
        text-[13px] font-medium
        text-[#4B5563]
        shadow-sm
        transition-all duration-200 ease-out
        hover:-translate-x-0.5
        hover:border-[#0E6FFD]/30
        hover:bg-[#F8FAFC]
        hover:text-[#0E6FFD]
        hover:shadow-md
        active:translate-x-0
        active:scale-95
        focus:outline-none
        focus:ring-2
        focus:ring-[#0E6FFD]/20
      "
    >
      <ArrowLeft
        size={19}
        strokeWidth={2.2}
        className="
          transition-transform
          duration-200
          group-hover:-translate-x-0.5
        "
      />

      <span>Back</span>
    </button>
  );
};

export default BackButton;
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BackButton({ onClick, className = "" }) {
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    } else {
      navigate(-1);
    }
  };

  return (
    <button
      type="button"
      aria-label="Go back"
      onClick={handleClick}
      className={`
        group absolute
        flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center
        rounded-full
        border border-slate-200
        bg-white
        text-[#0B4FD9]
        shadow-sm
        transition-all duration-200
        hover:-translate-x-1
        hover:border-[#0B4FD9]
        hover:bg-[#F4F8FF]
        hover:shadow-md
        active:scale-95
        focus:outline-none
        focus:ring-2
        focus:ring-[#0B4FD9]/20
        cursor-pointer
        z-30
        ${className}
      `}
    >
      <ArrowLeft
        size={21}
        strokeWidth={2.5}
        className="transition-transform duration-200 group-hover:-translate-x-0.5"
      />
    </button>
  );
}
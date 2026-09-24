import React from "react";
import { MessageCircle } from "lucide-react";

const FloatingHelpButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed right-0 bottom-28 z-50 flex items-center gap-2 bg-[#e3b224] hover:bg-[#f0c33a] text-[#012C95] font-extrabold px-5 py-3 rounded-l-2xl shadow-[0_10px_30px_rgba(227,178,36,0.4)] border-y border-l border-amber-300/30 hover:pl-6 group translate-x-1 hover:translate-x-0 transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      aria-label="Request help"
    >
      <MessageCircle className="w-6 h-6 shrink-0 animate-pulse text-[#012C95]" />
      <span className="text-base sm:text-lg font-sans tracking-wide">
        Need Help ?
      </span>
    </button>
  );
};

export default FloatingHelpButton;

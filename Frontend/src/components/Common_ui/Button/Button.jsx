import { memo } from "react";
import { Loader2 } from "lucide-react";

const Button = memo(({
  children,
  variant = "primary", // "primary" | "gradient" | "outline" | "yellow" | "custom"
  className = "",
  disabled = false,
  loading = false,
  loadingText,
  icon,
  ...props
}) => {
  const baseClass = "inline-flex items-center justify-center transition-all duration-200 font-bold select-none whitespace-nowrap focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

  let variantClass = "";
  if (variant === "primary") {
    variantClass = "bg-[#012C95] hover:bg-[#002275] text-white rounded-xl shadow-md cursor-pointer";
  } else if (variant === "gradient") {
    variantClass = "bg-gradient-to-r from-[#0135AB] to-[#012C95] hover:from-[#012C95] hover:to-[#002275] text-white rounded-xl shadow-md cursor-pointer";
  } else if (variant === "outline") {
    variantClass = "bg-white hover:bg-slate-50 border border-[#BBD9FF] rounded-xl text-[#012C95] shadow-sm hover:shadow cursor-pointer";
  } else if (variant === "yellow") {
    variantClass = "bg-[#e3b224] hover:bg-[#f0c33a] text-[#012C95] rounded-[1.25rem] shadow-[0_8px_25px_rgba(227,178,36,0.35)] focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer";
  } else if (variant === "custom") {
    variantClass = "cursor-pointer";
  }

  const spinnerColorClass = variant === "outline" ? "text-[#012C95]" : variant === "yellow" ? "text-[#012C95]" : "text-white";

  return (
    <button
      disabled={disabled || loading}
      className={`${baseClass} ${variantClass} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className={`w-4 h-4 animate-spin shrink-0 ${spinnerColorClass}`} />
          <span>{loadingText || (typeof children === "string" ? `${children}...` : "Loading...")}</span>
        </span>
      ) : (
        <>
          {icon && <span className="flex items-center mr-1.5">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
});

Button.displayName = "Button";

export default Button;

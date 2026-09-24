import React, { memo } from "react";

const Button = memo(({
  children,
  variant = "primary", // "primary" | "gradient" | "outline" | "yellow" | "custom"
  className = "",
  disabled = false,
  loading = false,
  icon,
  ...props
}) => {
  const baseClass = "inline-flex items-center justify-center transition-all duration-200 cursor-pointer font-bold select-none whitespace-nowrap focus:outline-none";

  let variantClass = "";
  if (variant === "primary") {
    variantClass = "bg-[#012C95] hover:bg-[#002275] text-white rounded-xl shadow-md disabled:opacity-75";
  } else if (variant === "gradient") {
    variantClass = "bg-gradient-to-r from-[#0135AB] to-[#012C95] hover:from-[#012C95] hover:to-[#002275] text-white rounded-xl shadow-md disabled:opacity-75";
  } else if (variant === "outline") {
    variantClass = "bg-white hover:bg-slate-50 border border-[#BBD9FF] rounded-xl text-[#012C95] shadow-sm hover:shadow";
  } else if (variant === "yellow") {
    variantClass = "bg-[#e3b224] hover:bg-[#f0c33a] text-[#012C95] rounded-[1.25rem] shadow-[0_8px_25px_rgba(227,178,36,0.35)] focus-visible:ring-2 focus-visible:ring-amber-500";
  }

  return (
    <button
      disabled={disabled || loading}
      className={`${baseClass} ${variantClass} ${className}`}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!loading && icon && <span className="flex items-center">{icon}</span>}
      {!loading && children}
      {loading && <span className="ml-2">Submitting...</span>}
    </button>
  );
});

Button.displayName = "Button";

export default Button;

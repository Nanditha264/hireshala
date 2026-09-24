import React from "react";

const CTAButton = ({
  children,
  onClick,
  variant = "primary", // primary, secondary, gradient, outlined, outlinedBlue
  disabled = false,
  className = "",
  type = "button",
  icon: Icon,
  iconPosition = "right", // left, right
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none";
  
  const sizeStyles = "px-6 py-3 text-sm md:text-base tracking-wide";

  const variantStyles = {
    primary: "bg-[#e3b224] hover:bg-[#f0c33a] active:scale-[0.98] text-[#012C95] border border-[#e3b224] hover:border-[#f0c33a] focus-visible:ring-amber-500 shadow-md hover:shadow-lg",
    secondary: "bg-[#012C95] hover:bg-[#023eb3] active:scale-[0.98] text-white border border-[#012C95] hover:border-[#023eb3] focus-visible:ring-blue-500 shadow-sm hover:shadow-md",
    gradient: "bg-gradient-to-r from-[#012C95] to-[#0b5be6] hover:from-[#023eb3] hover:to-[#1e73ff] active:scale-[0.98] text-white focus-visible:ring-blue-500 shadow-md hover:shadow-lg",
    outlined: "bg-transparent hover:bg-amber-500/10 active:scale-[0.98] text-[#e3b224] border-2 border-[#e3b224] focus-visible:ring-amber-500",
    outlinedBlue: "bg-transparent hover:bg-[#012C95]/10 active:scale-[0.98] text-[#012C95] border-2 border-[#012C95] focus-visible:ring-blue-500",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`}
      {...props}
    >
      {Icon && iconPosition === "left" && (
        <Icon className="mr-2 w-5 h-5 flex-shrink-0 transition-transform duration-200" />
      )}
      
      <span>{children}</span>
      
      {Icon && iconPosition === "right" && (
        <Icon className="ml-2 w-5 h-5 flex-shrink-0 transition-transform duration-200" />
      )}
    </button>
  );
};

export default CTAButton;
